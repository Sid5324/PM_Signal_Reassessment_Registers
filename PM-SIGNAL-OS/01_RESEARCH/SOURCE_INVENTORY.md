# Source Inventory and Precedence

Status: PASS for preservation/integrity; PARTIAL for exhaustive prose-level reconciliation.

## Verified inventory

The supplied consolidated source pack contains 83 files, 310,916 bytes: 78 Markdown files and 5 CSV files. Its supplied `MANIFEST.csv` has 82 content entries (the manifest itself is the remaining file). On 2026-12-18, all 82 SHA-256 entries matched the copied input files.

| Source area | Contents | Role |
|---|---:|---|
| Current v2.0 baseline | Strategy, research, master PRD, 36 module briefs, design, architecture, AI, governance, testing, four release plans, GTM, operations and execution prompt | Proposed current planning baseline |
| `13_TRACEABILITY` | Original 17-FR mapping, 36-module/release register, open gates | Current allocation and known gaps |
| `90_ARCHIVE_ORIGINAL_v0.1` | 22 archived planning documents including original PRD, risks and master document | Historical provenance; original IDs/intent retained |
| `91_ARCHIVE_REASSESSMENT` | Earlier copies of reassessment registers | Reassessment provenance |
| Workspace-root CSVs | Two supplied reassessment registers | Copied separately for provenance |
| User-supplied prompt | Master execution prompt | Controlling execution constraints |

## Precedence rules

1. The user’s current instructions and safety/cost constraints govern this workspace.
2. Current v2.0 numbered baseline files take precedence only where they explicitly supersede archived v0.1 proposals.
3. `FR-001`–`FR-017`, v0.1 user stories, NFRs, risks and decisions remain historical requirements/assumptions until reconciled. They are never silently deleted.
4. A proposed document is not implementation or test evidence. `PASS` requires a recorded, executed verification result.

## Reading and extraction evidence

The Phase 0 audit inspected the current strategy, research/repository, master PRD, all 36 module briefs, design, system/data/API, AI, security, quality gates, R1–R4, GTM, operations and traceability records; it also inspected the original PRD, architecture, data/AI/security/QA/roadmap/operations/risk/traceability material. The generated canonical register contains 308 records: 17 original functional requirements, 11 original user stories, 8 original NFRs, 36 module records and 236 v2 feature-group records.

## Explicit source limitations

- The baseline itself says all module/release specifications are proposed and untested.
- No customer interviews, live connector runs, repository builds, licence-by-file audit, Cloudflare deployment, physical migration, executable OpenAPI contract or release acceptance evidence was supplied.
- The source calls exhaustive original-prose reconciliation open. The 308-record seed preserves the identifiable records but does not turn prose clauses into approved implementation commitments.

See `02_PRODUCT/ORIGINAL_TO_CURRENT_RECONCILIATION.md` and `13_EVIDENCE_REPORTS/PHASE_0_MASTER_REPORT.md`.
