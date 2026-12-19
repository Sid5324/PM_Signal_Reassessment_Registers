from playwright.sync_api import expect, sync_playwright


SECOND = "product,comment,id\nAtlas,Please add CSV export,a-1\nNova,New synthetic question?,b-1"
INVALID = "product,comment,id\nNova,,c-1"


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1280, "height": 900})
    errors: list[str] = []
    page.on("console", lambda message: errors.append(message.text) if message.type == "error" else None)
    page.goto("http://127.0.0.1:5173", wait_until="networkidle")
    page.get_by_role("button", name="Load demonstration CSV").click()
    page.get_by_role("button", name="Validate and import locally").click()
    page.get_by_role("heading", name="Signal ledger").wait_for()
    ledger = page.locator(".ledger")
    expect(ledger.locator("article")).to_have_count(2)
    page.get_by_label("Intent").nth(1).select_option("feature_request")
    history = page.get_by_role("list", name="Correction history for Atlas row 3")
    expect(history).to_be_visible()

    csv_text = page.get_by_label("CSV text")
    csv_text.fill(SECOND)
    page.get_by_role("button", name="Validate and import locally").click()
    expect(page.get_by_role("status")).to_contain_text("1 accepted, 0 invalid, 1 duplicates")
    expect(ledger.locator("article")).to_have_count(3)
    expect(ledger.get_by_text("New synthetic question?")).to_be_visible()
    expect(history).to_be_visible()

    page.get_by_role("button", name="Validate and import locally").click()
    expect(page.get_by_role("status")).to_contain_text("0 accepted, 0 invalid, 2 duplicates")
    expect(ledger.locator("article")).to_have_count(3)
    expect(history).to_be_visible()

    csv_text.fill(INVALID)
    page.get_by_role("button", name="Validate and import locally").click()
    expect(page.get_by_role("status")).to_contain_text("0 accepted, 1 invalid, 0 duplicates")
    expect(ledger.locator("article")).to_have_count(3)

    # The newer of two overlapping imports wins; the delayed older result is ignored.
    csv_text.fill("product,comment,id\nNova,Concurrent synthetic item,d-1")
    page.evaluate("""() => {
      const original = crypto.subtle.digest.bind(crypto.subtle);
      crypto.subtle.digest = (...args) => {
        crypto.subtle.digest = original;
        return new Promise((resolve, reject) => {
          window.__releaseOlderImport = () => original(...args).then(value => {
            resolve(value);
            window.__olderDigestFinished = true;
          }, reject);
        });
      };
    }""")
    page.get_by_role("button", name="Validate and import locally").click()
    page.wait_for_function("typeof window.__releaseOlderImport === 'function'")
    page.get_by_role("button", name="Validate and import locally").click()
    expect(ledger.locator("article")).to_have_count(4)
    page.evaluate("window.__releaseOlderImport()")
    page.wait_for_function("window.__olderDigestFinished === true")
    page.wait_for_timeout(100)
    expect(ledger.locator("article")).to_have_count(4)
    expect(history).to_be_visible()
    page.get_by_role("button", name="Delete declared source").click()
    page.get_by_role("button", name="Remove source").click()
    expect(page.get_by_role("status")).to_have_text("Source removed locally. 4 signals removed; linked claim is stale.")
    expect(page.get_by_role("heading", name="Signal ledger")).to_have_count(0)
    assert errors == []
    browser.close()
