from playwright.sync_api import Locator, Page, expect, sync_playwright


def tab_to(page: Page, target: Locator) -> None:
    for _ in range(50):
        page.keyboard.press("Tab")
        if target.evaluate("element => element === document.activeElement"):
            assert target.evaluate("element => element.matches(':focus-visible')")
            return
    raise AssertionError("Target was not reachable using Tab")


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1280, "height": 900})
    errors: list[str] = []
    page.on("console", lambda message: errors.append(message.text) if message.type == "error" else None)
    page.goto("http://127.0.0.1:5173", wait_until="networkidle")

    tab_to(page, page.get_by_role("button", name="Load demonstration CSV"))
    page.keyboard.press("Enter")
    tab_to(page, page.get_by_role("button", name="Validate and import locally"))
    page.keyboard.press("Enter")
    page.get_by_role("heading", name="Signal ledger").wait_for()

    intent = page.get_by_label("Intent").nth(1)
    tab_to(page, intent)
    expect(intent).to_have_value("complaint")
    page.keyboard.press("Home")
    page.keyboard.press("ArrowDown")
    expect(intent).to_have_value("feature_request")
    history = page.get_by_role("list", name="Correction history for Atlas row 3")
    expect(history.get_by_text("Corrected from complaint to feature request.")).to_be_visible()
    expect(page.get_by_role("status")).to_contain_text("Intent corrected locally")

    delete = page.get_by_role("button", name="Delete declared source")
    tab_to(page, delete)
    page.keyboard.press("Enter")
    dialog = page.get_by_role("dialog", name="Remove this local source?")
    expect(dialog).to_be_visible()
    expect(dialog.get_by_role("button", name="Keep source")).to_be_focused()
    page.keyboard.press("Escape")
    expect(dialog).not_to_be_visible()
    expect(delete).to_be_focused()
    expect(history).to_be_visible()

    page.keyboard.press("Enter")
    expect(dialog).to_be_visible()
    expect(dialog.get_by_role("button", name="Keep source")).to_be_focused()
    page.keyboard.press("Shift+Tab")
    expect(dialog.get_by_role("button", name="Remove source")).to_be_focused()
    page.keyboard.press("Enter")
    expect(page.get_by_role("heading", name="Signal ledger")).to_have_count(0)
    expect(page.get_by_role("status")).to_have_text("Source removed locally. 2 signals removed; linked claim is stale.")
    assert errors == []
    browser.close()
