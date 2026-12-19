# Original-to-Current Reconciliation

Status: PARTIAL. `FR-001`–`FR-017` are retained in `REQUIREMENTS_REGISTER.csv`; 236 v2 feature groups are preserved as proposed baseline records. This report resolves precedence for planning only, not implementation feasibility.

| Topic | v0.1 baseline | v2.0 reassessment | Reconciliation / current disposition |
|---|---|---|---|
| Product scope | Narrow Signal Explorer: research question, imports, evidence, comparison and report | 36-module Product Management OS across four releases | Preserve the narrow wedge as the R1 completion criterion. Treat the remaining OS modules as roadmap, not R1 completion. |
| Runtime/data | Python/FastAPI, SQLite locally, hosted PostgreSQL; do not force heavy ML into Workers | Cloudflare-first TypeScript, Hono, D1, Queues/Workflows, optional DO/R2 | OPEN ADR. A small deterministic R1 feasibility spike must choose the profile; no stack is approved for production. |
| Original FRs | 17 numbered functional requirements, P0–P2 | All mapped to modules/releases | RETAINED. FR-016 remains R2/M09; FR-017 remains R4/M19/M21. |
| User stories/NFRs | 11 stories and 8 NFRs in original PRD | Shared requirements stated but not row-mapped | RETAINED as `US-*` and `NFR-*` seed records; individual implementation/test mapping is still open. |
| R1 breadth | Validate a small vertical slice; collaboration and broad automation were non-goals | Sixteen module entry points named R1 | “Entry point” does not mean feature complete. R1 exit is one authorised CSV/synthetic path through evidence and opportunity brief. |
| Authentication/collaboration | Local persona could work without login; team RBAC non-goal | R1 requires auth/budget controls; collaboration originally mapped to R4 | USER-SELECTED CHANGE: ADR-009/010 select hosted, multi-user workspace foundations now. Preserve original release mappings; specific later collaboration features remain individually unimplemented until evidenced. |
| Evidence retention | Raw evidence/provenance immutable; analysis versioned | Delete/anonymise source material; affected claims become stale | COMPATIBLE ONLY WITH A DATA-LIFECYCLE POLICY: immutable audit metadata/version IDs plus deletable/anonymisable content and propagation tests. |
| AI role | AI proposes; deterministic code calculates; humans correct | Bounded model calls/agents/evaluations with budget/permission gates | RETAINED and strengthened. AI may not manufacture evidence; manual/deterministic operation remains required. |
| Public connectors | App-review collection envisaged | Rights-aware conditional adapters | RESTRICTED. Start authorised CSV/manual/synthetic. Unknown rights prohibit collection; no CAPTCHA bypass. |
| Monitoring | FR-016 changelog monitoring P2; FR-017 scheduled alerts P2 | M09 R2; M19/M21 R4 | RETAIN RELEASE ALLOCATION. Monitoring is not required for initial R1 acceptance. |
| Repository reuse | Potential accelerator | Candidate list and preliminary decisions | CONDITIONAL. No file-level reuse has approval; see repository register. |
| Zero spend | No mandatory paid model APIs | Cloudflare-first zero-spend plan | CONDITIONAL, not PASS. Current free tiers make a small R1 plausible but do not prove deployment or heavy processing viability. |

## Conflicts that require an explicit later decision

1. Deployment profile: local single-user versus hosted multi-workspace.
2. Runtime: validated D1/Workers subset versus alternative local/off-worker processing for work that exceeds free CPU limits.
3. Retention model: exact deletion/anonymisation cascade, backup handling and audit metadata boundaries.
4. Customer/design-partner segment and repeat-workflow success threshold.
5. Provider/model policy and whether any optional external AI provider may be enabled.

No original requirement is marked discarded. A source clause may be retired only through a dated decision that names its historical record, rationale, replacement, owner and approval.
