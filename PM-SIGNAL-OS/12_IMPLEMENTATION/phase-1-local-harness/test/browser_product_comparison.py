import re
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
    page.get_by_label("Use local CSV file").set_input_files({"name": "comparison.csv", "mimeType": "text/csv", "buffer": CSV})
    page.get_by_role("button", name="Validate and import locally").click()
    table = page.get_by_role("table", name="Intent counts and imported-signal denominators by product")
    expect(table).to_be_visible()
    atlas = table.get_by_role("row", name=re.compile(r"^Atlas\b"))
    nova = table.get_by_role("row", name=re.compile(r"^Nova\b"))
    assert atlas.locator("td").all_inner_texts() == ["2", "1", "1", "0", "0", "0", "0", "0"]
    assert nova.locator("td").all_inner_texts() == ["1", "0", "0", "0", "0", "0", "0", "1"]
    page.get_by_label("Intent").first.select_option("unknown")
    assert atlas.locator("td").all_inner_texts() == ["2", "0", "1", "0", "0", "0", "0", "1"]
    expect(page.get_by_text("Counts use the current intent labels", exact=False)).to_contain_text("products without imported signals are not measured")
    page.add_script_tag(path=str(Path("node_modules/axe-core/axe.min.js").resolve()))
    audit = page.evaluate("""async () => await axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }
    })""")
    assert audit["violations"] == []
    artifact = Path("test-artifacts")
    artifact.mkdir(exist_ok=True)
    page.screenshot(path=str(artifact / "browser-product-comparison.png"), full_page=True)
    page.set_viewport_size({"width": 320, "height": 800})
    region = page.get_by_role("region", name="Scrollable product comparison")
    for _ in range(50):
        page.keyboard.press("Tab")
        if region.evaluate("element => element === document.activeElement"):
            break
    else:
        raise AssertionError("Comparison scroll region is not keyboard reachable")
    assert region.evaluate("element => element.matches(':focus-visible')")
    assert region.evaluate("element => element.scrollWidth > element.clientWidth")
    assert page.evaluate("document.documentElement.scrollWidth <= document.documentElement.clientWidth"), page.evaluate("""() => [...document.querySelectorAll('*')].filter(e => e.getBoundingClientRect().right > document.documentElement.clientWidth + 1).map(e => `${e.tagName}.${e.className}: ${Math.round(e.getBoundingClientRect().right)}`).slice(0, 12)""")
    assert errors == []
    browser.close()
