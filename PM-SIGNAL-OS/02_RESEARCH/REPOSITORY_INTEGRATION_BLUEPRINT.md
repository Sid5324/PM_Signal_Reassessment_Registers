# Repository integration blueprint — preserve one product

**Status:** proposed, compatibility and licence gates are still open. The target is your existing implementation, not a new scaffold. Keep local-single-user or hosted architecture provisional until owner approval; the zero-budget, no mandatory Docker/VPS/runtime constraint remains.

## 1. What to implement ourselves

One product-domain layer owns Project, Product, Source, Signal, Theme, Claim, Evidence, Opportunity, Hypothesis, Requirement, EvalRun, Decision, Release and Outcome. Third-party code should never own a duplicate source of truth for those entities. Existing code takes priority if its acceptance tests pass.

| Capability | Owner | Extension boundary |
|---|---|---|
| Source intake and permissions | PM Signal | parser/connector adapter maps authorised raw input into canonical records |
| Classification/cluster | PM Signal | versioned result adapter; deterministic baseline available without AI |
| Evidence and graph | PM Signal | original source locator, provenance, temporal relationship; React Flow only presentation |
| Opportunity/decision | PM Signal | deterministic calculators and editable evidence links; no clone of scoring UI |
| AI evaluation | PM Signal defines cases/rubrics/config | approved local/CI runner exports evaluation results; tool does not own product decisions |
| Traces | PM Signal normalises authorised traces | vendor export/import adapters; explicit consent and redaction |
| Analytics/outcomes | PM Signal stores versioned metric definitions and outcomes | import aggregates from provider, do not duplicate warehouse |
| Workflows | PM Signal owns policy, budgets, execution ledger | Workers/Jobs/Agents if hosted approved; no additional required orchestrator |
| Auth | Existing architecture after decision | Better Auth only if approved D1 compatibility; auth is not tenant authorisation |
| Delivery | PM Signal requirement version and decision | external issue references; approved writes separately |

## 2. R1 targeted extraction, not rewrite

| Candidate | Locate after checking pinned tree | Narrow spike | Test evidence to demand | Default if blocked |
|---|---|---|---|---|
| Opportunity Radar | README exposes dashboard/, contract/, src/, tests/, public-data/ | Compare prevalence and rank calculator on 30–100 labelled synthetic rows, compare with existing calculation. Avoid importing the snapshot or raw source review dataset without data permission. | deterministic ranking, invalid/unknown samples, distinct app denominators, tie-break, privacy-safe export | maintain current calculation and improve tests |
| Rereflect | README and actual source tree; exact relevant filenames not yet known | Evaluate reusable keyword/intent mapping and triage UX; inspect dependencies before porting any functions | explicit unknown, mixed intent, undo, persistent corrections, no model call | native rule-based pipeline |
| Discovery Lens | observed pipeline/, prompts/, pages/, app.py | Run small authorized or synthetic labelled set in existing local dev environment only if practical; map extraction schemas and codebook | useful clusters backed by exact text ranges, no fake importance/satisfaction, human correction | current deterministic theme grouping |
| Formbricks Hub | repo data-model docs and migrations/ | Compare canonical record fields and tenant scoping to existing import/evidence model | stable ids, duplicate prevention, partial error, source policy, delete propagation | native canonical contract |
| QualCoder | repository/docs; exact implementation files not audited | Study manual annotation; independently implement evidence range/editor | highlight stable range; update correction record, no silent source mutation | native note/evidence detail |

Do not do five spikes to achieve one change. Start with existing code and one high-value deficient feature. Each spike has time box (suggest 30–90 minutes of engineering time, not a Codex quota guarantee), a stop condition, and one requirement/test link. No source code approved by this document.

## 3. R2–R4 selective integration

- **R2 competitive research:** CompetitorScope / Warp PM agent / CompetitorSmart. Use native source registry and staged researcher plan, collect permitted static facts, require explicit evidence and human review before promoting a claim. No guessed pricing, revenue or share. Changedetection.io patterns support static snapshots and diffs. Browser rendering is optional if approved quota permits. Run one fixture with contradictory sources and one stale source.
- **R2 AI evaluation:** Promptfoo is a potential local or CI runner. Native dataset version and evaluation case IDs must survive export and result import. Use fixture JSON to test import before enabling model calls. Agenta, LLM Comparator and LangSmith inform original comparison layout; no full clone. Price catalog as dated source records, not a live paid requirement.
- **R3 discovery:** Discovery Lens and Compass (if accessible) patterns for OST; use typed graph nodes that reference canonical opportunity IDs. Use GrowthBook import when a genuine external experiment exists. Export one AI specification with acceptance tests following OpenSpec conventions without maintaining a second canonical requirements store.
- **R4 continuous intelligence:** native schedules/queue ledger and policy gates; Cloudflare Agents SDK only for justified stateful workloads. Opik or Langfuse trace adapter, not both by default. Use one redacted fixture proving failure-to-approved-case; customer closure/issue statuses imported from authorised Quackback or Plane. Measure actual outcome rather than infer success from release status.

## 4. Proposed interoperability contracts (not an approved API or physical schema)

### Source envelope
```json
{
  "source_id": "stable-id",
  "source_type": "csv",
  "source_rights_status": "approved",
  "external_id": "source-record-id",
  "product_id": "local-product-id",
  "published_at": null,
  "collected_at": "ISO-8601",
  "source_url": null,
  "text": "authorised example",
  "metadata": {},
  "collection_status": "partial",
  "provenance": {"import_id": "job-id", "row_number": 1}
}
```
Source rights and workspace must be resolved server-side, never trusted from client fields. Retain missing dates as null. Idempotency derives from scoped external IDs or conservative hash. Keep original record distinct from corrections; preserve raw only in accordance with approved retention.

### Evaluation result envelope
```json
{
  "run_id": "local-run",
  "dataset_version_id": "pinned",
  "case_id": "case-id",
  "configuration_version_id": "pinned",
  "rubric_version_id": "pinned",
  "status": "completed",
  "assertions": [{"key": "schema_valid", "status": "pass"}],
  "human_review_status": "pending",
  "input_tokens": null,
  "output_tokens": null,
  "latency_ms": null,
  "price_snapshot_id": null,
  "source_artifact_sha256": null
}
```
Numeric fields can be unknown; never fill missing cost with zero. Provider-specific outputs stay in scoped artifact or redacted metadata. Verify immutable input IDs, duplicate import and partial results.

### Evidence graph linking
Record relation type (supports / contradicts / contextualises), source snapshot and locator, target problem/claim, actor, valid_from, last_verified, supersedes and provenance. On deletion invalidate derived claims without preserving deleted text. Use stable graph IDs, not visual node IDs. A deployment/retention policy must explicitly approve any retained metadata.

### Workflow state
pending → running → awaiting_approval | paused_budget | retry_wait → succeeded | partial | failed | cancelled.
Record maximum steps, budget reservation, current step, approval decision and expiry, idempotency key, scoped tool permission, retry classifier and result version. External side effects are opt-in and uniquely keyed. Never reissue ambiguous external writes blindly.

## 5. Code reuse governance and test gate

1. Select one candidate by requirement and assess existing implementation first.
2. Pin exact commit/release; inspect LICENSE, notices, manifests and candidate files; check asset/model/data rights independently.
3. Record exact source path and destination, extracted code vs independently implemented concept, dependency risk and total operational requirements.
4. Reproduce a small fixture without credentials or spending. A local source build is not a hosted runtime proof.
5. Run targeted compatibility tests; if hosted, separately test Workers/D1/runtime, permissions and free resource consumption with user approval.
6. Compare with native baseline; choose only if net benefit exceeds integration maintenance.
7. Add required notices/attribution and version lock; review security and deletion behavior.
8. Update existing requirements evidence and test log. Do not mark passed solely because documentation is written or dependency is installed.

### Minimal decision record
Candidate ID / upstream SHA / requirement IDs / competing native approach / license and file evidence / adapted destination / dependency and runtime findings / raw test logs / budget / chosen decision / approval / rollback plan.

## 6. No extra services by default

No Docker, VPS, Redis, Celery, Postgres/Neo4j cluster, separate agent platform, scraping service, analytics warehouse or AI tracing backend required. Optional R2/Worker services and providers must be assessed against real account limits. A personal local pilot requires no Cloudflare account action; hosted deployment requires owner approval and measured no-spend feasibility. External APIs are opt-in. Do not install all 116 candidates.
