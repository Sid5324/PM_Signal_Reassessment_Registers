---
name: pm-next-batch
description: Select the next dependency-ready PM Signal OS batch from canonical requirements and recorded blockers.
---

# PM Signal OS Next Batch

Read the budget, current state, blockers, `NEXT_TASKS.json`, and `REQUIREMENT_INDEX.json`. Run `python scripts/select_next_batch.py <R1|R2|R3|R4>` when the index is current.

Choose one coherent batch with 5-12 related requirement rows where practical. It must name requirements, source files, acceptance evidence, test commands, dependencies, and blockers in `ACTIVE_BATCH.md`.

Do not select a task that assumes an unresolved architecture, data-rights, cost, or deployment decision. Record a blocked decision request rather than silently choosing it.
