from pathlib import Path

from playwright.sync_api import sync_playwright


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1280, "height": 900})
    console_errors: list[str] = []
    page.on("console", lambda message: console_errors.append(message.text) if message.type == "error" else None)

    page.goto("http://127.0.0.1:5173", wait_until="networkidle")
    assert page.get_by_role("heading", name="Make the evidence inspectable.").is_visible()
    assert page.get_by_role("button", name="Validate and import locally").is_disabled()
    page.get_by_label("Source rights").select_option("synthetic")
    page.get_by_label("Use local CSV file").set_input_files({
        "name": "synthetic-review.csv",
        "mimeType": "text/csv",
        "buffer": b"product,comment,id,date,rating\nAtlas,Please add CSV export,a-1,2026-12-01,5\nAtlas,The import is slow,a-2,2026-12-02,2\nNova,Please add CSV export,a-1,2026-12-01,5\nNova,,a-3,2026-12-03,4",
    })
    assert page.get_by_text("synthetic-review.csv staged in this browser session. Confirm source rights before import.").is_visible()
    page.get_by_role("button", name="Validate and import locally").click()
    page.get_by_role("heading", name="Signal ledger").wait_for()
    assert page.get_by_text("Import complete: 2 accepted, 1 invalid, 1 duplicates.").is_visible()
    assert page.get_by_text("Please add CSV export").first.is_visible()

    page.get_by_role("button", name="Delete declared source").click()
    page.get_by_role("dialog", name="Remove this local source?").wait_for()
    assert page.locator("dialog").evaluate("dialog => dialog.open")
    page.keyboard.press("Escape")
    assert not page.get_by_role("dialog", name="Remove this local source?").is_visible()
    assert page.evaluate("document.activeElement?.textContent?.trim()") == "Delete declared source"
    page.get_by_role("button", name="Delete declared source").click()
    page.get_by_role("dialog", name="Remove this local source?").wait_for()
    page.get_by_role("button", name="Remove source").click()
    assert page.get_by_text("Source removed locally. 2 signals removed; linked claim is stale.").is_visible()

    artifact = Path("test-artifacts")
    artifact.mkdir(exist_ok=True)
    page.screenshot(path=str(artifact / "browser-smoke.png"), full_page=True)
    assert console_errors == []
    browser.close()
