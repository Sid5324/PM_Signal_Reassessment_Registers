# Execution Backlog

## Active — Phase 0 recovery and research

| ID | Work | Status | Exit evidence |
|---|---|---|---|
| P0-01 | Preserve and hash supplied sources | PASS | Source copy and supplied manifest retained under `00_INPUT_REFERENCE/` |
| P0-02 | Inventory the package and establish precedence | PASS | `01_RESEARCH/SOURCE_INVENTORY.md` |
| P0-03 | Seed canonical requirement and traceability records | PARTIAL | Existing FR-001–017 and M01–M36 recorded; prose-level extraction remains open |
| P0-04 | Reconcile original vs reassessment baseline | PARTIAL | `02_PRODUCT/ORIGINAL_TO_CURRENT_RECONCILIATION.md` |
| P0-05 | Audit repository candidates, licences and reuse fit | PARTIAL | `01_RESEARCH/REPOSITORY_CANDIDATE_REGISTER.md`; no code reuse approved yet |
| P0-06 | Verify Cloudflare/service feasibility and current zero-spend constraints | PARTIAL | Official-source research; no account smoke test |
| P0-07 | Record risks, unknowns and approval gates | PARTIAL | Risk register, open gates and Phase 0 report |

## Next — Phase 1 feasibility (blocked by evidence)

| ID | Work | Status | Exit evidence |
|---|---|---|---|
| P1-01 | Local deterministic CSV/provenance/dedup/budget/AI-off proof | PARTIAL | 13 Vitest tests plus synthetic local browser smoke, ingestion-safety, and axe evidence; only session-memory/local behavior is proven |
| P1-02 | Dependency pin, licence metadata and high-severity audit for harness | PARTIAL | TypeScript 7.1.2 (Apache-2.0) and Vitest 5.1.2 (MIT); audit clean; transitive licence review remains open |
| P1-03 | Select product deployment profile and owner | PARTIAL | ADR-007 establishes a local single-user feasibility profile; durable local/hosted profile and sponsor remain unassigned |
| P1-04 | D1/job-ledger and tenant-boundary proof | NOT TESTED | Requires isolated no-spend account and a chosen hosted profile |
| P1-05 | Source lifecycle/deletion and actual source-rights policy | NOT TESTED | No persistent data or authorised non-synthetic fixture used |

1. Pick the smallest R1 slice only after source-rights and customer-task hypotheses are selected.
2. Pin and build-test any candidate dependency in an isolated local environment; perform file-level licence review.
3. Complete a non-production Cloudflare compatibility and quota smoke test only with an account that cannot incur paid overages.

## Not started — delivery phases

Phase 2 scope/architecture reconciliation; Phase 3 design and complete specifications; R1–R4 implementation; final integration audit. These are deliberately not marked complete by the existence of the supplied specifications.
