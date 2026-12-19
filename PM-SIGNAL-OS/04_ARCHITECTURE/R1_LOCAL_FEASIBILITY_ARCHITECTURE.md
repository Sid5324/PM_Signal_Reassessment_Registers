# R1 Local Feasibility Architecture

Status: PROVISIONAL. Chosen only to continue no-spend feasibility work while the hosted deployment profile is unresolved.

## Boundary

The local profile is single-user and offline-first for the initial proof. It must not pretend to provide authentication, multi-tenant isolation, Cloudflare compatibility or durable recovery. The only allowed input sources are synthetic fixtures and material the user is authorised to process.

```mermaid
flowchart LR
  U[Local user] --> UI[Future local UI / CLI]
  UI --> D[Typed deterministic domain core]
  D --> R[In-memory feasibility store]
  D --> B[Budget preflight]
  D --> E[Evidence/claim export]
  S[Authorised CSV or synthetic fixture] --> D
  D -. no network / no model / no deployment .-> X[External services]
```

## Components and constraints

| Component | Current proof | Production decision intentionally deferred |
|---|---|---|
| Import boundary | Bounded in-memory CSV parser with allowlisted mapping, rights guard and row issues | Browser/local file selection, encoding support, streaming and malware controls |
| Domain core | Pure TypeScript import, triage, correction, evidence/claim and job-state contracts | Application module/package boundary and API contracts |
| Evidence store | In-memory workspace-scoped contract with deletion → stale-claim propagation | SQLite/local persistence, encryption/backup and data-recovery policy |
| Budget | In-memory operation/write preflight | Durable counters, quota telemetry and account-wide concurrency |
| Intelligence | Deterministic rule-based fallback only | Model/provider selection, evaluation and AI Gateway/Workers AI viability |
| Export | Deterministic Markdown using IDs and limitations, not source text | UX, export formats, safe rendering and share permissions |

## Non-negotiable invariants

- Unknown source rights are rejected before parsing.
- Input remains bounded by byte, row and field limits.
- A workspace scope is supplied to every in-memory read/write; cross-scope evidence is unavailable.
- Source deletion removes matching in-memory signals and marks linked claims stale.
- Job operations are idempotency-keyed and have explicit state transitions.
- No direct network request, filesystem path supplied by a user, HTML sink, dynamic code evaluation or external model call exists in the local harness.

## Graduation gates

The local profile may graduate to a local persisted product only after a storage/backup/retention decision and executable migrations exist. It may graduate to hosted multi-workspace only after explicit user approval, authentication/authorisation design, negative tenant tests, secret handling, privacy policy, incident/recovery plans, and an isolated no-spend Cloudflare/D1 proof.

This document does not supersede the Cloudflare modular-monolith proposal; it isolates the first testable core from that unverified infrastructure decision.
