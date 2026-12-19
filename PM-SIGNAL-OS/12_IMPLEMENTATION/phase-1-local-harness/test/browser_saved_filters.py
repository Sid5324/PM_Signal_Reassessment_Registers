from pathlib import Path

from playwright.sync_api import expect, sync_playwright


CSV = b"product,comment,id\nAtlas,The app is slow,a-1\nAtlas,Please add export,a-2\nNova,Unclassified feedback,b-1"


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1280, "height": 900})
    errors: list[str] = []
    page.on("console", lambda message: errors.append(message.text) if message.type == "error" else None)
    page.on("dialog", lambda dialog: dialog.accept())
    page.goto("http://127.0.0.1:5173", wait_until="networkidle")
    page.get_by_label("Source rights").select_option("synthetic")
    page.get_by_label("Use local CSV file").set_input_files({"name": "saved.csv", "mimeType": "text/csv", "buffer": CSV})
    page.get_by_role("button", name="Validate and import locally").click()
    ledger = page.locator(".ledger")
    expect(ledger.locator("article")).to_have_count(3)
    page.get_by_label("Search signal text or product").fill("SLOW")
    page.get_by_label("Product", exact=True).select_option("Atlas")
    page.get_by_label("Classification filter").select_option("complaint")
    page.get_by_label("Filter name").fill("Slow Atlas")
    page.get_by_role("button", name="Save current filter").click()
    expect(page.get_by_role("button", name="Apply filter Slow Atlas")).to_be_visible()
    page.get_by_label("Filter name").fill("  SLOW ATLAS ")
    page.get_by_role("button", name="Save current filter").click()
    expect(page.get_by_role("alert")).to_contain_text("already uses that name")
    page.get_by_label("Filter name").fill("")
    page.get_by_role("button", name="Clear ledger filters").click()
    expect(ledger.locator("article")).to_have_count(3)
    page.get_by_role("button", name="Apply filter Slow Atlas").click()
    expect(ledger.locator("article")).to_have_count(1)
    expect(ledger).to_contain_text("The app is slow")
    expect(page.get_by_role("table", name="Intent counts and imported-signal denominators by product")).to_contain_text("Nova")
    page.get_by_role("button", name="Save synthetic snapshot").click()
    expect(page.get_by_role("status")).to_contain_text("Synthetic snapshot saved")
    for index in range(9):
        page.get_by_label("Filter name").fill(f"Extra {index}")
        page.get_by_role("button", name="Save current filter").click()
    page.get_by_label("Filter name").fill("Too many")
    page.get_by_role("button", name="Save current filter").click()
    expect(page.get_by_role("alert")).to_contain_text("at most ten")
    page.reload(wait_until="networkidle")
    page.get_by_role("button", name="Restore synthetic snapshot").click()
    expect(ledger.locator("article")).to_have_count(3)
    page.get_by_role("button", name="Apply filter Slow Atlas").click()
    expect(ledger.locator("article")).to_have_count(1)
    expect(ledger).to_contain_text("The app is slow")
    page.add_script_tag(path=str(Path("node_modules/axe-core/axe.min.js").resolve()))
    audit = page.evaluate("""async () => await axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }
    })""")
    assert audit["violations"] == []
    page.get_by_role("button", name="Remove filter Slow Atlas").click()
    expect(page.get_by_role("button", name="Apply filter Slow Atlas")).to_have_count(0)
    page.get_by_role("button", name="Clear ledger filters").click()
    expect(ledger.locator("article")).to_have_count(3)
    page.get_by_label("Filter name").fill("Transient")
    page.get_by_role("button", name="Save current filter").click()
    page.get_by_role("button", name="Delete declared source").click()
    expect(page.get_by_role("dialog", name="Remove this local source?")).to_contain_text("saved session filters")
    page.get_by_role("button", name="Remove source").click()
    page.get_by_role("button", name="Restore synthetic snapshot").click()
    expect(page.get_by_role("button", name="Apply filter Slow Atlas")).to_be_visible()
    expect(page.get_by_role("button", name="Apply filter Transient")).to_have_count(0)

    # Version 2 snapshots load without creating saved filters.
    page.evaluate("""async () => {
      const db = await new Promise((resolve, reject) => {
        const req = indexedDB.open('pm-signal-os-synthetic-snapshot', 1);
        req.onsuccess = () => resolve(req.result); req.onerror = () => reject(req.error);
      });
      await new Promise((resolve, reject) => {
        const tx = db.transaction('snapshots', 'readwrite'); const store = tx.objectStore('snapshots');
        const req = store.get('active');
        req.onsuccess = () => { const value = JSON.parse(req.result); value.version = 2; delete value.savedFilters; store.put(JSON.stringify(value), 'active'); };
        tx.oncomplete = () => resolve(); tx.onabort = () => reject(tx.error);
      });
      db.close();
    }""")
    page.reload(wait_until="networkidle")
    page.get_by_role("button", name="Restore synthetic snapshot").click()
    expect(ledger.locator("article")).to_have_count(3)
    expect(page.get_by_role("button", name="Apply filter Slow Atlas")).to_have_count(0)
    assert errors == []
    browser.close()
