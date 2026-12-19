from pathlib import Path

from playwright.sync_api import expect, sync_playwright


CSV = b"product,comment,id\nAtlas,The app is slow,a-1\nAtlas,Please add export,a-2\nNova,The app is broken,b-1"


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1280, "height": 900})
    errors: list[str] = []
    page.on("console", lambda message: errors.append(message.text) if message.type == "error" else None)
    page.on("dialog", lambda dialog: dialog.accept())
    page.goto("http://127.0.0.1:5173", wait_until="networkidle")
    for product in ("Atlas", "Nova", "Orbit"):
        page.get_by_label("Product name").fill(product)
        page.get_by_role("button", name="Add product").click()
    page.get_by_label("Source rights").select_option("synthetic")
    page.get_by_label("Use local CSV file").set_input_files({"name": "themes.csv", "mimeType": "text/csv", "buffer": CSV})
    page.get_by_role("button", name="Validate and import locally").click()
    editor = page.get_by_role("group", name="Evidence for this theme", exact=True)
    expect(editor.get_by_role("checkbox")).to_have_count(3)
    page.get_by_label("Theme name").fill("Reliability")
    page.get_by_role("button", name="Create candidate theme").click()
    expect(page.get_by_role("alert")).to_contain_text("Select at least one signal")
    editor.get_by_role("checkbox").nth(0).check()
    editor.get_by_role("checkbox").nth(2).check()
    page.get_by_role("button", name="Create candidate theme").click()
    counts = page.get_by_role("list", name="Product counts for Reliability")
    expect(counts).to_contain_text("Atlas: 1 of 2 imported signals")
    expect(counts).to_contain_text("Nova: 1 of 1 imported signals")
    expect(counts).to_contain_text("Orbit: not measured")
    theme = page.locator(".theme-card").filter(has=page.get_by_role("heading", name="Reliability"))
    theme.locator("summary").click()
    expect(theme.locator("code")).to_have_count(2)

    page.get_by_role("button", name="Edit theme Reliability").click()
    editor.get_by_role("checkbox").nth(2).uncheck()
    editor.get_by_role("checkbox").nth(1).check()
    page.get_by_role("button", name="Update candidate theme").click()
    expect(counts).to_contain_text("Atlas: 2 of 2 imported signals")
    expect(counts).to_contain_text("Nova: 0 of 1 imported signals")
    page.get_by_role("button", name="Save synthetic snapshot").click()
    expect(page.get_by_role("status")).to_contain_text("Synthetic snapshot saved")
    page.reload(wait_until="networkidle")
    page.get_by_role("button", name="Restore synthetic snapshot").click()
    expect(page.get_by_role("list", name="Product counts for Reliability")).to_contain_text("Atlas: 2 of 2 imported signals")
    expect(page.locator(".ledger article")).to_have_count(3)
    page.add_script_tag(path=str(Path("node_modules/axe-core/axe.min.js").resolve()))
    audit = page.evaluate("""async () => await axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }
    })""")
    assert audit["violations"] == []
    artifact = Path("test-artifacts")
    artifact.mkdir(exist_ok=True)
    page.screenshot(path=str(artifact / "browser-candidate-themes.png"), full_page=True)
    page.get_by_role("button", name="Remove theme Reliability").click()
    expect(page.get_by_role("heading", name="Reliability")).to_have_count(0)
    expect(page.locator(".ledger article")).to_have_count(3)
    page.get_by_label("Theme name").fill("Temporary")
    page.get_by_role("group", name="Evidence for this theme", exact=True).get_by_role("checkbox").first.check()
    page.get_by_role("button", name="Create candidate theme").click()
    page.get_by_role("button", name="Delete declared source").click()
    expect(page.get_by_role("dialog", name="Remove this local source?")).to_contain_text("candidate themes")
    page.get_by_role("button", name="Remove source").click()
    expect(page.get_by_role("heading", name="Temporary")).to_have_count(0)

    # Version 3 remains readable without inventing theme memberships.
    page.evaluate("""async () => {
      const db = await new Promise((resolve, reject) => {
        const req = indexedDB.open('pm-signal-os-synthetic-snapshot', 1);
        req.onsuccess = () => resolve(req.result); req.onerror = () => reject(req.error);
      });
      await new Promise((resolve, reject) => {
        const tx = db.transaction('snapshots', 'readwrite'); const store = tx.objectStore('snapshots');
        const req = store.get('active');
        req.onsuccess = () => { const value = JSON.parse(req.result); value.version = 3; delete value.themes; store.put(JSON.stringify(value), 'active'); };
        tx.oncomplete = () => resolve(); tx.onabort = () => reject(tx.error);
      });
      db.close();
    }""")
    page.reload(wait_until="networkidle")
    page.get_by_role("button", name="Restore synthetic snapshot").click()
    expect(page.locator(".ledger article")).to_have_count(3)
    expect(page.get_by_role("heading", name="Reliability")).to_have_count(0)
    assert errors == []
    browser.close()
