from pathlib import Path

from playwright.sync_api import Page, sync_playwright


def tab_to_button(page: Page, label: str) -> None:
    for _ in range(50):
        page.keyboard.press("Tab")
        if page.evaluate("""label => document.activeElement?.tagName === 'BUTTON' &&
            document.activeElement.textContent.trim() === label""", label):
            assert page.evaluate("document.activeElement.matches(':focus-visible')")
            return
    raise AssertionError(f"Could not reach {label!r} using Tab")


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1280, "height": 900})
    errors: list[str] = []
    page.on("console", lambda message: errors.append(message.text) if message.type == "error" else None)
    page.goto("http://127.0.0.1:5173", wait_until="networkidle")
    tab_to_button(page, "Load demonstration CSV")
    page.keyboard.press("Enter")
    tab_to_button(page, "Validate and import locally")
    page.keyboard.press("Enter")
    candidate = page.get_by_role("region", name="Candidate complaint opportunity")
    candidate.wait_for()
    assert candidate.get_by_role("list", name="Supporting evidence identifiers").locator("li").count() == 1
    assert candidate.get_by_text("No counter-evidence identifiers for this candidate scope.").is_visible()
    assert candidate.get_by_role("list", name="Limitations").locator("li").count() == 3
    tab_to_button(page, "Download Markdown brief")
    with page.expect_download() as download_info:
        page.keyboard.press("Enter")
    download = download_info.value
    assert download.suggested_filename == "pm-signal-candidate-brief.md"
    path = download.path()
    assert path is not None
    markdown = Path(path).read_text(encoding="utf-8")
    assert "## Supporting evidence IDs" in markdown
    assert "## Counter-evidence IDs" in markdown
    assert "## Limitations" in markdown
    assert errors == []
    browser.close()
