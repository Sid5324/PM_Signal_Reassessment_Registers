---
name: pm-resume
description: Resume PM Signal OS from its latest verified execution checkpoint without reloading the full documentation pack.
---

# PM Signal OS Resume

Read, in order: `AGENTS.md`, `.execution/SESSION_BUDGET.md`, `.execution/CURRENT_STATE.md`, `.execution/ACTIVE_BATCH.md`, and the newest checkpoint. Then load only files named by the active batch.

Verify that the active batch is not blocked in `.execution/BLOCKERS.md`. Re-run only the relevant verification if code or evidence changed since its recorded result. Do not treat a checkpoint as canonical evidence.

Report the active batch, verified test state, blockers, and the smallest next action before broadening scope.
