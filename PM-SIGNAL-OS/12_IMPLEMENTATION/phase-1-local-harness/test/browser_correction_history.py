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

    intents = page.get_by_label("Intent")
    intents.nth(1).select_option("feature_request")
    assert page.get_by_role("status").get_by_text("Intent corrected locally from complaint to feature request. History is shown in the ledger.").is_visible()
    history = page.get_by_role("list", name="Correction history for Atlas row 3")
    assert history.get_by_text("Corrected from complaint to feature request.").is_visible()
    assert history.locator("li").count() == 1
    intents.nth(1).select_option("feature_request")
    assert history.locator("li").count() == 1

    artifact = Path("test-artifacts")
    artifact.mkdir(exist_ok=True)
    page.screenshot(path=str(artifact / "browser-correction-history.png"), full_page=True)
    assert console_errors == []
    browser.close()
