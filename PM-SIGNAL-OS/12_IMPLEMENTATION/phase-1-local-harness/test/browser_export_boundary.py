from pathlib import Path

from playwright.sync_api import Page, sync_playwright


def download_bytes(page: Page) -> bytes:
    with page.expect_download() as download_info:
        page.get_by_role("button", name="Download Markdown brief").click()
    download = download_info.value
    assert download.suggested_filename == "pm-signal-candidate-brief.md"
    download_path = download.path()
    assert download_path is not None
    return Path(download_path).read_bytes()


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1280, "height": 900})
    console_errors: list[str] = []
    page.on("console", lambda message: console_errors.append(message.text) if message.type == "error" else None)

    page.goto("http://127.0.0.1:5173", wait_until="networkidle")
    page.get_by_role("button", name="Load demonstration CSV").click()
    page.get_by_role("button", name="Validate and import locally").click()
    page.get_by_role("heading", name="Signal ledger").wait_for()
    page.get_by_label("Intent").nth(1).select_option("feature_request")

    page.evaluate("""() => {
      const originalCreateObjectUrl = URL.createObjectURL.bind(URL);
      URL.createObjectURL = (blob) => {
        window.__pmSignalExportBlobType = blob.type;
        return originalCreateObjectUrl(blob);
      };
    }""")
    first = download_bytes(page)
    second = download_bytes(page)
    assert first == second
    assert b"\r\n" not in first
    markdown = first.decode("utf-8")
    assert page.evaluate("window.__pmSignalExportBlobType") == "text/markdown;charset=utf-8"
    assert markdown.startswith("# Candidate feature request opportunity\n\n## Scope\n2 of 2 imported records have this current intent label.\n")
    assert markdown.count("- sig_") == 2
    assert "## Counter-evidence IDs\n\n## Limitations" in markdown
    assert "This uses rule-based suggestions and human corrections, not a validated customer need." in markdown
    assert "Please add CSV export" not in markdown
    assert "The import is slow" not in markdown

    artifact = Path("test-artifacts")
    artifact.mkdir(exist_ok=True)
    page.screenshot(path=str(artifact / "browser-export-boundary.png"), full_page=True)
    assert console_errors == []
    browser.close()
