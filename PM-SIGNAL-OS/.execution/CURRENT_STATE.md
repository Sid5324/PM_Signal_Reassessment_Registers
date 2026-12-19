# Current State

## Verified baseline

- Canonical register: 308 rows; 20 `PARTIALLY_IMPLEMENTED`, 288 `PROPOSED`; no fully evidenced requirement.
- Release distribution: R1 has 20 partial and 137 proposed rows; R2 59 proposed; R3 61 proposed; R4 31 proposed.
- Local R1 proof: deterministic TypeScript/React browser flow; synthetic CSV import, provenance, product/intent comparison, search and CSV export; optional synthetic-only browser snapshot; 19 Vitest tests and local browser safety/keyboard checks pass.
- No production/real-data persistence, hosted authentication, tenant isolation, customer validation, production deployment, or release acceptance exists.

## Phase status

Phases 0-4 are partial. Phases 5-8 are not started. `TASK.md` contains older test-count and UI wording; use the canonical register, test evidence, and Phase reports for current verified status.

## Current batch

`R1-B05`, `R1-B09`, and `R1-B12` through `R1-B23` are complete with partial synthetic evidence. `R1-B24` is next: selected-product setup and unmeasured comparison states. Check the budget and blockers first.

ADR-008 selects a local-first, single-user R1. Synthetic snapshot lifecycle is partially tested; migration, recovery, real-source rights and release evidence remain open.

The supplied repository-reuse addendum was imported additively under `02_RESEARCH/`, `12_EXECUTION/` and `13_TRACEABILITY/`; its candidates remain unapproved research leads. All 16 source manifest entries matched their hashes.

## Read next

Read `AGENTS.md`, `SESSION_BUDGET.md`, `ACTIVE_BATCH.md`, then the requirement rows and implementation files listed there. Consult original inputs only for a conflict or missing requirement.
