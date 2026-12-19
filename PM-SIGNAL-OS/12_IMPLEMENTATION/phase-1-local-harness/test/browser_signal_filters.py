from pathlib import Path

from playwright.sync_api import expect, sync_playwright


CSV = b"product,comment,id\nAtlas,The app is slow,a-1\nAtlas,Please add export,a-2\nNova,Unclassified feedback,b-1"


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1280, "height": 900})
    errors: list[str] = []
    page.on("console", lambda message: errors.append(message.text) if message.type == "error" else None)
    page.goto("http://127.0.0.1:5173", wait_until="networkidle")
    page.get_by_label("Source rights").select_option("synthetic")
    page.get_by_label("Use local CSV file").set_input_files({"name": "filters.csv", "mimeType": "text/csv", "buffer": CSV})
    page.get_by_role("button", name="Validate and import locally").click()
    ledger = page.locator(".ledger")
    expect(ledger.locator("article")).to_have_count(3)
    search = page.get_by_label("Search signal text or product")
    search.fill("SLOW")
    expect(ledger.locator("article")).to_have_count(1)
    expect(ledger).to_contain_text("The app is slow")
    expect(page.get_by_text("Showing 1 of 3 session signals.", exact=False)).to_be_visible()
    table = page.get_by_role("table", name="Intent counts and imported-signal denominators by product")
    expect(table).to_contain_text("Nova")
    search.fill("")
    page.get_by_label("Product", exact=True).select_option("Nova")
    page.get_by_label("Classification filter").select_option("unknown")
    expect(ledger.locator("article")).to_have_count(1)
    expect(ledger).to_contain_text("Unclassified feedback")
    page.get_by_label("Classification filter").select_option("complaint")
    expect(page.get_by_text("No signals match these filters.")).to_be_visible()
    expect(ledger.locator("article")).to_have_count(0)
    page.get_by_role("button", name="Clear ledger filters").click()
    expect(ledger.locator("article")).to_have_count(3)
    expect(page.get_by_text("Showing 3 of 3 session signals.", exact=False)).to_be_visible()
    page.add_script_tag(path=str(Path("node_modules/axe-core/axe.min.js").resolve()))
    audit = page.evaluate("""async () => await axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }
    })""")
    assert audit["violations"] == []
    assert errors == []
    browser.close()
