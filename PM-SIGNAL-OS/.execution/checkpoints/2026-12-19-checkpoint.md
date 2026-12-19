# Checkpoint - 2026-12-19

## Verified state
- Requirements: 308 total; 17 partial; 291 proposed.
- Test-log summary: 12/12 fixed checks passed.

## Active batch
# Active Batch: R1-B15 - Keyboard Correction and Deletion Flow

Status: COMPLETE  
Release: R1  
Requirements: `FR-011`, `NFR-004`, `NFR-005`; partial evidence only.

## Outcome

`test/browser_keyboard_correction_delete.py` uses keyboard navigation to load and import the synthetic demo, correct an intent, cancel source removal, reopen the dialog and confirm removal of session signals. It verifies the safe initial dialog focus, focus return and status announcement. Recorded as `TE-P2-011`; 16 tests, build and relevant browser regressions passed. This is not a full keyboard, screen-reader, zoom, durable deletion or accessibility conformance test.

The dialog explicitly focuses Keep source after opening. Staged CSV text remains after session-signal removal and requires separate work.

## Next batch

R1-B17: address the staged-CSV retention boundary, subject to a fresh budget and blocker check.

## Open blockers
# Open Blockers and Decisions

| ID | Decision or missing evidence | Effect | Status |
|---|---|---|---|
| D-01 | Name the target user and primary task | Determines the validated R1 workflow and customer evidence | USER DECISION REQUIRED |
| D-02 | Confirm local-only versus Cloudflare-hosted, multi-workspace-ready production profile | Blocks persistence, authentication, schema and tenant implementation | USER DECISION REQUIRED |
| D-03 | Approve source-rights, retention, deletion/anonymisation, and PII policy for real data | Blocks authorised non-synthetic ingestion | USER DECISION REQUIRED |
| D-04 | Name product owner and release-acceptance authority | Blocks release sign-off | USER DECISION REQUIRED |
| E-01 | Customer/task validation | Product value and scope remain unvalidated | NOT TESTED |
| E-02 | File-level licences/security/build review for candidate repositories | Blocks code reuse/dependency adoption | PARTIAL |
| E-03 | Cloudflare account/quota/runtime evidence | Not needed for local proof; required before hosted claims | NOT TESTED |

Safe local synthetic work may continue only where it does not assume a resolution above.

## Next action
Investigate and correct retention of staged synthetic CSV after source removal, including browser file input, cancel behavior and tests; do not claim durable erasure.
