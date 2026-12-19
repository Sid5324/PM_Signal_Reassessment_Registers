"""Build compact, deterministic execution indexes from the canonical register."""

from __future__ import annotations

import csv
import json
import os
from collections import Counter
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent
REQUIREMENTS = ROOT / "02_PRODUCT" / "REQUIREMENTS_REGISTER.csv"
EXECUTION = ROOT / ".execution"
REQUIRED_COLUMNS = {
    "requirement_id",
    "parent_id",
    "type",
    "statement",
    "source_path",
    "priority",
    "first_release",
    "module_id",
    "status",
    "implementation_destination",
    "verification_method",
    "evidence_status",
    "decision_ref",
}


def read_requirements() -> list[dict[str, str]]:
    if not REQUIREMENTS.is_file():
        raise FileNotFoundError(f"Canonical requirements file is missing: {REQUIREMENTS}")
    with REQUIREMENTS.open("r", encoding="utf-8-sig", newline="") as source:
        reader = csv.DictReader(source)
        headers = set(reader.fieldnames or [])
        missing = REQUIRED_COLUMNS - headers
        if missing:
            raise ValueError(f"Canonical requirements file is missing columns: {sorted(missing)}")
        rows = [{key: value or "" for key, value in row.items()} for row in reader]
    identifiers = [row["requirement_id"] for row in rows]
    if not rows or any(not identifier for identifier in identifiers):
        raise ValueError("Canonical requirements must contain non-empty requirement IDs.")
    if len(identifiers) != len(set(identifiers)):
        raise ValueError("Canonical requirements contain duplicate requirement IDs.")
    return sorted(rows, key=lambda row: row["requirement_id"])


def write_json(path: Path, payload: object) -> None:
    """Atomically replace a fixed execution-layer file inside this repository."""
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary = path.with_name(f".{path.name}.tmp")
    temporary.write_text(json.dumps(payload, indent=2, sort_keys=True) + "\n", encoding="utf-8")
    os.replace(temporary, path)


def main() -> None:
    rows = read_requirements()
    status_counts = Counter(row["status"] for row in rows)
    release_counts = Counter(row["first_release"] for row in rows)
    module_counts = Counter(row["module_id"] for row in rows)

    requirement_index = {
        "schema_version": 1,
        "source": "02_PRODUCT/REQUIREMENTS_REGISTER.csv",
        "counts": {
            "by_release": dict(sorted(release_counts.items())),
            "by_status": dict(sorted(status_counts.items())),
            "total": len(rows),
        },
        "requirements": [
            {
                "decision_ref": row["decision_ref"],
                "evidence_status": row["evidence_status"],
                "id": row["requirement_id"],
                "implementation_destination": row["implementation_destination"],
                "module_id": row["module_id"],
                "parent_id": row["parent_id"],
                "priority": row["priority"],
                "release": row["first_release"],
                "statement": row["statement"],
                "status": row["status"],
                "type": row["type"],
                "verification_method": row["verification_method"],
            }
            for row in rows
        ],
    }
    context_index = {
        "schema_version": 1,
        "generated_from": [
            "02_PRODUCT/REQUIREMENTS_REGISTER.csv",
            "02_PRODUCT/TRACEABILITY_MATRIX.csv",
        ],
        "contexts": [
            {"level": "L0", "path": "AGENTS.md", "purpose": "Permanent execution, safety, and evidence rules."},
            {"level": "L1", "path": ".execution/CURRENT_STATE.md", "purpose": "Verified phase state and current batch."},
            {"level": "L1", "path": ".execution/SESSION_BUDGET.md", "purpose": "Manual quota checkpoint and stopping rule."},
            {"level": "L2", "path": ".execution/ACTIVE_BATCH.md", "purpose": "Current requirement slice and acceptance evidence."},
            {"level": "L2", "path": ".execution/BLOCKERS.md", "purpose": "Human decisions and evidence gates."},
            {"level": "L3", "path": "02_PRODUCT/REQUIREMENTS_REGISTER.csv", "purpose": "Canonical requirement status and evidence destinations."},
            {"level": "L3", "path": "02_PRODUCT/TRACEABILITY_MATRIX.csv", "purpose": "Requirement-to-implementation and test mapping."},
            {"level": "L4", "path": "DECISIONS.md", "purpose": "Approved and provisional architecture choices."},
            {"level": "L4", "path": "07_SECURITY_GOVERNANCE/RISK_REGISTER.md", "purpose": "Relevant privacy, security, and rights risks."},
            {"level": "L4", "path": "08_TESTING_EVALUATION/TEST_EVIDENCE_REGISTER.md", "purpose": "Executed test evidence and limitations."},
            {"level": "L5", "path": "00_INPUT_REFERENCE/", "purpose": "Immutable originals; consult only for conflicts or gaps."},
        ],
        "module_counts": dict(sorted(module_counts.items())),
    }
    write_json(EXECUTION / "REQUIREMENT_INDEX.json", requirement_index)
    write_json(EXECUTION / "CONTEXT_INDEX.json", context_index)
    print(
        "Built execution indexes: "
        f"{len(rows)} requirements; "
        f"{status_counts.get('PARTIALLY_IMPLEMENTED', 0)} partial; "
        f"{status_counts.get('PROPOSED', 0)} proposed."
    )


if __name__ == "__main__":
    main()
