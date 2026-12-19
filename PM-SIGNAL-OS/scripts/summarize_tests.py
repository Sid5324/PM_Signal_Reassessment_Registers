"""Summarize fixed local test logs without executing commands or reading arbitrary paths."""

from __future__ import annotations

import json
import os
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent
EXECUTION = ROOT / ".execution"
LOGS = {
    "audit": "audit-latest.log",
    "browser_a11y": "browser-a11y-latest.log",
    "browser_candidate_evidence": "browser-candidate-evidence-latest.log",
    "browser_candidate_themes": "browser-candidate-themes-latest.log",
    "browser_theme_brief": "browser-theme-brief-latest.log",
    "cloudflare_project_schema_sqlite": "cloudflare-project-schema-sqlite-latest.log",
    "cloudflare_project_service_sqlite": "cloudflare-project-service-sqlite-latest.log",
    "cloudflare_synthetic_jobs_sqlite": "cloudflare-synthetic-jobs-sqlite-latest.log",
    "cloudflare_foundation_node": "cloudflare-foundation-node-latest.log",
    "cloudflare_foundation_audit": "cloudflare-foundation-audit-latest.log",
    "browser_content_safety": "browser-content-safety-latest.log",
    "browser_csv_export": "browser-csv-export-latest.log",
    "browser_correction_history": "browser-correction-history-latest.log",
    "browser_export_boundary": "browser-export-boundary-latest.log",
    "browser_ingestion_safety": "browser-ingestion-safety-latest.log",
    "browser_keyboard_export": "browser-keyboard-export-latest.log",
    "browser_keyboard_correction_delete": "browser-keyboard-correction-delete-latest.log",
    "browser_repeated_import": "browser-repeated-import-latest.log",
    "browser_saved_filters": "browser-saved-filters-latest.log",
    "browser_provenance": "browser-provenance-latest.log",
    "browser_product_comparison": "browser-product-comparison-latest.log",
    "browser_product_selection": "browser-product-selection-latest.log",
    "browser_signal_filters": "browser-signal-filters-latest.log",
    "browser_smoke": "browser-smoke-latest.log",
    "browser_staged_removal": "browser-staged-removal-latest.log",
    "browser_synthetic_snapshot": "browser-synthetic-snapshot-latest.log",
    "build": "build-latest.log",
    "unit_and_type": "test-latest.log",
}


def write_json(path: Path, payload: object) -> None:
    temporary = path.with_name(f".{path.name}.tmp")
    temporary.write_text(json.dumps(payload, indent=2, sort_keys=True) + "\n", encoding="utf-8")
    os.replace(temporary, path)


def read_log(path: Path) -> str:
    """Read fixed PowerShell or UTF-8 test logs without accepting a caller path."""
    content = path.read_bytes()
    if content.startswith((b"\xff\xfe", b"\xfe\xff")):
        return content.decode("utf-16")
    return content.decode("utf-8", errors="replace")


def main() -> None:
    results: dict[str, dict[str, object]] = {}
    for name, filename in LOGS.items():
        path = EXECUTION / "logs" / filename
        if not path.is_file():
            results[name] = {"log": f".execution/logs/{filename}", "status": "NOT_RUN"}
            continue
        content = read_log(path)
        results[name] = {
            "log": f".execution/logs/{filename}",
            "status": "PASS" if "EXIT_CODE=0" in content else "FAIL_OR_INCOMPLETE",
        }
    payload = {"schema_version": 1, "tests": results}
    write_json(EXECUTION / "TEST_SUMMARY.json", payload)
    passed = sum(result["status"] == "PASS" for result in results.values())
    print(f"Summarized {len(results)} test logs: {passed} pass, {len(results) - passed} not run or failing.")


if __name__ == "__main__":
    main()
