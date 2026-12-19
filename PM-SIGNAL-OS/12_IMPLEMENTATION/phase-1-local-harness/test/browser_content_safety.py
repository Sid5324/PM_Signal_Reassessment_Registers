from pathlib import Path

from playwright.sync_api import sync_playwright


PAYLOAD = '<img src=x onerror="window.__pmSignalXssTriggered=1">'
CSV = b'product,comment\nAtlas,"<img src=x onerror=""window.__pmSignalXssTriggered=1"">"'


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1280, "height": 900})
    console_errors: list[str] = []
    page.on("console", lambda message: console_errors.append(message.text) if message.type == "error" else None)

    page.goto("http://127.0.0.1:5173", wait_until="networkidle")
    page.get_by_label("Source rights").select_option("synthetic")
    page.get_by_label("Use local CSV file").set_input_files({
        "name": "synthetic-content-safety.csv",
        "mimeType": "text/csv",
        "buffer": CSV,
    })
    page.get_by_role("button", name="Validate and import locally").click()
    page.get_by_role("heading", name="Signal ledger").wait_for()

    assert page.locator(".ledger img").count() == 0
    assert page.locator(".ledger").get_by_text(PAYLOAD, exact=True).is_visible()
    assert page.evaluate("window.__pmSignalXssTriggered") is None

    with page.expect_download() as download_info:
        page.get_by_role("button", name="Download Markdown brief").click()
    download_path = download_info.value.path()
    assert download_path is not None
    markdown = Path(download_path).read_text(encoding="utf-8")
    assert "Supporting evidence IDs" in markdown
    assert PAYLOAD not in markdown

    delete_button = page.get_by_role("button", name="Delete declared source")
    delete_button.focus()
    page.keyboard.press("Enter")
    page.get_by_role("dialog", name="Remove this local source?").wait_for()
    page.keyboard.press("Escape")
    assert not page.get_by_role("dialog", name="Remove this local source?").is_visible()
    assert page.evaluate("document.activeElement?.textContent?.trim()") == "Delete declared source"

    artifact = Path("test-artifacts")
    artifact.mkdir(exist_ok=True)
    page.screenshot(path=str(artifact / "browser-content-safety.png"), full_page=True)
    assert console_errors == []
    browser.close()
