# Active Batch: R1-B13 - Candidate Brief Evidence Drill-Down

Status: COMPLETE  
Release: R1  
Scope: local synthetic/browser proof only; no persistence, network, account, or real data.

## Requirement rows

`FR-013`, `M10`.

## Goal

Make the local candidate brief inspectable in the UI: show supporting and counter-evidence identifiers plus all limitations, including an explicit empty-counter state. Continue to exclude raw imported source text and make no persistence claim.

## Relevant context

- `02_PRODUCT/REQUIREMENTS_REGISTER.csv` and `02_PRODUCT/TRACEABILITY_MATRIX.csv`
- `03_DESIGN/R1_LOCAL_INTERACTION_SPEC.md`
- `12_IMPLEMENTATION/phase-1-local-harness/src/App.tsx`
- `12_IMPLEMENTATION/phase-1-local-harness/test/core.test.ts`
- `12_IMPLEMENTATION/phase-1-local-harness/test/App.test.tsx`
- `12_IMPLEMENTATION/phase-1-local-harness/test/browser_export_boundary.py`

## Acceptance evidence

1. The candidate panel is a labelled region with semantic sections/lists for supporting IDs, counter IDs and limitations.
2. The counter-evidence section has a clear empty state after a local correction removes all counter-evidence.
3. Candidate detail contains evidence identifiers and limitations but no raw imported source text.
4. The browser path has no console errors and produces a screenshot artifact.

## Test commands

- `npm run check`
- Local Vite plus all seven Playwright paths: smoke, ingestion safety, content safety, correction history, export boundary, candidate evidence and axe
- `npm run build`
- `npm audit --audit-level=high --no-fund`

## Known blockers

CSV export, a durable report repository, persistence, identity, authorisation, full report context and multi-user approval remain out of scope. This local proof must not imply them.

## Outcome

Completed with 16 passing Vitest tests, seven passing local Playwright paths, a successful Vite build and an audit reporting zero high-severity vulnerabilities. Evidence is recorded as `TE-P2-009`; both requirement rows remain `PARTIALLY_IMPLEMENTED`.
