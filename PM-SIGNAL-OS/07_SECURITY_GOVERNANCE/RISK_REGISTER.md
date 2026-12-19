# Risk Register

Status: ACTIVE. All risks are open unless explicitly stated otherwise. Source risk IDs `R1`–`R12` are preserved from the original package; `RISK-*` entries record Phase 0 additions or sharpened controls.

| ID | Risk | Likelihood | Impact | Required mitigation / gate | Status |
|---|---|---:|---:|---|---|
| R1 | Public review endpoints change or block access | High | High | CSV/manual fallback, connector health and source caveat | OPEN |
| R2 | Dataset is not representative | High | High | Denominators, source bias/coverage and validation plan | OPEN |
| R3 | AI clusters unrelated complaints | Medium | High | Human correction, benchmark and confidence gates | OPEN |
| R4 | PMs use it once but do not return | Medium | High | Validate repeat workflow before monitoring expansion | OPEN |
| R5 | Incumbents already solve the target workflow | High | High | Direct competitor task audit and narrow wedge | OPEN |
| R6 | Review content contains PII | Medium | High | Minimise, redact and apply retention/deletion controls | OPEN |
| R7 | Repository licence/dependency unsuitable | Medium | High | Pinned file-level licence, dependency, security and build audit | OPEN |
| R8 | Scope grows into a full PM suite before validation | High | High | Enforce R1 vertical-slice definition of done | OPEN |
| R9 | Public-data terms restrict use | Medium | High | Rights/terms review before connector launch | OPEN |
| R10 | AI inference cost becomes unsustainable | Medium | Medium | Deterministic fallback, reservation and hard caps | OPEN |
| R11 | Trend comparison is statistically misleading | Medium | High | Equal windows, denominators and minimum samples | OPEN |
| R12 | User corrections are overwritten | Medium | High | Versioned annotations and immutable/raw separation | OPEN |
| RISK-CF-001 | Free Worker 10 ms CPU cannot support heavy parsing, ML, clustering or unrestricted agents | High | High | Restrict R1 to bounded thin API/client-local/manual work; benchmark before adoption | OPEN |
| RISK-ARCH-001 | Original Python/PostgreSQL and proposed D1/Workers paths are both unvalidated | High | High | Phase 1 executable R1 feasibility spike; record ADR | OPEN |
| RISK-DATA-001 | Rights, retention and deletion lineage lack operational proof | High | High | Authorised CSV/synthetic default; policy plus deletion fixture | OPEN |
| RISK-AI-001 | No labelled holdout/baseline supports evaluation threshold claims | High | High | Frozen fixtures and human-labelled holdout before quality gate | OPEN |
| RISK-SEC-001 | Hosted identity, authorization, membership lifecycle and tenant isolation are not established in the live runtime | High | High | Validate Access configuration and session lifecycle, invitation/re-linking, role and cross-tenant denial on Cloudflare, plus rate/cost controls | OPEN |
| RISK-OPS-001 | Restore, queue recovery, resource telemetry and quota pause are untested | Medium | High | Persisted ledger and executed restore/budget-exhaustion tests | OPEN |
| RISK-CF-002 | Existing Cloudflare resources may serve another product, and the account's plan and overage exposure are unverified | High | High | Confirm resource ownership; preserve existing deployments; obtain read-only billing visibility and verify no-spend enforcement before live usage or resource changes | OPEN |
| RISK-CF-003 | Concurrent multi-user writes or parallel jobs cause cross-workspace access, lost edits, duplicate effects or unbounded cost | High | High | Verified identity and role checks for every operation, revision guards, idempotent bounded jobs, atomic reservations and negative/concurrency tests in the hosted runtime | OPEN |

Source: `90_ARCHIVE_ORIGINAL_v0.1/18_RISK_REGISTER_AND_DECISION_LOG.md`; current governance, operations and Phase 0 research findings.
