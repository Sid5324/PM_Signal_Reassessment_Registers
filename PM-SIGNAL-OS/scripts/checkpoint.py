"""Create a concise checkpoint from fixed execution-layer files."""

from __future__ import annotations

import datetime as dt
import json
import os
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent
EXECUTION = ROOT / ".execution"


def read_text(path: Path) -> str:
    if not path.is_file():
        raise FileNotFoundError(f"Missing execution file: {path}")
    return path.read_text(encoding="utf-8").strip()


def read_json(path: Path) -> dict[str, object]:
    value = json.loads(read_text(path))
    if not isinstance(value, dict):
        raise ValueError(f"Expected a JSON object: {path}")
    return value


def write_text(path: Path, value: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary = path.with_name(f".{path.name}.tmp")
    temporary.write_text(value, encoding="utf-8")
    os.replace(temporary, path)


def main() -> None:
    index = read_json(EXECUTION / "REQUIREMENT_INDEX.json")
    summary = read_json(EXECUTION / "TEST_SUMMARY.json")
    task_index = read_json(EXECUTION / "NEXT_TASKS.json")
    counts = index.get("counts")
    if not isinstance(counts, dict):
        raise ValueError("Requirement index is missing counts.")
    status_counts = counts.get("by_status")
    tests = summary.get("tests")
    if not isinstance(status_counts, dict) or not isinstance(tests, dict):
        raise ValueError("Execution index schema is invalid.")
    tasks = task_index.get("tasks")
    if not isinstance(tasks, list):
        raise ValueError("Task index is missing its task list.")
    actionable = [
        task for task in tasks
        if isinstance(task, dict)
        and task.get("status") in {"ACTIVE", "READY_AFTER_ACTIVE_BATCH"}
        and not task.get("blocked_by")
    ]
    next_action = str(actionable[0].get("next_action")) if actionable else "Request the next unblocked batch or a required human decision."
    passed = sum(isinstance(value, dict) and value.get("status") == "PASS" for value in tests.values())
    today = dt.date.today().isoformat()
    active_batch = read_text(EXECUTION / "ACTIVE_BATCH.md")
    checkpoint = "\n".join([
        f"# Checkpoint - {today}",
        "",
        "## Verified state",
        f"- Requirements: {counts.get('total')} total; {status_counts.get('PARTIALLY_IMPLEMENTED', 0)} partial; {status_counts.get('PROPOSED', 0)} proposed.",
        f"- Test-log summary: {passed}/{len(tests)} fixed checks passed.",
        "",
        "## Active batch",
        active_batch,
        "",
        "## Open blockers",
        read_text(EXECUTION / "BLOCKERS.md"),
        "",
        "## Next action",
        next_action,
        "",
    ])
    write_text(EXECUTION / "checkpoints" / f"{today}-checkpoint.md", checkpoint)
    print(f"Wrote checkpoint for {today}.")


if __name__ == "__main__":
    main()
