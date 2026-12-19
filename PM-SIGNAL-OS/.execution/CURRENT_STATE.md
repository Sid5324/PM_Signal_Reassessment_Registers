# Current State

## Verified baseline

- Canonical register: 308 rows; 25 `PARTIALLY_IMPLEMENTED`, 283 `PROPOSED`; no fully evidenced requirement.
- Release distribution: R1 has 25 partial and 132 proposed rows; R2 59 proposed; R3 61 proposed; R4 31 proposed.
- Local R1 proof: deterministic TypeScript/React browser flow; synthetic CSV import, provenance, product comparison, manually grouped themes and explicit counter-evidence, search and CSV export; optional synthetic-only browser snapshot; 21 Vitest tests and local browser safety/keyboard checks pass.
- ADR-009/010 select Cloudflare-hosted, multi-user R1 with a small resource footprint and bounded concurrency. Candidate workspace/project schema, project service and synthetic job ledger pass eight, seven and nine SQLite-backed tests respectively, including parallel claims and duplicate submissions. No live D1 or Cloudflare runtime test has run. Existing PM Intelligence resources were inventoried read-only; their relationship to this project and the account's billing plan are unverified.
- No PM Signal OS production/real-data persistence, hosted authentication, tenant isolation, customer validation, production deployment, or release acceptance exists.

## Phase status

Phases 0-4 are partial. Phases 5-8 are not started. `TASK.md` contains older test-count and UI wording; use the canonical register, test evidence, and Phase reports for current verified status.

## Current batch

`R1-B05`, `R1-B09`, and `R1-B12` through `R1-B27` are complete with partial synthetic evidence. `R1-B28` is in progress: a workspace/project schema, internal project service and bounded synthetic jobs have SQLite evidence; integrate verified identity, real-job safety and recovery, build the Cloudflare application and test D1 next. Check budget and blockers first.

ADR-008's local-first deployment direction is superseded by ADR-009. The synthetic snapshot is a development artifact; migration, recovery, real-source rights and release evidence remain open.

The supplied repository-reuse addendum was imported additively under `02_RESEARCH/`, `12_EXECUTION/` and `13_TRACEABILITY/`; its candidates remain unapproved research leads. All 16 source manifest entries matched their hashes.

## Read next

Read `AGENTS.md`, `SESSION_BUDGET.md`, `ACTIVE_BATCH.md`, then the requirement rows and implementation files listed there. Consult original inputs only for a conflict or missing requirement.
