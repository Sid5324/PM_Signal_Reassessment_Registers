import re
from pathlib import Path

from playwright.sync_api import expect, sync_playwright


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1280, "height": 900})
    errors: list[str] = []
    page.on("console", lambda message: errors.append(message.text) if message.type == "error" else None)
    page.goto("http://127.0.0.1:5173", wait_until="networkidle")
    page.get_by_role("button", name="Load demonstration CSV").click()
    page.get_by_role("button", name="Validate and import locally").click()
    page.get_by_role("heading", name="Signal ledger").wait_for()

    signal = page.locator(".ledger article").nth(1)
    details = signal.locator("details")
    summary = details.locator("summary")
    summary.focus()
    page.keyboard.press("Enter")
    expect(details).to_have_attribute("open", "")
    expect(details).to_contain_text("Local declared source")
    expect(details).to_contain_text("Synthetic demonstration")
    expect(details).to_contain_text("Input row")
    expect(details).to_contain_text("not when the original feedback was collected")
    evidence_id = details.locator("code").inner_text()
    assert re.fullmatch(r"sig_[0-9a-f]{64}", evidence_id)
    candidate = page.get_by_role("region", name="Candidate complaint opportunity")
    expect(candidate).to_contain_text(evidence_id)
    assert details.locator("time").count() == 2
    for index in range(2):
        timestamp = details.locator("time").nth(index)
        assert re.fullmatch(r"\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z", timestamp.get_attribute("datetime") or "")
    page.add_script_tag(path=str(Path("node_modules/axe-core/axe.min.js").resolve()))
    audit = page.evaluate("""async () => await axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }
    })""")
    assert audit["violations"] == []
    page.get_by_label("Intent").first.select_option("praise")
    expect(details).to_contain_text(evidence_id)
    page.keyboard.press("Escape")
    assert errors == []
    browser.close()
