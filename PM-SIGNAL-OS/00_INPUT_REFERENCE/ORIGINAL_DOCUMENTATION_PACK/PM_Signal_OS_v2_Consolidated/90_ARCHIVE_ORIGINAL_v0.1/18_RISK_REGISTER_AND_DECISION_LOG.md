# 18 — Risk Register and Decision Log

## 1. Risk register

| ID | Risk | Likelihood | Impact | Mitigation / trigger |
|---|---|---:|---:|---|
| R1 | Public review endpoints change or block access | High | High | CSV fallback, connector health, source caveat |
| R2 | Dataset is not representative | High | High | Show denominator, source bias and coverage |
| R3 | AI clusters unrelated complaints | Medium | High | Human correction, benchmark, confidence gates |
| R4 | PMs use it once but do not return | Medium | High | Validate repeat workflow before adding monitoring |
| R5 | Incumbents already solve target workflow | High | High | Direct competitor tests and narrow wedge |
| R6 | Review content contains PII | Medium | High | Minimise, redact, retention controls |
| R7 | Repository licence/dependency unsuitable | Medium | High | Audit before reuse |
| R8 | Scope grows into full PM suite | High | High | Non-goals and release gates |
| R9 | Public data terms restrict use | Medium | High | Legal/terms review before connector launch |
| R10 | AI inference cost becomes unsustainable | Medium | Medium | Local baseline, batching, budgets |
| R11 | Trend comparisons are statistically misleading | Medium | High | Equal windows, denominators, minimum samples |
| R12 | User corrections are overwritten | Medium | High | Versioned annotations and immutable raw records |

## 2. Initial architecture decisions (proposed)

### ADR-001 — Modular monolith for R1
Decision: one API application and one worker process boundary.
Reason: reduce deployment and debugging overhead.
Revisit when job throughput or team ownership requires separation.

### ADR-002 — SQLite local prototype, PostgreSQL hosted
Decision: SQLite for local proof; PostgreSQL for hosted concurrent use.
Reason: avoid premature managed infrastructure.
Revisit if local-first distribution becomes the core product.

### ADR-003 — CSV is a first-class source
Decision: CSV import is mandatory even if public connectors exist.
Reason: dependable user-controlled input and graceful fallback.

### ADR-004 — Preserve raw evidence
Decision: raw signal content and provenance are immutable; analysis is versioned.
Reason: reproducibility and auditability.

### ADR-005 — Human review for opportunity claims
Decision: model-generated insights are candidates, not validated facts.
Reason: avoid false certainty.

## 3. Decisions not yet approved

- Product name and brand.
- Exact target segment.
- Local-first versus hosted beta.
- Public review connector default status.
- External LLM provider.
- Maximum project size.
- Authentication provider.
- Commercial licensing and hosting model.
- Pricing.
- Whether public source data may be retained and redistributed.
