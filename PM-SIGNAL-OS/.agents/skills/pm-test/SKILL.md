---
name: pm-test
description: Run and record targeted PM Signal OS tests without confusing proposed acceptance criteria with executed evidence.
---

# PM Signal OS Test

Read the active batch for exact test commands and expected evidence. Run the smallest affected tests first; use broader checks only at an integration boundary.

Save raw output in the fixed `.execution/logs/` filenames with an explicit `EXIT_CODE=<n>` marker, then run `python scripts/summarize_tests.py`. Inspect full logs only when their summary is insufficient.

Record commands, fixtures, results, limitations, and artefacts in the test evidence register. A compilation or unit-test pass does not sign off a formal acceptance scenario by itself.
