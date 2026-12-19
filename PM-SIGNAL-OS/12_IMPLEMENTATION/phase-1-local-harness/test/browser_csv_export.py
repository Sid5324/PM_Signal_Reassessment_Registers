import csv
import io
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
    contents: list[bytes] = []
    for _ in range(2):
        with page.expect_download() as download_info:
            page.get_by_role("button", name="Download CSV brief").click()
        download = download_info.value
        assert download.suggested_filename == "pm-signal-candidate-brief.csv"
        path = download.path()
        assert path is not None
        contents.append(Path(path).read_bytes())
    assert contents[0] == contents[1]
    text = contents[0].decode("utf-8")
    rows = list(csv.reader(io.StringIO(text, newline="")))
    assert rows[0] == ["section", "value"]
    assert any(row[0] == "supporting_evidence_id" and row[1].startswith("sig_") for row in rows)
    assert any(row[0] == "counter_evidence_id" and row[1].startswith("sig_") for row in rows)
    assert sum(row[0] == "limitation" for row in rows) == 2
    assert "Please add CSV export" not in text
    assert "The import is slow" not in text
    expect(page.get_by_role("button", name="Download Markdown brief")).to_be_visible()
    assert errors == []
    browser.close()
