---
name: pm-checkpoint
description: Save a concise, verified PM Signal OS handoff at a safe batch boundary.
---

# PM Signal OS Checkpoint

Before checkpointing, ensure current test logs end with explicit exit codes, run `python scripts/summarize_tests.py`, and rebuild the execution index if canonical records changed.

Run `python scripts/checkpoint.py`. The checkpoint must identify phase/batch, requirement counts, passed and failed checks, changed files, blockers, and the exact next action.

Do not use a checkpoint to hide failures or replace the canonical evidence records.
