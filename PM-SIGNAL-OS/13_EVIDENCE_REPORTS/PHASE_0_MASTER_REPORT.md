# Phase 0 Master Report — Recovery and Research

Date: 2026-12-18 (Asia/Kolkata)  
Gate status: **PARTIAL**

## Outcome

The project is now structured as an evidence-led execution workspace. Original input is preserved separately; a canonical seed registry reconciles the identifiable baseline records; current Cloudflare and GitHub feasibility research is recorded; and the important unknowns are explicit. No oversized application scaffold was created.

Phase 0 does **not** establish production readiness, a validated architecture, customer demand, licence clearance, connector legality, paid-service approval, deployment success or a passing product test suite.

## Actual evidence collected

| Item | Result | Status |
|---|---|---|
| Input preservation | 83-file consolidated package copied under `00_INPUT_REFERENCE`; 82/82 supplied manifest hashes verified; 310,916 bytes | PASS |
| Baseline inventory | 78 Markdown and 5 CSV source files; current v2 baseline plus archive v0.1 and reassessment records catalogued | PASS |
| Requirement seed | 308 canonical rows: 17 `FR-*`, 11 `US-*`, 8 `NFR-*`, 36 `Mxx`, 236 `Mxx-Fyy`; 308 structural trace rows and no orphan rows. Code, contract and test destinations remain TBD. | PARTIAL |
| Original-to-current reconciliation | Release mappings and principal scope/runtime/data conflicts documented; exhaustive prose clause mapping remains open | PARTIAL |
| GitHub reuse review | Six public candidate commits/licences pinned read-only; none approved for copying/dependency use | PARTIAL |
| Zero-spend technical review | Official Cloudflare free-tier documentation checked read-only; small R1 is plausible but account/runtime behavior untested | PARTIAL |
| Application, connector, security, evaluation and deployment tests | No implementation existed to test | NOT TESTED |

## Baseline facts that change execution

1. The supplied v2.0 pack is explicitly a **proposed planning baseline**. Its 36 modules, acceptance criteria and Cloudflare design are not verified implementation results.
2. Original `FR-001`–`FR-017` remain retained. Monitoring stays later (`FR-016` → M09/R2; `FR-017` → M19/M21/R4).
3. There are 236 module feature groups, but they are not executable contracts. Their seed records explicitly say that input contract, permission, success/error states and fixture are still required.
4. Source rights are a hard gate: unknown rights prohibit collection. The safe immediate data path is authorised CSV/manual data or synthetic fixtures.
5. Public repository names and MIT metadata are not file-level licence approval. Whole-app reuse is rejected/deferred where its runtime violates the target.

## Current feasibility finding

Current official Cloudflare documentation retains free allowances for Workers, D1, Queues, Workflows, Durable Objects, Workers AI, Browser Run and R2. The decisive constraint is Workers Free’s 10 ms CPU per request. Therefore:

- A small personal R1 using manual import, browser/client-side bounded parsing, D1/FTS, deterministic processing and a thin API is **conditionally plausible**.
- Heavy parsing, arbitrary scraping, embeddings, clustering/ML, unrestricted agents, long workflows and continuous monitoring are **not proven** within that runtime envelope.
- Workers AI, Browser Run, R2, Queues, Workflows and Durable Objects are optional, individually gated services—not R1 prerequisites.
- No service account, deployment, billing configuration or paid credit was used in this work.

See [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/), [D1 pricing](https://developers.cloudflare.com/d1/platform/pricing/), [Queues pricing](https://developers.cloudflare.com/queues/platform/pricing/), [Workflows pricing](https://developers.cloudflare.com/workflows/reference/pricing/), [Durable Objects pricing](https://developers.cloudflare.com/durable-objects/platform/pricing/), [Workers AI pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/), [Browser Run pricing](https://developers.cloudflare.com/browser-run/pricing/) and [R2 pricing](https://developers.cloudflare.com/r2/pricing/).

## Material conflicts and recommended handling

| Conflict | Recommendation | Gate |
|---|---|---|
| v0.1 Python/FastAPI/SQLite/PostgreSQL versus v2 TypeScript/D1/Workers | Retain both hypotheses; select only after an executable R1 feasibility spike | G3–G6 |
| Narrow validated wedge versus R1’s 16 module entry points | Make one evidence-to-brief slice the R1 DoD; retain other records as scoped/deferred, not deleted | R1 scope approval |
| Local no-login persona versus hosted auth/multi-workspace model | Explicitly choose deployment profile before writing auth | G1/G4 |
| Immutable evidence versus deletion/retention obligations | Separate immutable audit/version metadata from deletable content; test stale-claim cascade | G2 |
| No-spend mandate versus managed-service assumptions | Enforce hard internal caps, manual/deterministic fallback and fail-closed behavior | G6/G7 |

## Phase 1 entry plan

1. Select the deployment profile and named R1 user/task hypothesis.
2. Write a source-rights/retention policy and use only authorised CSV or synthetic fixtures.
3. Run isolated, no-spend feasibility checks for CSV mapping/deduplication, provenance, job state recovery, tenant boundaries (if hosted), budget pause and inference-disabled use.
4. Pin/inspect any candidate repository at file/dependency level before reuse; build/test it only in isolation.
5. On passed feasibility gates, issue ADRs for runtime, auth/tenant model, data lifecycle, budget counter and optional AI provider. Then create executable data/API/test contracts for the smallest R1 slice.

## Blocking risks and limitations

- No customer interviews or real task observations support the product/ICP assumptions.
- No source connector terms, live data acquisition, storage/retention legality or PII workflow has been validated.
- No physical schema, API contract, UI wireframe, accessibility test, tenant test, restore test, test dataset or AI holdout exists.
- No candidate repository has been built, scanned, file-licence-audited or integration-tested.
- No Cloudflare account smoke test confirms current account eligibility, dashboard metering, limits or deployment behavior.

## Gate decision

**PARTIAL — proceed only to safe Phase 1 feasibility work.** Do not begin broad application construction or claim R1 completion until the defined feasibility gates, traceability destinations and executed tests are evidenced.

Related records: [source inventory](../01_RESEARCH/SOURCE_INVENTORY.md), [repository register](../01_RESEARCH/REPOSITORY_CANDIDATE_REGISTER.md), [reconciliation](../02_PRODUCT/ORIGINAL_TO_CURRENT_RECONCILIATION.md), [risk register](../07_SECURITY_GOVERNANCE/RISK_REGISTER.md), [resource budget](../11_OPERATIONS/RESOURCE_BUDGET_REGISTER.md), [test evidence](../08_TESTING_EVALUATION/TEST_EVIDENCE_REGISTER.md), and [Phase 1 gates](../04_ARCHITECTURE/PHASE_1_FEASIBILITY_GATES.md).
