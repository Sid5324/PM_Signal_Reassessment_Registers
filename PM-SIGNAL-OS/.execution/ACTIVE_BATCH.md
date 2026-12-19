# Active Batch: R1-B18 - Repeated-Import Session Consistency

Status: COMPLETE  
Release: R1  
Requirements: `FR-003`, `FR-006`, `M10`; partial evidence only.

## Outcome

`test/browser_repeated_import.py` verifies unique additions, duplicate-only and invalid-only retries, retained corrections, overlapping imports and a removal count matching the visible ledger. Recorded as `TE-P2-013`; 16 tests, build and relevant browser regressions passed. This remains a single declared session source, not durable storage or multi-source lineage.

The local store and visible ledger now both accumulate accepted unique signals; existing claims are retained and corrections update both views.

## Next batch

R1-B19: surface available local signal provenance, subject to a fresh budget and blocker check.
