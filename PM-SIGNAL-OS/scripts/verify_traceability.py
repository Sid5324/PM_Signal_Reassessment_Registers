"""Verify one-to-one structural coverage between canonical requirement and trace rows."""

from __future__ import annotations

import csv
import json
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent
REQUIREMENTS = ROOT / "02_PRODUCT" / "REQUIREMENTS_REGISTER.csv"
TRACEABILITY = ROOT / "02_PRODUCT" / "TRACEABILITY_MATRIX.csv"


def read_ids(path: Path) -> list[str]:
    if not path.is_file():
        raise FileNotFoundError(f"Missing canonical file: {path}")
    with path.open("r", encoding="utf-8-sig", newline="") as source:
        reader = csv.DictReader(source)
        if "requirement_id" not in (reader.fieldnames or []):
            raise ValueError(f"requirement_id column missing from {path.name}")
        identifiers = [str(row.get("requirement_id") or "").strip() for row in reader]
    if not identifiers or any(not identifier for identifier in identifiers):
        raise ValueError(f"{path.name} has empty requirement IDs")
    return identifiers


def duplicates(identifiers: list[str]) -> list[str]:
    return sorted({identifier for identifier in identifiers if identifiers.count(identifier) > 1})


def main() -> None:
    requirement_ids = read_ids(REQUIREMENTS)
    trace_ids = read_ids(TRACEABILITY)
    duplicate_requirements = duplicates(requirement_ids)
    duplicate_trace = duplicates(trace_ids)
    requirement_set = set(requirement_ids)
    trace_set = set(trace_ids)
    report = {
        "duplicate_requirement_ids": duplicate_requirements,
        "duplicate_trace_ids": duplicate_trace,
        "missing_trace_rows": sorted(requirement_set - trace_set),
        "orphan_trace_rows": sorted(trace_set - requirement_set),
        "requirement_rows": len(requirement_ids),
        "trace_rows": len(trace_ids),
    }
    print(json.dumps(report, indent=2, sort_keys=True))
    if any(report[key] for key in ("duplicate_requirement_ids", "duplicate_trace_ids", "missing_trace_rows", "orphan_trace_rows")):
        raise SystemExit(1)


if __name__ == "__main__":
    main()
