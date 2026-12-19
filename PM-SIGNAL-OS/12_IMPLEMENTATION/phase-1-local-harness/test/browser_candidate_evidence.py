from pathlib import Path

from playwright.sync_api import sync_playwright


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1280, "height": 900})
    console_errors: list[str] = []
    page.on("console", lambda message: console_errors.append(message.text) if message.type == "error" else None)

    page.goto("http://127.0.0.1:5173", wait_until="networkidle")
    page.get_by_role("button", name="Load demonstration CSV").click()
    page.get_by_role("button", name="Validate and import locally").click()
    page.get_by_role("heading", name="Signal ledger").wait_for()

    candidate = page.get_by_role("region", name="Candidate complaint opportunity")
    supporting = page.get_by_role("list", name="Supporting evidence identifiers")
    counter = page.get_by_role("list", name="Counter-evidence identifiers")
    limitations = page.get_by_role("list", name="Limitations")
    assert supporting.locator("li").count() == 1
    assert counter.locator("li").count() == 1
    assert limitations.locator("li").count() == 2
    assert "sig_" in supporting.text_content()
    assert "sig_" in counter.text_content()
    assert "Please add CSV export" not in candidate.text_content()
    assert "The import is slow" not in candidate.text_content()

    page.get_by_label("Intent").nth(1).select_option("feature_request")
    page.get_by_role("heading", name="Candidate feature request opportunity").wait_for()
    assert page.get_by_text("No counter-evidence identifiers for this candidate scope.").is_visible()
    assert page.get_by_role("list", name="Supporting evidence identifiers").locator("li").count() == 2

    artifact = Path("test-artifacts")
    artifact.mkdir(exist_ok=True)
    page.screenshot(path=str(artifact / "browser-candidate-evidence.png"), full_page=True)
    assert console_errors == []
    browser.close()
