from playwright.sync_api import expect, sync_playwright


CSV = b"product,comment,id\nAtlas,Please add CSV export,a-1\nAtlas,The import is slow,a-2"


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1280, "height": 900})
    errors: list[str] = []
    page.on("console", lambda message: errors.append(message.text) if message.type == "error" else None)
    page.goto("http://127.0.0.1:5173", wait_until="networkidle")
    file_input = page.get_by_label("Use local CSV file")
    csv_text = page.get_by_label("CSV text")
    rights = page.get_by_label("Source rights")
    fixture = {"name": "synthetic.csv", "mimeType": "text/csv", "buffer": CSV}
    rights.select_option("synthetic")
    file_input.set_input_files(fixture)
    expect(csv_text).to_have_value(CSV.decode())
    page.get_by_role("button", name="Validate and import locally").click()
    page.get_by_role("heading", name="Signal ledger").wait_for()

    page.get_by_role("button", name="Delete declared source").click()
    dialog = page.get_by_role("dialog", name="Remove this local source?")
    expect(dialog).to_contain_text("clears all staged CSV text and the selected file")
    page.keyboard.press("Escape")
    expect(csv_text).to_have_value(CSV.decode())
    assert file_input.evaluate("element => element.files.length") == 1
    expect(page.get_by_role("heading", name="Signal ledger")).to_be_visible()

    # Simulate a file read finishing after the user confirms removal.
    page.evaluate("""() => {
      window.__originalText = File.prototype.text;
      File.prototype.text = function() {
        return new Promise(resolve => { window.__finishFileRead = () => resolve('product,comment\\nAtlas,late read'); });
      };
    }""")
    file_input.set_input_files({"name": "late.csv", "mimeType": "text/csv", "buffer": CSV})
    page.get_by_role("button", name="Delete declared source").click()
    page.get_by_role("button", name="Remove source").click()
    expect(csv_text).to_have_value("")
    assert file_input.evaluate("element => element.files.length") == 0
    expect(rights).to_have_value("unknown")
    expect(page.get_by_role("button", name="Validate and import locally")).to_be_disabled()
    expect(page.get_by_role("heading", name="Signal ledger")).to_have_count(0)
    expect(page.get_by_role("heading", name="Import result: succeeded")).to_have_count(0)
    page.evaluate("window.__finishFileRead()")
    page.evaluate("() => { File.prototype.text = window.__originalText; }")
    page.wait_for_timeout(100)
    expect(csv_text).to_have_value("")
    file_input.set_input_files(fixture)
    expect(csv_text).to_have_value(CSV.decode())
    expect(page.get_by_role("button", name="Validate and import locally")).to_be_disabled()
    rights.select_option("synthetic")
    page.get_by_role("button", name="Validate and import locally").click()
    page.get_by_role("heading", name="Signal ledger").wait_for()

    # Hold an import while removing the prior signals; the old import must not repopulate them.
    csv_text.fill("product,comment,id\nNova,Pending synthetic item,p-1")
    page.evaluate("""() => {
      const original = crypto.subtle.digest.bind(crypto.subtle);
      crypto.subtle.digest = (...args) => new Promise((resolve, reject) => {
        window.__releaseImport = () => {
          crypto.subtle.digest = original;
          original(...args).then(resolve, reject);
        };
      });
    }""")
    page.get_by_role("button", name="Validate and import locally").click()
    page.wait_for_function("typeof window.__releaseImport === 'function'")
    page.get_by_role("button", name="Delete declared source").click()
    page.get_by_role("button", name="Remove source").click()
    page.evaluate("window.__releaseImport()")
    page.wait_for_timeout(200)
    expect(csv_text).to_have_value("")
    expect(page.get_by_role("heading", name="Signal ledger")).to_have_count(0)
    expect(page.get_by_role("status")).to_contain_text("Source removed locally")
    assert errors == []
    browser.close()
