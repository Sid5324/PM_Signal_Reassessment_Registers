# Phase 1 Feasibility Gates

These are testable gates, not architecture approval. They deliberately exercise no paid plan, production deployment, external write or unknown-rights source.

| Gate | Minimal proof | Pass condition | Failure response |
|---|---|---|---|
| G1 — Deployment profile | Decide local single-user or hosted multi-workspace | Named profile, threat boundary and ownership recorded | Do not implement authentication/tenant model |
| G2 — Data lifecycle | Fixture with authorised/synthetic source, provenance and deletion request | Derived records are located/marked stale and content handling is evidenced | Default to fixtures/manual process; no imported personal data |
| G3 — CSV import | Bounded fixture with valid, invalid and duplicate rows | Mapping, error detail, deduplication and idempotent re-run work | Reduce scope; no connector work |
| G4 — Tenant boundary | Two-workspace negative tests (if hosted) | Every object/list/join rejects cross-workspace access | Block all hosted beta work |
| G5 — D1/job ledger | Isolated free-account test database and bounded job state transitions | Migration, workspace query, recoverable job and read/write telemetry are evidenced | Use local proof only; architecture remains open |
| G6 — Resource pause | Artificial low budget on deterministic fixture | Reservation prevents start; state persists as `paused_budget`; manual fallback works | Block AI/jobs/automation |
| G7 — AI optionality | Run same core fixture with inference disabled | Import, evidence inspection, comparison and export remain useful | Remove AI from R1 critical path |

## Architectural guardrails under test

- The leading hypothesis is a TypeScript modular monolith with browser/client parsing, a thin Worker API, D1/FTS and a persisted job ledger.
- Free Workers have a 10 ms CPU ceiling; parsing large files, ML, embeddings, clustering and broad agents may not be placed there without direct measurements.
- Queues, Workflows, Durable Objects, R2, Workers AI and Browser Run are optional experiments, each requiring independent eligibility/limit/behavior proof.
- On failure, record the result. Do not “fix” feasibility by enabling a paid plan, background spend or an unreviewed third-party service.

Architecture source: supplied `05_ARCHITECTURE/SYSTEM_DESIGN.md` and `DATA_API_CONTRACTS.md`; quota evidence: `11_OPERATIONS/RESOURCE_BUDGET_REGISTER.md`.

## Evidence status — 2026-12-18

| Gate | Status | Evidence / remaining gap |
|---|---|---|
| G1 — Deployment profile | PARTIAL | A local-only feasibility harness is explicitly bounded by ADR-006. The product’s local versus hosted deployment decision remains open. |
| G2 — Data lifecycle | PASS (local harness only) | Unknown-rights sources are rejected; synthetic provenance is retained; source deletion removes affected in-memory signals and marks linked claims stale. No persistent lifecycle or anonymisation proof. |
| G3 — CSV import | PASS (local harness only) | Synthetic fixture proves mapping, invalid-row reporting, conservative deduplication and idempotent retry; no browser/UI/persistence/real-source proof. |
| G4 — Tenant boundary | PARTIAL | In-memory store requires workspace scope and rejects cross-workspace evidence lookup. No authentication, server request boundary, database query or hosted negative test exists. |
| G5 — D1/job ledger | PARTIAL | In-memory idempotent job state-machine/recovery candidate is tested. No Cloudflare account, D1 database, migration or durable ledger was used. |
| G6 — Resource pause | PASS (local harness only) | Operation/write budget exhaustion returns `paused_budget` without records. No platform metering proof. |
| G7 — AI optionality | PASS (local harness only) | The import → deterministic analysis → correction → evidence-only Markdown path has no model call. |

Executed command and results are in `08_TESTING_EVALUATION/TEST_EVIDENCE_REGISTER.md` and `13_EVIDENCE_REPORTS/PHASE_1_FEASIBILITY_REPORT.md`.
