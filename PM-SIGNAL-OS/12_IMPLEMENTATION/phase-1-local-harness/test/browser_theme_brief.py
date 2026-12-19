import csv
import io

from playwright.sync_api import expect, sync_playwright


CSV = b"product,comment,id\nAtlas,The app is slow,a-1\nAtlas,Please add export,a-2\nNova,The app is broken,b-1"
THEME = "<img src=x onerror=alert(1)>"


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page(accept_downloads=True)
    errors = []
    page.on("console", lambda message: errors.append(message.text) if message.type == "error" else None)
    page.on("dialog", lambda dialog: dialog.accept())
    page.goto("http://127.0.0.1:5173", wait_until="networkidle")
    page.get_by_label("Source rights").select_option("synthetic")
    page.get_by_label("Use local CSV file").set_input_files({"name": "theme.csv", "mimeType": "text/csv", "buffer": CSV})
    page.get_by_role("button", name="Validate and import locally").click()
    support = page.get_by_role("group", name="Evidence for this theme", exact=True).get_by_role("checkbox")
    counter = page.get_by_role("group", name="Counter-evidence for this theme").get_by_role("checkbox")
    support.nth(0).check()
    counter.nth(0).check()
    expect(support.nth(0)).not_to_be_checked()
    counter.nth(0).uncheck()
    support.nth(0).check()
    counter.nth(2).check()
    page.get_by_label("Theme name").fill(THEME)
    page.get_by_role("button", name="Create candidate theme").click()
    page.get_by_label("Brief basis").select_option(label=THEME)
    candidate = page.get_by_role("region", name=f"Candidate {THEME} opportunity")
    expect(candidate).to_contain_text("Other signals not assessed as counter-evidence: 1")
    expect(candidate.get_by_role("list", name="Supporting evidence identifiers").locator("li")).to_have_count(1)
    expect(candidate.get_by_role("list", name="Counter-evidence identifiers").locator("li")).to_have_count(1)
    assert candidate.locator("img").count() == 0
    with page.expect_download() as download_info:
        page.get_by_role("button", name="Download Markdown brief").click()
    markdown = download_info.value.path().read_text(encoding="utf-8")
    assert "&lt;img" in markdown and "<img" not in markdown
    with page.expect_download() as download_info:
        page.get_by_role("button", name="Download CSV brief").click()
    content = download_info.value.path().read_text(encoding="utf-8")
    rows = list(csv.reader(io.StringIO(content)))
    assert sum(row[0] == "counter_evidence_id" for row in rows) == 1
    assert "The app is broken" not in content
    page.get_by_role("button", name="Save synthetic snapshot").click()
    expect(page.get_by_role("status")).to_contain_text("Synthetic snapshot saved")
    page.reload(wait_until="networkidle")
    page.get_by_role("button", name="Restore synthetic snapshot").click()
    page.get_by_label("Brief basis").select_option(label=THEME)
    expect(page.get_by_role("list", name="Counter-evidence identifiers").locator("li")).to_have_count(1)

    # A v4 snapshot had no counter-evidence field: migration must not invent one.
    page.evaluate("""async () => {
      const db = await new Promise((resolve, reject) => {
        const req = indexedDB.open('pm-signal-os-synthetic-snapshot', 1);
        req.onsuccess = () => resolve(req.result); req.onerror = () => reject(req.error);
      });
      await new Promise((resolve, reject) => {
        const tx = db.transaction('snapshots', 'readwrite'); const store = tx.objectStore('snapshots');
        const req = store.get('active');
        req.onsuccess = () => { const value = JSON.parse(req.result); value.version = 4; value.themes.forEach(theme => delete theme.counterSignalIds); store.put(JSON.stringify(value), 'active'); };
        tx.oncomplete = () => resolve(); tx.onabort = () => reject(tx.error);
      });
      db.close();
    }""")
    page.reload(wait_until="networkidle")
    page.get_by_role("button", name="Restore synthetic snapshot").click()
    page.get_by_label("Brief basis").select_option(label=THEME)
    expect(page.get_by_text("No counter-evidence identifiers for this candidate scope.")).to_be_visible()
    assert errors == []
    browser.close()
