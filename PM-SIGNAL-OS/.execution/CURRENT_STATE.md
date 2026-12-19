# Current State

## Verified baseline

- Canonical register: 308 rows; 17 `PARTIALLY_IMPLEMENTED`, 291 `PROPOSED`; no fully evidenced requirement.
- Release distribution: R1 has 17 partial and 140 proposed rows; R2 59 proposed; R3 61 proposed; R4 31 proposed.
- Local R1 proof: deterministic TypeScript/React browser flow; CSV selection or paste; synthetic-only session memory; 16 Vitest tests; browser smoke, ingestion-safety, content-safety, correction-history, export-boundary, candidate-evidence, and initial axe checks pass.
- No persistence, hosted authentication, tenant isolation, real-data evidence, customer validation, production deployment, or release acceptance exists.

## Phase status

Phases 0-4 are partial. Phases 5-8 are not started. `TASK.md` contains older test-count and UI wording; use the canonical register, test evidence, and Phase reports for current verified status.

## Current batch

`R1-B05`, `R1-B09`, `R1-B12`, `R1-B13`, `R1-B14`, `R1-B15`, `R1-B16`, `R1-B17` and `R1-B18` are complete with partial synthetic evidence. `R1-B19` is next: surface local signal provenance. Check the budget and blockers first.

The supplied repository-reuse addendum was imported additively under `02_RESEARCH/`, `12_EXECUTION/` and `13_TRACEABILITY/`; its candidates remain unapproved research leads. All 16 source manifest entries matched their hashes.

## Read next

Read `AGENTS.md`, `SESSION_BUDGET.md`, `ACTIVE_BATCH.md`, then the requirement rows and implementation files listed there. Consult original inputs only for a conflict or missing requirement.
