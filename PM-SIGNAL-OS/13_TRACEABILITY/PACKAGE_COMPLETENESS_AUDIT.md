# PM Signal OS v2 package completeness audit
**Audit date:** 19 December 2026
**Source:** exact supplied PM_Signal_OS_R1-R4_Consolidated_v2.zip (149,857 bytes). ZIP reads successfully; 83 entries including manifest; all 82 manifest-listed entries matched byte counts and SHA-256. The audit is of the archived package, NOT the live D:\PM_Signal_Reassessment_Registers\PM-SIGNAL-OS workspace. User-reported progress: 308 canonical rows, 16 partial R1 local synthetic, 292 proposed, 0 fully evidenced, 12 unsigned R1 acceptance scenarios. These values cannot be verified against live files here.

## 1. Confirmed omissions from v2 archive
| Item | Actual archive observation | Correction provided in addendum |
|---|---|---|
| Consolidated repository selection matrix | Only 02_RESEARCH/REPOSITORY_REUSE.md (3,284 bytes), group-level candidates | Detailed MD + CSV with canonical candidate URL, category, proposed decision, reuse and status |
| Similar existing product applications | Not separated from libraries/tools | SIMILAR_OPEN_SOURCE_PRODUCTS.md |
| Commercial product inspiration | Only brief category overview and historical v0.1 | COMMERCIAL_PRODUCT_INSPIRATION.md and dated source register |
| Feature mapping across 36 modules | Module briefs have reuse suggestions but no consistent feature-group map | MD + CSV keyed to actual 236 feature groups |
| Release reuse mapping | R1–R4 briefs exist, no per-repository staging | RELEASE_WISE_REPOSITORY_MAPPING.md/.csv |
| Licence and runtime review | Warning and partial shortlist only | REPOSITORY_LICENCE_AND_COMPATIBILITY.md, evidence and explicit approval gates |
| Integration blueprint | Logical monolith diagram only; no concrete candidate extraction boundaries | REPOSITORY_INTEGRATION_BLUEPRINT.md |
| Gap analysis | generic open gates, no product-specific delta register | PRODUCT_GAP_AND_INSPIRATION_MATRIX.md |
| Source tracking | historical archived source register; no new consolidated links | SOURCE_REGISTER_AND_RESEARCH_STATUS.md |

## 2. Additional gaps: what is actually absent, partial, or unverified

| Priority | Artifact / question | Evidence from actual archive | Consequence and next action |
|---|---|---|---|
| P0 | Current canonical 308-row register, progress and exact 12 TEST-R1-* plan | Not present in v2; archive has 36-module register and original 17 FRs only | Do not reconstruct or overwrite. In live repo read 02_PRODUCT/REQUIREMENTS_REGISTER.csv, PROGRESS.md, 08_TESTING_EVALUATION/R1_ACCEPTANCE_TEST_PLAN.md; check counts, statuses, ID links |
| P0 | Product decision owner, pilot user/task, local persistence vs hosted | 00_START_HERE/OPEN_GATES list proposed defaults and open gates | Obtain one explicit decision record. Do not start hosted build or assume multi-tenancy approved |
| P0 | Source rights, dataset register and retention | SECURITY_DATA_RIGHTS is policy outline only | Establish rights per source, deletion rules, consent, retention and redistributability. Reject unknown rights. No live scraping until approved |
| P0 | R1 accepted behavior and persistence | Release plan is a brief; no running app, test logs or durable persistence proof in ZIP | Harden 16 existing partial features; resolve session-only vs durable/hosted, then rerun acceptance |
| P0 | Real source/quote lineage and durable corrections | Domain entities and conceptual acceptance only | Verify stable IDs, evidence locator, provenance, correction/undo persistence, and deletion behavior |
| P0 | Actual repo audit and transitive licences | No pinned SHAs, file-by-file selection, dependency lockfiles or notice inventory | Review only selected repo/file; no reuse approval granted |
| P0 | Full NFR and edge-case acceptance | 08_TESTING/QUALITY_GATES.md lists test groups and candidate thresholds only | Use actual test names from live repo, keyboard, reader, zoom, reduced motion, malformed and hostile upload, privacy, budgets, retry and authorised data. Don't claim sign-off |
| P0 | Prose-level v0.1 reconciliation | 17 FR IDs mapped; original prose and user story constraints not exhausted | Require line/section source mapping; conflicts documented as superseded/retained/rejected with decision |
| P1 | Actual current backend physical schema / migrations / OpenAPI | 05_ARCHITECTURE/DATA_API_CONTRACTS.md explicitly says not written | If hosted approved, produce tested SQL migrations, API/DTO validation and transaction/tenant tests; if local choose local persistence contract instead |
| P1 | Complete screen inventory and actual wireframes | 04_DESIGN/UX_UI_SPEC.md is outline only | Map use cases to screen, component, interaction, empty/stale/denied, focus and accessible equivalent. Design actual R1 flow before creating R2 surfaces |
| P1 | Complete module PRDs, per-subfeature stories and dependency graph | 36 briefs each list feature groups and generic instructions | Use existing canonical rows, add exact acceptance tests at implementation; preserve R1-first ordering |
| P1 | Representative real/authorised benchmark corpus | No row-level test dataset; Opportunity Radar public aggregate cannot serve evidence validation | Create synthetic fixtures labelled and approved own data with access; plan independent annotators, holdout, judge agreement; do not use synthetic-only to claim real need |
| P1 | Actual AI model/provider feasibility and economics | 06_AI outline and budget targets only | Pin version/price, account entitlement, no paid overages, measure small run after approval. Default deterministic |
| P1 | Latest account-specific Cloudflare verification | 11_OPERATIONS prior quota snapshot only | Verify current account free plan, existing consumption, no-spend eligibility and hard caps. No deployment without approval |
| P1 | Commercial competitive pricing/entitlements and hands-on workflows | Desk descriptions not validated hands-on | Pilot task benchmark with authorised access; unknown fees/features stay unknown |
| P1 | Evidence of actual PM/AI PM workflow and customer demand | Prior research hypothesis; no interviews or willingness-to-pay proof | Conduct 15–20 interviews if feasible through consent; collect observed workflow and actual usage, no fabricated results |
| P1 | Release 2–4 actual implementation and tests | Four release briefs, all conceptual | Finish R1; map later requirements and acceptance before implementation |
| P2 | Full product growth, GTM and pricing evidence | 10_GTM brief only | Define ICP validation, outreach, conversion, retention, real purchase intent and unit economics; no fixed pricing until data |
| P2 | Operations runbooks, backup/restore and incident drill | 11_OPERATIONS outline only | Implement for approved deployment profile; test restoration and deletion before launch |
| P2 | Agent/skills registry, exact workflow/tool schemas and trace adapters | 06_AI conceptual contracts | R3/R4 add per-capability schemas, permissions, replay, trace import, cost caps, approval records |
| P2 | Final cross-release and security audit | Not executed | Verify only after implemented release gates. No release gate passed by this addendum |

## 3. Prioritised remediation plan using current Codex budget
1. Read the live canonical register, current state and formal acceptance plan. Cross-reference this addendum only for active batch. Verify user decision and exact missing data first.
2. Resolve local/hosted and rights/retention/owner. Preserve existing work. Do not create parallel trackers or new scope IDs.
3. Fix/accept R1 persistence, provenance, correction history, comparison denominators, budgets, retry, deletion and all 12 acceptance scenarios. Audit only needed candidate file(s). Reuse no-model baseline.
4. Complete file-level/licence and data source governance prior to copying or accessing external resources. Document blocked source and product validation independently.
5. After R1 gate: R2 model/data/eval/competitor comparisons. Then R3 requirement/decision/workflow paths; R4 monitoring/trace/outcome loops. Fix release gates rather than adding unrelated features.
6. Final audit and deployment decision. Escalate blockers to owner; no spending or external writes.

## 4. Acceptance status
- Archive inventory and pre-existing manifest verification: PASS.
- Requested missing repository/inspiration documents written: PASS (document existence only).
- Proposed feature-group and module mapping: PASS (coverage of attached v2 register, not active 308 rows).
- Real code reuse verification, licence clearance, data rights, runtime, customer validation and R1–R4 acceptance: NOT TESTED / partially documented / blocked where indicated.
- This addendum neither changes existing implementation nor grants approval, and is not a production release.
