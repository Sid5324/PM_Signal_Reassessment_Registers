from pathlib import Path

from playwright.sync_api import sync_playwright


MAX_IMPORT_BYTES = 256 * 1024


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1280, "height": 900})
    console_errors: list[str] = []
    page.on("console", lambda message: console_errors.append(message.text) if message.type == "error" else None)

    page.goto("http://127.0.0.1:5173", wait_until="networkidle")
    page.get_by_label("Source rights").select_option("synthetic")
    file_input = page.get_by_label("Use local CSV file")

    file_input.set_input_files({
        "name": "too-large.csv",
        "mimeType": "text/csv",
        "buffer": b"x" * (MAX_IMPORT_BYTES + 1),
    })
    assert page.get_by_role("alert").get_by_text(f"Selected file exceeds the {MAX_IMPORT_BYTES} byte local limit.").is_visible()
    assert page.get_by_role("button", name="Validate and import locally").is_disabled()

    file_input.set_input_files({
        "name": "malformed.csv",
        "mimeType": "text/csv",
        "buffer": b"product,comment\nAtlas,\"unterminated",
    })
    page.get_by_role("button", name="Validate and import locally").click()
    assert page.get_by_role("alert").get_by_text("CSV has an unterminated quoted field.").is_visible()

    file_input.set_input_files({
        "name": "blocked-header.csv",
        "mimeType": "text/csv",
        "buffer": b"product,comment,__proto__\nAtlas,Safe local text,ignored",
    })
    blocked_mapping = page.get_by_label("__proto__ (blocked key)")
    assert blocked_mapping.is_disabled()
    page.get_by_role("button", name="Validate and import locally").click()
    page.get_by_role("heading", name="Signal ledger").wait_for()
    assert page.get_by_text("Import complete: 1 accepted, 0 invalid, 0 duplicates.").is_visible()
    assert page.get_by_text("Safe local text", exact=True).is_visible()

    artifact = Path("test-artifacts")
    artifact.mkdir(exist_ok=True)
    page.screenshot(path=str(artifact / "browser-ingestion-safety.png"), full_page=True)
    assert console_errors == []
    browser.close()
