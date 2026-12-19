from pathlib import Path

from playwright.sync_api import expect, sync_playwright


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1280, "height": 900})
    errors: list[str] = []
    page.on("console", lambda message: errors.append(message.text) if message.type == "error" else None)
    decision = {"accept": True}
    page.on("dialog", lambda dialog: dialog.accept() if decision["accept"] else dialog.dismiss())
    page.goto("http://127.0.0.1:5173", wait_until="networkidle")
    page.get_by_role("button", name="Load demonstration CSV").click()
    page.get_by_role("button", name="Validate and import locally").click()
    page.get_by_role("heading", name="Signal ledger").wait_for()
    page.get_by_label("Intent").nth(1).select_option("feature_request")
    decision["accept"] = False
    page.get_by_role("button", name="Save synthetic snapshot").click()
    expect(page.get_by_role("status")).not_to_contain_text("Synthetic snapshot saved")
    decision["accept"] = True
    page.get_by_role("button", name="Save synthetic snapshot").click()
    expect(page.get_by_role("status")).to_contain_text("Synthetic snapshot saved")

    page.reload(wait_until="networkidle")
    expect(page.get_by_role("heading", name="Signal ledger")).to_have_count(0)
    page.get_by_role("button", name="Restore synthetic snapshot").click()
    expect(page.get_by_role("status")).to_contain_text("Synthetic snapshot restored locally: 2 signals")
    expect(page.locator(".ledger article")).to_have_count(2)
    expect(page.get_by_role("list", name="Correction history for Atlas row 3")).to_contain_text("Corrected from complaint to feature request.")
    expect(page.get_by_label("Intent").nth(1)).to_have_value("feature_request")
    expect(page.get_by_role("button", name="Restore synthetic snapshot")).to_be_disabled()
    page.add_script_tag(path=str(Path("node_modules/axe-core/axe.min.js").resolve()))
    audit = page.evaluate("""async () => await axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }
    })""")
    assert audit["violations"] == []

    # Real-source admission is disabled until rights and lifecycle safeguards exist.
    expect(page.locator('#rights option[value="authorized"]')).to_be_disabled()

    page.get_by_role("button", name="Delete declared source").click()
    expect(page.get_by_role("dialog", name="Remove this local source?")).to_contain_text("Saved snapshots and downloaded files remain")
    page.get_by_role("button", name="Remove source").click()
    page.get_by_role("button", name="Restore synthetic snapshot").click()
    expect(page.locator(".ledger article")).to_have_count(2)
    expect(page.get_by_role("list", name="Correction history for Atlas row 3")).to_be_visible()
    page.get_by_role("button", name="Delete saved snapshot").click()
    expect(page.get_by_role("status")).to_contain_text("Saved synthetic snapshot removed")
    expect(page.locator(".ledger article")).to_have_count(2)

    page.reload(wait_until="networkidle")
    page.get_by_role("button", name="Restore synthetic snapshot").click()
    expect(page.get_by_role("alert")).to_contain_text("No saved synthetic snapshot")

    # A corrupt or future-version snapshot is rejected instead of being applied.
    page.evaluate("""async () => {
      const db = await new Promise((resolve, reject) => {
        const req = indexedDB.open('pm-signal-os-synthetic-snapshot', 1);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
      await new Promise((resolve, reject) => {
        const tx = db.transaction('snapshots', 'readwrite');
        tx.objectStore('snapshots').put('{"version":99,"question":"bad","records":[]}', 'active');
        tx.oncomplete = () => resolve();
        tx.onabort = () => reject(tx.error);
      });
      db.close();
    }""")
    page.get_by_role("button", name="Restore synthetic snapshot").click()
    expect(page.get_by_role("alert")).to_contain_text("invalid or unsupported")
    expect(page.get_by_role("heading", name="Signal ledger")).to_have_count(0)
    page.get_by_role("button", name="Delete saved snapshot").click()
    expect(page.get_by_role("status")).to_contain_text("Saved synthetic snapshot removed")
    page.evaluate("""() => { indexedDB.open = () => { throw new DOMException('Storage blocked', 'SecurityError'); }; }""")
    page.get_by_role("button", name="Restore synthetic snapshot").click()
    expect(page.get_by_role("alert")).to_contain_text("Storage blocked")
    expect(page.get_by_role("heading", name="Signal ledger")).to_have_count(0)
    assert errors == []
    browser.close()
