---
name: pm-traceability
description: Update and verify PM Signal OS canonical requirement and traceability evidence after a tested change.
---

# PM Signal OS Traceability

Read the relevant rows in `02_PRODUCT/REQUIREMENTS_REGISTER.csv` and `02_PRODUCT/TRACEABILITY_MATRIX.csv` plus the recorded test evidence. Retain IDs and mark only `PASS`, `PARTIAL`, `FAIL`, `BLOCKED`, or `NOT TESTED` as supported.

Run `python scripts/verify_traceability.py` after a canonical edit, then `python scripts/build_execution_index.py`. Do not turn a planned test, UI mock, or incomplete local proof into a full implementation claim.
