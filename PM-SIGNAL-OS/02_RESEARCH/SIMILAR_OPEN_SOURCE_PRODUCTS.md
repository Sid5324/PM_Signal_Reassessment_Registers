# Similar and complementary product applications
The priority is existing working products that solve actual PM or AI PM jobs. Documented functionality is not independently reproduced. "Open source" in project marketing is not sufficient to approve code reuse; this list deliberately includes source-available and mixed-license products. All references are for independent design; no copying proprietary UI.

## Top product inspiration and extraction targets

| Rank | Product | Why inspect | Concrete integration boundary | Stop condition |
|---|---|---|---|---|
| 1 | Opportunity Radar | Closest original app-review wedge, typed aggregate dashboard, reproducible ranking | Inspect dashboard, contract, src and tests as shown in repo tree. Reuse only approved functions; build evidence view from authorised data, not public snapshot | Existing R1 comparison already meets tests or rights unresolved |
| 2 | Rereflect | Closest unified VoC app; imports, categorisation and triage | Inspect feedback workflow, classifier inputs and correction semantics; extract only licensed UI/logic; do not bring backend | Mandatory Docker/PG/Celery or conflicting domain ownership |
| 3 | Discovery Lens | Evidence-based discovery/JTBD/OST | Inspect pipeline/, prompts/, pages/; compare clustering with existing R1 deterministic baseline. Explicitly distinguish proxy scoring from measured customer importance | No improvement on labelled sample, or Python required in production |
| 4 | Formbricks Hub (new) | Structured feedback model feeding humans and agents | Study canonical feedback record and enrichment job contracts; adapt to existing domain and D1 if hosted | Do not spin up its Go/Postgres stack |
| 5 | QualCoder (new) | Non-LLM qualitative research coding | Implement our own range annotation, codebook edits and evidence viewer; avoid desktop dependency | Do not copy LGPL code without review |
| 6 | CompetitorScope (new) | Direct competitor research, traceable sources and human review | Inspect public tree doc/docs/src/evals/tests/web; build our own bounded claim review stage | Source/license unavailable, paid-only runtime, unchecked claims |
| 7 | Warp competitive intelligence agent (new) | Direct PM skills for research, pricing, specs and briefings | Inspect .warp/skills, knowledge and reports; independently adapt role contracts into PM skills, not Warp runtime | No licence clearance or provider-dependent actions |
| 8 | Agenta | AI PM playground and test history | Compare interaction model, versioned configurations and annotation; build minimal task-specific UI | Existing user task does not require full agent builder |
| 9 | Opik / Langfuse | Mature trace and evaluation workflow ecosystem | Import only authorised redacted records and result schemas; choose one connector per actual pilot | No hosted credentials/rights or paid prerequisite |
| 10 | GrowthBook / PostHog | Experiments and actual outcomes | Import aggregate metrics and predeclared criteria; link to PM hypothesis and decision | Don't build a telemetry warehouse or replay system |
| 11 | Quackback (new) | Support/feedback/roadmap plus customer closure | Reference post-resolution status and feedback linkage; integration optional | Avoid copying AGPL implementation or starting parallel support suite |
| 12 | Plane | Delivery and engineering handoff | Issue reference and sync via authorised integration; own evidence/decision linkage only | No separate tracker |
| 13 | Changedetection.io | Existing change history and monitoring semantics | Native bounded fetch/diff with source permissions, event dedup and stale state | No mandatory Python or browser service |
| 14 | Dify / Flowise / Langflow | Agent and RAG workflow patterns | Original limited graph/form builder, typed tools, simulation and approval | No generic workflow clone and no restricted-source copying |

## How each similar project fits
### REPO-001 — [Opportunity Radar](https://github.com/Code-with-Beto/opportunity-radar)
- **Scope fit:** Product application; modules M05, M08, M12, M13.
- **Proposed reuse:** Aggregate ranking, filters, coverage and privacy boundary; inspect dashboard and contract.
- **Runtime boundary:** React/TS dashboard portable candidate; private SQLite/Python pipeline not mandatory.
- **Licence evidence:** MIT code; tracked aggregate CC BY-SA 4.0, underlying rights unresolved.
- **Decision:** EXTRACT (candidate); source status VERIFIED. Exact reusable paths and pinned commit not approved.

### REPO-002 — [Rereflect](https://github.com/haqaliz/rereflect)
- **Scope fit:** Product application; modules M02, M04, M05, M12, M19, M22.
- **Proposed reuse:** Ingestion configuration, triage, taxonomy, human workflow, optional keyword baseline.
- **Runtime boundary:** Docker/FastAPI backend not acceptable; port selected logic only.
- **Licence evidence:** MIT stated in README.
- **Decision:** EXTRACT (candidate); source status VERIFIED. Exact reusable paths and pinned commit not approved.

### REPO-003 — [Discovery Lens](https://github.com/Lookus22/discovery-lens)
- **Scope fit:** Product application; modules M05, M06, M10, M12, M13.
- **Proposed reuse:** Pipeline and prompts for evidence-linked JTBD, problem clustering and OST.
- **Runtime boundary:** Streamlit/Python reference; no mandatory Python host.
- **Licence evidence:** MIT reported previously; license file visible, contents not rechecked.
- **Decision:** ADAPT (candidate); source status VERIFIED. Exact reusable paths and pinned commit not approved.

### REPO-004 — [Compass](https://github.com/rbcodelabs/compass)
- **Scope fit:** Product application; modules M13, M14, M15, M18.
- **Proposed reuse:** Candidate opportunity/solution/experiment navigation; investigate only if accessible.
- **Runtime boundary:** Unknown; retrieval failed.
- **Licence evidence:** Unknown; no copying.
- **Decision:** REFERENCE (candidate); source status BLOCKED. Exact reusable paths and pinned commit not approved.

### REPO-005 — [ReviewScope](https://github.com/AriBhuiya/ReviewScope)
- **Scope fit:** Product application; modules M02, M04, M05, M12, M23.
- **Proposed reuse:** Job stages, review trend views and cached versus fresh data distinction.
- **Runtime boundary:** Go/FastAPI/Python/Mongo/Docker unsuitable as full stack.
- **Licence evidence:** Licence file requires review.
- **Decision:** REFERENCE (candidate); source status VERIFIED. Exact reusable paths and pinned commit not approved.

### REPO-006 — [LogChimp](https://github.com/logchimp/logchimp)
- **Scope fit:** Product application; modules M04, M05, M18, M22.
- **Proposed reuse:** Feedback boards, status and roadmap lifecycle.
- **Runtime boundary:** Full self-hosted service; avoid second backend.
- **Licence evidence:** Recheck exact license.
- **Decision:** REFERENCE (candidate); source status VERIFIED. Exact reusable paths and pinned commit not approved.

### REPO-007 — [Fider](https://github.com/getfider/fider)
- **Scope fit:** Product application; modules M04, M13, M18, M22.
- **Proposed reuse:** Feedback request and vote import; link status to outcomes.
- **Runtime boundary:** Only authorised API/export; no deployment.
- **Licence evidence:** AGPL-3.0 repository label.
- **Decision:** INTEGRATE (candidate); source status VERIFIED. Exact reusable paths and pinned commit not approved.

### REPO-008 — [Formbricks](https://github.com/formbricks/formbricks)
- **Scope fit:** Product application; modules M02, M06, M15, M23.
- **Proposed reuse:** Survey responses, targeting and research metadata.
- **Runtime boundary:** Authorised export or SDK; no full stack.
- **Licence evidence:** AGPLv3 stated via org README; verify editions/files.
- **Decision:** INTEGRATE (candidate); source status VERIFIED. Exact reusable paths and pinned commit not approved.

### REPO-009 — [Formbricks Hub](https://github.com/formbricks/hub)
- **Scope fit:** Product backend; modules M02, M03, M05, M10, M12.
- **Proposed reuse:** Typed feedback records, tenant scope and incremental enrichment.
- **Runtime boundary:** Go + PostgreSQL reference only; port domain concepts.
- **Licence evidence:** Apache-2.0 stated in repository.
- **Decision:** ADAPT (candidate); source status VERIFIED. Exact reusable paths and pinned commit not approved.

### REPO-010 — [Quackback](https://github.com/QuackbackIO/quackback)
- **Scope fit:** Product application; modules M04, M05, M09, M18, M22.
- **Proposed reuse:** Support-to-feedback, status/changelog, knowledge and closure patterns.
- **Runtime boundary:** Self-host service not mandatory; integrate only if authorised.
- **Licence evidence:** AGPL-3.0 repository label.
- **Decision:** REFERENCE (candidate); source status VERIFIED. Exact reusable paths and pinned commit not approved.

### REPO-011 — [OpenLoop](https://github.com/we-are-singular/OpenLoop)
- **Scope fit:** Product application; modules M04, M18, M19, M22.
- **Proposed reuse:** Feedback widget and public roadmap/status conventions; optional customer closure.
- **Runtime boundary:** Node/PostgreSQL; repo setup URL mismatch needs clarification.
- **Licence evidence:** Unknown.
- **Decision:** REFERENCE (candidate); source status VERIFIED. Exact reusable paths and pinned commit not approved.

### REPO-012 — [QualCoder](https://github.com/ccbogel/QualCoder)
- **Scope fit:** Product application; modules M05, M06, M10, M12.
- **Proposed reuse:** Manual coded excerpts, coding categories and research annotation.
- **Runtime boundary:** Desktop qualitative tool; no hosted dependency.
- **Licence evidence:** LGPL-3.0 repo label.
- **Decision:** REFERENCE (candidate); source status VERIFIED. Exact reusable paths and pinned commit not approved.

### REPO-013 — [Taguette](https://github.com/Taguette/taguette)
- **Scope fit:** Product application; modules M05, M10, M12.
- **Proposed reuse:** Qualitative coding and evidence annotation lead; verify canonical source first.
- **Runtime boundary:** Unknown; retrieval failed.
- **Licence evidence:** Unknown.
- **Decision:** REFERENCE (candidate); source status BLOCKED. Exact reusable paths and pinned commit not approved.

### REPO-014 — [CompetitorScope](https://github.com/maomaozhe/CompetitorScope)
- **Scope fit:** Product application; modules M07, M08, M09, M10, M20.
- **Proposed reuse:** Candidate review, source extraction, evidence gates, structured report.
- **Runtime boundary:** Python/web prototype; no clone until rights and code verified.
- **Licence evidence:** No licence verified.
- **Decision:** REFERENCE (candidate); source status VERIFIED. Exact reusable paths and pinned commit not approved.

### REPO-015 — [CompetitorSmart](https://github.com/t0moon/competitorsmart)
- **Scope fit:** Product reference implementation; modules M07, M08, M09, M17, M20.
- **Proposed reuse:** Market comparison outline and source linked research stages.
- **Runtime boundary:** Python/LangGraph and external inference; not mandatory.
- **Licence evidence:** Unknown.
- **Decision:** REFERENCE (candidate); source status VERIFIED. Exact reusable paths and pinned commit not approved.

### REPO-016 — [Warp competitive intelligence agent](https://github.com/warpdotdev/competitive-intelligence-agent-oss)
- **Scope fit:** Product reference implementation; modules M07, M08, M17, M20, M21.
- **Proposed reuse:** PM-specific skill workflow ideas, weekly brief, pricing research.
- **Runtime boundary:** Warp-dependent examples; rewrite as native bounded skills.
- **Licence evidence:** MIT repository label.
- **Decision:** ADAPT (candidate); source status VERIFIED. Exact reusable paths and pinned commit not approved.

### REPO-017 — [Market Research Agent](https://github.com/sankasuresh/marketresearch)
- **Scope fit:** Product reference implementation; modules M07, M08, M17, M20.
- **Proposed reuse:** Research depth, competitor selection, separate export approvals.
- **Runtime boundary:** Python/Streamlit/You.com; avoid provider dependence.
- **Licence evidence:** Unknown.
- **Decision:** REFERENCE (candidate); source status VERIFIED. Exact reusable paths and pinned commit not approved.

### REPO-018 — [Competitor Research](https://github.com/Str1nX03/Competitor-Research)
- **Scope fit:** Product reference implementation; modules M07, M08, M17, M20.
- **Proposed reuse:** Research/reporter separation, streaming progress and report structure.
- **Runtime boundary:** Python/LangGraph; do not import speculative revenue estimates as facts.
- **Licence evidence:** Unknown.
- **Decision:** REFERENCE (candidate); source status VERIFIED. Exact reusable paths and pinned commit not approved.

### REPO-019 — [Competitive Intelligence Monitor](https://github.com/Laksh-star/competitive-intelligence)
- **Scope fit:** Product reference implementation; modules M08, M09, M19, M20.
- **Proposed reuse:** Saved fixture mode, typed event extraction, MCP queries and digests.
- **Runtime boundary:** Optional Tavily/LLM/PostgreSQL live mode not mandatory.
- **Licence evidence:** Unknown.
- **Decision:** REFERENCE (candidate); source status VERIFIED. Exact reusable paths and pinned commit not approved.

### REPO-020 — [Plane](https://github.com/makeplane/plane)
- **Scope fit:** Product application; modules M14, M17, M18, M22.
- **Proposed reuse:** Remote issue linkage and work status; no duplicated tracker.
- **Runtime boundary:** Existing authorised API/export; full Django/Redis/PG not required.
- **Licence evidence:** Verify edition and licence.
- **Decision:** INTEGRATE (candidate); source status VERIFIED. Exact reusable paths and pinned commit not approved.

### REPO-021 — [GrowthBook](https://github.com/growthbook/growthbook)
- **Scope fit:** Product application; modules M15, M18, M23, M36.
- **Proposed reuse:** Experiment definition, metric and variant result linkage.
- **Runtime boundary:** API/export only, no hosted service requirement.
- **Licence evidence:** MIT core; separate enterprise directories.
- **Decision:** INTEGRATE (candidate); source status VERIFIED. Exact reusable paths and pinned commit not approved.

### REPO-022 — [PostHog](https://github.com/PostHog/posthog)
- **Scope fit:** Product application; modules M06, M15, M18, M23, M33, M36.
- **Proposed reuse:** Funnel/cohort metrics and outcome links; authorised aggregated imports.
- **Runtime boundary:** Large multi-service platform; use export/API only.
- **Licence evidence:** Mixed; check edition; FOSS mirror separate.
- **Decision:** INTEGRATE (candidate); source status VERIFIED. Exact reusable paths and pinned commit not approved.

### REPO-023 — [PostHog FOSS](https://github.com/PostHog/posthog-foss)
- **Scope fit:** Product application; modules M15, M18, M23, M33.
- **Proposed reuse:** Non-proprietary analytics implementation reference.
- **Runtime boundary:** Not a new backend; complex deployment.
- **Licence evidence:** MIT repository label; check files.
- **Decision:** REFERENCE (candidate); source status VERIFIED. Exact reusable paths and pinned commit not approved.

### REPO-024 — [OpenPanel](https://github.com/Openpanel-dev/openpanel)
- **Scope fit:** Product application; modules M06, M15, M23.
- **Proposed reuse:** Funnel, cohort, event and privacy controls UX.
- **Runtime boundary:** Do not run another analytics server.
- **Licence evidence:** Licence not rechecked.
- **Decision:** REFERENCE (candidate); source status VERIFIED. Exact reusable paths and pinned commit not approved.

### REPO-025 — [Agenta](https://github.com/Agenta-AI/agenta)
- **Scope fit:** Product application; modules M28, M29, M30, M31, M32.
- **Proposed reuse:** Playground variants, datasets, test history, workflow workbench.
- **Runtime boundary:** No whole backend; PM-facing surface built independently.
- **Licence evidence:** Edition/component terms need review.
- **Decision:** REFERENCE (candidate); source status VERIFIED. Exact reusable paths and pinned commit not approved.

### REPO-026 — [Langfuse](https://github.com/langfuse/langfuse)
- **Scope fit:** Product application; modules M29, M31, M33, M34, M36.
- **Proposed reuse:** Prompt/trace/dataset interchange; trace-to-eval workflow.
- **Runtime boundary:** Only authorised data import/API; no mandatory self-host.
- **Licence evidence:** MIT core; enterprise code commercially licensed.
- **Decision:** INTEGRATE (candidate); source status VERIFIED. Exact reusable paths and pinned commit not approved.

### REPO-027 — [Arize Phoenix](https://github.com/Arize-ai/phoenix)
- **Scope fit:** Product application; modules M30, M31, M33, M34, M36.
- **Proposed reuse:** Span inspector, annotation, failed run to dataset.
- **Runtime boundary:** Python server and Docker not required; import compatible trace shape.
- **Licence evidence:** ELv2 observed in phoenix-evals package; do not assume unrestricted SaaS.
- **Decision:** REFERENCE (candidate); source status VERIFIED. Exact reusable paths and pinned commit not approved.

### REPO-028 — [Opik](https://github.com/comet-ml/opik)
- **Scope fit:** Product application; modules M28, M29, M31, M33, M34, M36.
- **Proposed reuse:** Trace, experiment result and scoring import.
- **Runtime boundary:** API/export only; test small fixtures.
- **Licence evidence:** Apache-2.0 repository label.
- **Decision:** INTEGRATE (candidate); source status VERIFIED. Exact reusable paths and pinned commit not approved.

### REPO-029 — [Dify](https://github.com/langgenius/dify)
- **Scope fit:** Product application; modules M20, M28, M30, M32.
- **Proposed reuse:** Workflow stages, run inspect, model/tool config patterns.
- **Runtime boundary:** No mandatory Dify stack or replicated UI.
- **Licence evidence:** Modified Apache-based terms; multi-tenant/branding restrictions red flag.
- **Decision:** REFERENCE (candidate); source status VERIFIED. Exact reusable paths and pinned commit not approved.

### REPO-030 — [Flowise](https://github.com/FlowiseAI/Flowise)
- **Scope fit:** Product application; modules M28, M30, M32.
- **Proposed reuse:** Visual nodes and workflow inspection, not full deployment.
- **Runtime boundary:** Node service; evaluate small concepts.
- **Licence evidence:** Unverified.
- **Decision:** REFERENCE (candidate); source status PRIOR. Exact reusable paths and pinned commit not approved.

### REPO-031 — [Langflow](https://github.com/langflow-ai/langflow)
- **Scope fit:** Product application; modules M28, M30, M32.
- **Proposed reuse:** RAG canvas and component input/output pattern.
- **Runtime boundary:** Python server; no mandatory deployment.
- **Licence evidence:** Unverified.
- **Decision:** REFERENCE (candidate); source status PRIOR. Exact reusable paths and pinned commit not approved.

### REPO-032 — [AnythingLLM](https://github.com/Mintplex-Labs/anything-llm)
- **Scope fit:** Product application; modules M10, M20, M30.
- **Proposed reuse:** Workspace knowledge and retrieval interaction.
- **Runtime boundary:** Full runtime unnecessary.
- **Licence evidence:** Unverified.
- **Decision:** REFERENCE (candidate); source status PRIOR. Exact reusable paths and pinned commit not approved.

### REPO-033 — [Open WebUI](https://github.com/open-webui/open-webui)
- **Scope fit:** Product application; modules M20, M26, M28, M29.
- **Proposed reuse:** Model selection and chat configuration patterns.
- **Runtime boundary:** No whole application; avoid copying branded surfaces.
- **Licence evidence:** Review exact branding/licence restrictions.
- **Decision:** REFERENCE (candidate); source status PRIOR. Exact reusable paths and pinned commit not approved.

### REPO-034 — [LibreChat](https://github.com/danny-avila/LibreChat)
- **Scope fit:** Product application; modules M20, M28, M29.
- **Proposed reuse:** Provider switching and conversation context controls.
- **Runtime boundary:** No server dependency.
- **Licence evidence:** Unverified.
- **Decision:** REFERENCE (candidate); source status PRIOR. Exact reusable paths and pinned commit not approved.

### REPO-035 — [LobeHub](https://github.com/lobehub/lobehub)
- **Scope fit:** Product application; modules M20, M28, M29.
- **Proposed reuse:** Assistant settings and multi-provider workspace patterns.
- **Runtime boundary:** No whole application.
- **Licence evidence:** Unverified.
- **Decision:** REFERENCE (candidate); source status PRIOR. Exact reusable paths and pinned commit not approved.

### REPO-036 — [GPT Researcher](https://github.com/assafelovic/gpt-researcher)
- **Scope fit:** Product reference implementation; modules M07, M08, M10, M20.
- **Proposed reuse:** Research planner, source-linked reporting.
- **Runtime boundary:** Python research service optional only.
- **Licence evidence:** Unverified.
- **Decision:** REFERENCE (candidate); source status PRIOR. Exact reusable paths and pinned commit not approved.

### REPO-037 — [Changedetection.io](https://github.com/dgtlmoon/changedetection.io)
- **Scope fit:** Product application; modules M09, M19, M21.
- **Proposed reuse:** Diff history, change suppression, watch state.
- **Runtime boundary:** Python/browser runtime not mandatory; native static diff.
- **Licence evidence:** Unverified.
- **Decision:** REFERENCE (candidate); source status PRIOR. Exact reusable paths and pinned commit not approved.

### REPO-038 — [SearXNG](https://github.com/searxng/searxng)
- **Scope fit:** Product application; modules M07, M08, M20.
- **Proposed reuse:** Search provider aggregation concept.
- **Runtime boundary:** No own server; external endpoint rights/limits.
- **Licence evidence:** Unverified.
- **Decision:** REFERENCE (candidate); source status PRIOR. Exact reusable paths and pinned commit not approved.

### REPO-039 — [LightRAG](https://github.com/HKUDS/LightRAG)
- **Scope fit:** Product reference implementation; modules M10, M11, M30.
- **Proposed reuse:** Graph-assisted retrieval concept.
- **Runtime boundary:** External Python/service not required.
- **Licence evidence:** Unverified.
- **Decision:** REFERENCE (candidate); source status PRIOR. Exact reusable paths and pinned commit not approved.

### REPO-040 — [GraphRAG](https://github.com/microsoft/graphrag)
- **Scope fit:** Product reference implementation; modules M10, M11, M30.
- **Proposed reuse:** Evidence graph and community-level retrieval.
- **Runtime boundary:** Batch Python; no full deployment.
- **Licence evidence:** Unverified.
- **Decision:** REFERENCE (candidate); source status PRIOR. Exact reusable paths and pinned commit not approved.

### REPO-041 — [Graphiti](https://github.com/getzep/graphiti)
- **Scope fit:** Product reference implementation; modules M10, M11, M20.
- **Proposed reuse:** Temporal assertions, validity intervals, entity reconciliation.
- **Runtime boundary:** Graph backend not required; implement in D1 if approved.
- **Licence evidence:** Unverified.
- **Decision:** REFERENCE (candidate); source status PRIOR. Exact reusable paths and pinned commit not approved.

### REPO-042 — [Mem0](https://github.com/mem0ai/mem0)
- **Scope fit:** Product reference implementation; modules M10, M20, M29.
- **Proposed reuse:** Memory scoping/expiry and retrieval selection.
- **Runtime boundary:** No separate memory DB required.
- **Licence evidence:** Unverified.
- **Decision:** REFERENCE (candidate); source status PRIOR. Exact reusable paths and pinned commit not approved.

### REPO-043 — [Letta](https://github.com/letta-ai/letta)
- **Scope fit:** Product reference implementation; modules M20, M29, M32.
- **Proposed reuse:** Stateful agent memory management.
- **Runtime boundary:** No second orchestration server.
- **Licence evidence:** Unverified.
- **Decision:** REFERENCE (candidate); source status PRIOR. Exact reusable paths and pinned commit not approved.

### REPO-044 — [Evidently](https://github.com/evidentlyai/evidently)
- **Scope fit:** Product application; modules M23, M31, M33.
- **Proposed reuse:** Quality/drift report patterns.
- **Runtime boundary:** Python offline/CI optional.
- **Licence evidence:** Unverified.
- **Decision:** REFERENCE (candidate); source status PRIOR. Exact reusable paths and pinned commit not approved.

### REPO-045 — [MLflow](https://github.com/mlflow/mlflow)
- **Scope fit:** Product application; modules M26, M28, M31, M36.
- **Proposed reuse:** Run metadata, experiment registry and versioning.
- **Runtime boundary:** No full tracking server.
- **Licence evidence:** Unverified.
- **Decision:** REFERENCE (candidate); source status PRIOR. Exact reusable paths and pinned commit not approved.

### REPO-046 — [LLM Comparator](https://github.com/PAIR-code/llm-comparator)
- **Scope fit:** Product application; modules M28, M31.
- **Proposed reuse:** Pairwise output inspection and reviewer disagreements.
- **Runtime boundary:** Small UI concepts, not a complete eval backend.
- **Licence evidence:** Unverified.
- **Decision:** REFERENCE (candidate); source status PRIOR. Exact reusable paths and pinned commit not approved.

### REPO-047 — [Excalidraw](https://github.com/excalidraw/excalidraw)
- **Scope fit:** Product application/component; modules M06, M13, M14, M17.
- **Proposed reuse:** Discovery canvas interaction, export pattern.
- **Runtime boundary:** React component optional; React Flow preferred for structured graph.
- **Licence evidence:** Unverified.
- **Decision:** REFERENCE (candidate); source status PRIOR. Exact reusable paths and pinned commit not approved.
