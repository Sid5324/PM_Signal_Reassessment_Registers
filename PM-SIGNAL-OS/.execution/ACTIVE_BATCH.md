# Active Batch: R1-B17 - Staged CSV Removal Boundary

Status: COMPLETE  
Release: R1  
Requirements: `NFR-004`; partial evidence only.

## Outcome

`test/browser_staged_removal.py` verifies cancellation preserves staging and signals, and confirmation clears session signals, staging, file selection, mapping, import result and source rights. Delayed file-read and import completion cannot restore removed session data. Recorded as `TE-P2-012`; 16 tests, build and relevant browser regressions passed. It does not establish secure memory wiping, source-file or export deletion, or durable deletion.

The confirmation explains that all staged CSV data and file selection will be cleared. A delayed dialog close event no longer closes a reopened dialog.

## Next batch

R1-B18: investigate repeated-import session consistency, subject to a fresh budget and blocker check.
