# Active Batch: R1-B15 - Keyboard Correction and Deletion Flow

Status: COMPLETE  
Release: R1  
Requirements: `FR-011`, `NFR-004`, `NFR-005`; partial evidence only.

## Outcome

`test/browser_keyboard_correction_delete.py` uses keyboard navigation to load and import the synthetic demo, correct an intent, cancel source removal, reopen the dialog and confirm removal of session signals. It verifies the safe initial dialog focus, focus return and status announcement. Recorded as `TE-P2-011`; 16 tests, build and relevant browser regressions passed. This is not a full keyboard, screen-reader, zoom, durable deletion or accessibility conformance test.

The dialog explicitly focuses Keep source after opening. Staged CSV text remains after session-signal removal and requires separate work.

## Next batch

R1-B17: address the staged-CSV retention boundary, subject to a fresh budget and blocker check.
