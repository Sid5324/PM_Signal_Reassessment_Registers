# R1 Acceptance Test Plan — Local Vertical Slice

Status: PROPOSED. Test IDs below are not executed evidence until the future local interface and persistence choices exist.

| Test ID | Requirement(s) | Scenario | Expected result |
|---|---|---|---|
| TEST-R1-001 | FR-001 | Create a local project with required question; omit it once | Saved session context with clear required-field error on omission |
| TEST-R1-002 | FR-002 | Add three valid products, then attempt a fourth/duplicate | Clear limit and duplicate behavior; no silent overwrite |
| TEST-R1-003 | FR-003, M02-F01 | Map valid CSV with invalid and duplicate rows | Valid rows accepted; invalid reasons and duplicates visible; source/mapping retained for retry |
| TEST-R1-004 | FR-005, NFR-002 | Pause budget before import and retry after permitted adjustment | No records on pause; stable status/reason; safe retry path |
| TEST-R1-005 | FR-006, FR-008, M03, M10 | Inspect an imported signal and evidence claim | Provenance, rights, source/input row and evidence IDs visible within scope |
| TEST-R1-006 | FR-009, FR-011 | View deterministic suggestion, correct it and reopen record | Original suggestion and correction history persist; unknown remains selectable |
| TEST-R1-007 | FR-010, FR-012 | Compare deterministic counts across products | Denominators/scope shown; zero is distinct from unknown; no causal language |
| TEST-R1-008 | FR-013, FR-014 | Create candidate brief and export twice from same version | Evidence/counter-evidence/limitations included; deterministic Markdown matches |
| TEST-R1-009 | NFR-004, RISK-DATA-001 | Delete source referenced by a claim | Content removed/anonymised according to chosen policy; dependent claim becomes stale |
| TEST-R1-010 | NFR-005, UX baseline | Keyboard-only import/correct/delete/export; 200% zoom; screen reader | All controls labelled/reachable; error and status announced; no focus trap/obscured focus |
| TEST-R1-011 | NFR-003, RISK-SEC-001 | Render evidence containing HTML/script-like text | Text is not executed or interpreted as markup; no browser-side code execution |
| TEST-R1-012 | NFR-008, G7 | Disable inference and execute full fixture journey | Import, inspect, compare and export still work without a model/provider |

## Evidence required per execution

Save exact fixture version/hash, command or interaction script, browser/runtime/environment, expected/actual result, timestamp, screenshots or trace only when they do not contain sensitive source content, and status. A passing harness unit test can support a sub-assertion but cannot replace these end-to-end acceptance tests.

## Current relationship to executed evidence

TE-P1-001 through TE-P1-004 support deterministic local-contract portions of TEST-R1-003 through TEST-R1-012. Every `TEST-R1-*` remains NOT TESTED until a real local interface and selected persistence layer are exercised.
