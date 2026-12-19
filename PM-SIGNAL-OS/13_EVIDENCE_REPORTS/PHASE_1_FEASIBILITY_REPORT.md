# Phase 1 Feasibility Report - Local Deterministic Harness

Date: 2026-12-18 (Asia/Kolkata)  
Gate status: **PARTIAL**

## Objective

Exercise the smallest safe, no-spend R1 mechanics without choosing a production runtime: source-rights rejection, bounded CSV input, provenance, conservative deduplication, idempotent retry, budget pause, deterministic classification, human correction, evidence-only export, workspace scope, deletion/staleness and job-state behavior.

## Implemented proof

Location: `12_IMPLEMENTATION/phase-1-local-harness/`

The deterministic core accepts CSV text only in memory. It has no filesystem reads, network fetches, URL handling, database, external inference, credentials or deployment configuration. The local browser wrapper adds a bounded native file control that reads a browser-provided `File` object only; it does not receive or use a filesystem path and has no network path. The proof rejects unknown source rights before parsing; validates/bounds mapping and content; uses `Map`/allowlists and null-prototype mapping records rather than dynamic object merges; and keeps untrusted source text out of generated Markdown. Its SHA-256 signal fingerprint uses Web Crypto, not a model or paid service.

## Executed evidence

| Check | Result |
|---|---|
| `npm run check` | PASS - `tsc --noEmit` plus 12/12 deterministic core tests passed; the UI suite brings the project total to 13 tests |
| `npm audit --audit-level=high --no-fund` | PASS - 0 vulnerabilities reported |
| Targeted source scan | PASS - no eval, dynamic Function, fetch, HTML sink, filesystem, child-process or `Object.assign` pattern in harness source/tests |
| Paid/deployment activity | NOT PERFORMED - no account, API key, model call, Cloudflare resource or external source was used |

## Defect found during the proof

The first workspace-scope test exposed an inconsistency: a `sig_`-prefixed SHA-256 identifier is 68 characters, but the opaque-ID guard allowed 64. The failed test created no persisted state. The guard was tightened while retaining a bounded allowlist (1-128 alphanumeric, underscore, or hyphen characters), and the complete suite was rerun successfully at 12/12 core tests. A later test added calendar-valid-date and duplicate-header rejection.

## Gate assessment

- G3 CSV import: local proof passed for mapping, invalid rows, duplicate prevention and retry idempotency.
- G6 resource pause: local proof passed for pre-parse operation exhaustion and pre-write budget exhaustion.
- G7 AI optionality: local proof passed; the whole fixture journey runs without inference.
- G1: partial only; the product deployment profile remains unresolved.
- G2: local contract proof passed for source deletion and stale-claim propagation; no persistent retention/anonymisation lifecycle exists.
- G4: local workspace-scope contract proof passed; no hosted authorisation/request/database negative test exists.
- G5: local idempotent state-machine proof passed; no D1 migration, persistence or Cloudflare account exists.

## Non-claims and next gate

This result does not validate a production user interface, local persistence, actual tenant isolation, CSV encodings beyond the test parser, model quality, clustering, R1 acceptance, customer value, deployment, D1 cost, Cloudflare runtime or production security. The bounded local file-control path has synthetic browser evidence only; it is not a real-data or hostile-file acceptance result.

The next safe step is an explicit G1 decision (local single-user or hosted multi-workspace) and a source-rights/retention policy. Only then should an isolated no-spend D1/tenant/job-ledger feasibility spike be created. Do not add an external connector, paid model, or production deployment based on this harness.
