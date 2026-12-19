# Product gap and inspiration matrix — proposed deltas only

The current project reportedly contains 308 canonical requirements and 16 partial R1 items; the actual active workspace is not attached. This register identifies missing or insufficiently specified workflows from the supplied v2 package and fresh desk research. It does **not** add requirements automatically. Reconcile against existing canonical IDs first. Prioritize evidence and acceptance, not feature count.

| Gap / opportunity | Inspiration | User job and proposed refinement | Module / timing | Priority | Proposed acceptance |
|---|---|---|---|---|---|
| Named problem-driven research task | Productboard Spark, CompetitorScope | One investigation begins with target user, question, decision owner, time window and expected action | M01 R1 | P0 | Report cannot imply validation when owner/task missing |
| Data coverage contract | Opportunity Radar, Formbricks Hub | Be explicit about observed sample, rights, missingness and exact denominator; differentiate unknown from zero | M02/M03/M08 R1 | P0 | Review comparison reproduces count/denominator and partial collection status |
| Durable evidence correction | QualCoder, Rereflect | Highlight original records and preserve human overrides, revisions and undo on reload | M04/M10/M12 R1 | P0 | Correct/undo, reload and export original plus current annotations |
| Opportunity scoring transparency | Opportunity Radar, Discovery Lens | Component scores, weighting and sensitivity; no sentiment-as-ODI claim | M13/M16 R1/R3 | P0 | Recalculate rank, show small sample and contradictory evidence |
| Feedback-to-customer closure | Quackback, Canny | Track addressed requests and notify/record closure through authorised channel; no new full support desk | M18/M19 R4 | P2 | Link request to release/outcome; no outbound message without approval |
| Research codebook & evidence slicing | QualCoder | Researcher edits hierarchical codebook, quotes exact text and records coding disagreements | M05/M10 R1–2 | P1 | Excerpt stable under correction; no raw mutation |
| Fact temporal validity | Graphiti, Changedetection, CompetitorScope | Dated price/feature claim and last verified; stale rather than silently overwritten | M09/M11 R2 | P1 | Two snapshots and contradictory dates resolve to qualified state |
| Competitive evidence approval | CompetitorScope | Human reviews competitor candidate, extracted claim and corroboration prior to published report | M08/M10/M20 R2 | P1 | Unsupported or stale claim remains draft |
| Research workflow skills | Warp PM CI agent | Context-aware task templates for pricing/market questions and updates rather than manual prompt repetition | M20/M21 R2/R4 | P1 | Budgeted task returns plan/evidence/report; no unintended write |
| Segment-to-outcome relationship | PostHog, Amplitude, Enterpret | Import authorised aggregate funnel/cohort outcome alongside qualitative theme | M06/M23 R2–3 | P1 | Count and time window preserved; disallow PII/demographic fabrication |
| AI opportunity route | Product workflow hypothesis | Compare rules, ML, LLM, RAG, agent and human; include cost and operational boundary | M25 R1 | P0 | At least one non-AI alternative and clear experiment criterion |
| Task-oriented evaluation datasets | Agenta, Promptfoo | Dataset versions, golden/holdout distinction, reviewer agreement, adjudication; each case linked to intended behavior | M28/M31 R2 | P1 | Import result linked to config/case/rubric; incomplete runs marked |
| Model registry price freshness | OpenRouter | Date, currency, region, unit basis, availability; no automatic billable fallback | M26/M34 R2 | P1 | Stale or unknown price rejects precise cost estimate |
| Customer issue to AI failure | Braintrust, Phoenix, Opik | Failure cluster linked to real affected task/problem, approved test and intended product outcome | M31/M33/M36 R4 | P1 | Redacted failure → approved test → pinned run → decision → outcome |
| Product adoption and AI UX | Amplitude, Dovetail | Define uncertainty, fallback, correction, escalation and success for human-AI experience; test user control | M06/M27/M36 R3 | P1 | User understands failure and resumes manual flow |
| Spec-change propagation | Productboard Spark, Linear | When evidence, objective, configuration or decision changes, flag linked requirements and evals stale | M11/M17/M27 R3 | P1 | Change version, show impacted links; maintain historical spec |
| Release impact review | Productboard Spark, GrowthBook | Plan metric owner, baseline, target, window before release; schedule review only if allowed | M18/M36 R3–4 | P1 | Actual vs expected with uncertainty; no causal conclusion from raw delta |
| Agent approvals & safe recovery | Dify, Cloudflare Agents patterns | Limit steps, retries, tool rights; preflight budget; durable pending/retry states | M21/M32/M35 R3–4 | P1 | duplicate trigger, budget pause, cancelled/expired approval safe |
| Human evaluation accessibility | Agenta, LangSmith | Accessible result comparison; consistent scoring rubric, keyboard and reader support | M28/M31 R2 | P1 | 200% zoom, keyboard and screen-reader test with text alternative |
| Research freshness and no-model mode | Opportunity Radar, Rereflect | Precomputed or deterministic path remains available when API blocked; show freshness and provenance | M12/M20/M24 R1 | P0 | disable calls, complete R1 deterministic workflow and persist result |
| AI monitoring overlap | Braintrust, PostHog, Phoenix | Do not treat trace-to-eval alone as unique; link PM evidence, decision and business outcome | M31/M33/M36 R4 | P1 | Pilot compares workflow with specialist + spreadsheet |
| Synthetic persona guardrail | Dovetail | If simulated research is added, label generated content and keep separate from observed evidence | M06/M15/M35 R3 | P2 | Synthetic record cannot count as validated customer interview |

## Redundancies and scope control
- Do not add a full competitor intelligence service, feedback portal, issue tracker, knowledge database, analytics warehouse, visual automation platform or UI evaluation vendor clone.
- Use one canonical source/evidence model; one canonical AI configuration and evaluation model; one execution ledger. Pick one integration per domain, and only when a real user workflow needs it.
- Keep AI Studio focused on PM-level product choices and evaluation; no foundation model training, unrestricted agents, or paid inference dependency.
- Productboard Spark and Braintrust substantially overlap claimed differentiation. Validate the cross-PM-and-AI-specific end-to-end workflow and zero-mandatory-spend boundary against real alternatives.

## Promotion rule
Before accepting a gap, use the active REQUIREMENTS_REGISTER.csv to find matching ID(s). If existing, enrich acceptance and traceability without inserting duplicates. If genuinely new, record a proposed change with owner and release impact; only incorporate after scope approval. Do not inflate the 308-row count or reset completed/partial status because of this addendum.
