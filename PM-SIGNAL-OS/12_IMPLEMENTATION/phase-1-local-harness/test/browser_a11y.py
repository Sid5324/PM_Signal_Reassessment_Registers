from pathlib import Path

from playwright.sync_api import sync_playwright


AXE_PATH = Path("node_modules/axe-core/axe.min.js").resolve()


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1280, "height": 900})
    page.goto("http://127.0.0.1:5173", wait_until="networkidle")
    page.add_script_tag(path=str(AXE_PATH))
    result = page.evaluate("""async () => await axe.run(document, {
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }
    })""")
    violations = result["violations"]
    if violations:
        summary = "; ".join(f"{item['id']}: {item['help']}" for item in violations)
        raise AssertionError(summary)
    browser.close()
