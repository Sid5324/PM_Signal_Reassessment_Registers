"""Print a compact, dependency-aware view of canonical work for one release."""

from __future__ import annotations

import json
import sys
from collections import Counter
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent
EXECUTION = ROOT / ".execution"
ALLOWED_RELEASES = {"R1", "R2", "R3", "R4"}


def load_json(path: Path) -> object:
    if not path.is_file():
        raise FileNotFoundError(f"Missing execution file: {path}")
    return json.loads(path.read_text(encoding="utf-8"))


def main() -> None:
    release = sys.argv[1] if len(sys.argv) == 2 else "R1"
    if release not in ALLOWED_RELEASES:
        raise SystemExit(f"Release must be one of: {', '.join(sorted(ALLOWED_RELEASES))}")
    index = load_json(EXECUTION / "REQUIREMENT_INDEX.json")
    tasks = load_json(EXECUTION / "NEXT_TASKS.json")
    if not isinstance(index, dict) or not isinstance(tasks, dict):
        raise ValueError("Execution index files must contain JSON objects.")
    requirements = index.get("requirements")
    task_list = tasks.get("tasks")
    if not isinstance(requirements, list) or not isinstance(task_list, list):
        raise ValueError("Execution index files have an invalid schema.")
    selected = [row for row in requirements if isinstance(row, dict) and row.get("release") == release]
    status_counts = Counter(str(row.get("status", "")) for row in selected)
    module_counts = Counter(str(row.get("module_id", "")) for row in selected)
    actionable = [
        task for task in task_list
        if isinstance(task, dict)
        and task.get("release") == release
        and task.get("status") in {"ACTIVE", "READY_AFTER_ACTIVE_BATCH"}
        and not task.get("blocked_by")
    ]
    report = {
        "actionable_batches": actionable,
        "module_counts": dict(sorted(module_counts.items(), key=lambda item: (-item[1], item[0]))),
        "release": release,
        "status_counts": dict(sorted(status_counts.items())),
    }
    print(json.dumps(report, indent=2, sort_keys=True))


if __name__ == "__main__":
    main()
