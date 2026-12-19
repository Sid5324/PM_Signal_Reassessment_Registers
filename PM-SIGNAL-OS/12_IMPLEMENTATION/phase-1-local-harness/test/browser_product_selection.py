import re
from pathlib import Path

from playwright.sync_api import expect, sync_playwright


CSV = b"product,comment,id\natlas,The app is slow,a-1\nNova,Unclassified feedback,b-1"


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1280, "height": 900})
    errors: list[str] = []
    page.on("console", lambda message: errors.append(message.text) if message.type == "error" else None)
    page.on("dialog", lambda dialog: dialog.accept())
    page.goto("http://127.0.0.1:5173", wait_until="networkidle")
    product = page.get_by_label("Product name")
    add = page.get_by_role("button", name="Add product")
    product.fill("Atlas")
    product.press("Enter")
    product.fill("  ATLAS  ")
    add.click()
    expect(page.get_by_role("alert")).to_contain_text("already selected")
    for name in ("Nova", "Orbit"):
        product.fill(name)
        add.click()
    product.fill("Fourth")
    add.click()
    expect(page.get_by_role("alert")).to_contain_text("at most three")
    product.fill("")
    table = page.get_by_role("table", name="Intent counts and imported-signal denominators by product")
    expect(table.get_by_role("row", name=re.compile(r"^Orbit\b"))).to_contain_text("Not measured")

    page.get_by_label("Source rights").select_option("synthetic")
    page.get_by_label("Use local CSV file").set_input_files({"name": "products.csv", "mimeType": "text/csv", "buffer": CSV})
    page.get_by_role("button", name="Validate and import locally").click()
    expect(page.locator(".ledger article")).to_have_count(2)
    atlas = table.get_by_role("row", name=re.compile(r"^Atlas\b"))
    assert atlas.locator("td").all_inner_texts()[0:2] == ["1", "1"]
    expect(table.get_by_role("row", name=re.compile(r"^Orbit\b"))).to_contain_text("Not measured")
    page.get_by_role("button", name="Remove Nova from comparison").click()
    expect(page.locator(".ledger article")).to_have_count(2)
    expect(table.get_by_role("row", name=re.compile(r"^Nova\b"))).to_have_count(0)
    product.fill("Nova")
    add.click()
    page.get_by_role("button", name="Save synthetic snapshot").click()
    expect(page.get_by_role("status")).to_contain_text("Synthetic snapshot saved")
    page.reload(wait_until="networkidle")
    page.get_by_role("button", name="Restore synthetic snapshot").click()
    expect(page.get_by_role("button", name="Remove Orbit from comparison")).to_be_visible()
    expect(page.locator(".ledger article")).to_have_count(2)
    expect(page.get_by_role("row", name=re.compile(r"^Orbit\b"))).to_contain_text("Not measured")

    # Existing version-1 snapshots migrate in memory without inventing product selections.
    page.evaluate("""async () => {
      const db = await new Promise((resolve, reject) => {
        const request = indexedDB.open('pm-signal-os-synthetic-snapshot', 1);
        request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error);
      });
      await new Promise((resolve, reject) => {
        const tx = db.transaction('snapshots', 'readwrite');
        const store = tx.objectStore('snapshots'); const request = store.get('active');
        request.onsuccess = () => { const value = JSON.parse(request.result); value.version = 1; delete value.products; store.put(JSON.stringify(value), 'active'); };
        tx.oncomplete = () => resolve(); tx.onabort = () => reject(tx.error);
      });
      db.close();
    }""")
    page.reload(wait_until="networkidle")
    page.get_by_role("button", name="Restore synthetic snapshot").click()
    expect(page.locator(".ledger article")).to_have_count(2)
    expect(page.get_by_role("button", name="Remove Orbit from comparison")).to_have_count(0)
    page.add_script_tag(path=str(Path("node_modules/axe-core/axe.min.js").resolve()))
    audit = page.evaluate("""async () => await axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }
    })""")
    assert audit["violations"] == []
    assert errors == []
    browser.close()
