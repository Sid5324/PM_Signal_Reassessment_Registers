# Consolidated repository selection matrix
**Date:** 19 December 2026 · **Coverage:** R1–R4, M01–M36 · **Status:** research addendum, not dependency approval.

## Read this first
There are 116 distinct GitHub leads: 47 applications, product backends or product reference implementations; 69 runtime components, integrations, standards or developer tools. 28 repository rows had public repository/documentation evidence retrieved in this pass; 2 attempted leads were blocked, and the remainder are recovered prior candidates not freshly verified. "VERIFIED" means a public documentation or licence page was retrieved; it does **not** mean the code builds, the licence is cleared, or the runtime works. Stars are not customer validation. Links for prior-only leads are candidate identifiers and can be stale.

Prioritize products, not the tools list: inspect the P0 candidate set only when its batch needs it; avoid another wholesale audit while R1 acceptance is incomplete. P0 is a triage recommendation, not permission to install. See the companion CSV for filterable records.

**Disposition definitions:** ADOPT = candidate direct dependency; EXTRACT = inspect narrow components and license; ADAPT = reproduce or port a narrowly bounded algorithm/contract subject to rights; INTEGRATE = authorised API/export or CI interface; REFERENCE = independent implementation inspiration only. All dispositions provisional. Never copy proprietary assets or create visually indistinguishable copies; judge user workflow and design our own UI. No full application merger. Native means existing PM Signal domain owns behavior.

## Product applications and domain references — main shortlist
| ID | Project | Kind | Modules | Earliest module release* | Decision | Priority | Potential reuse | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| REPO-001 | [Opportunity Radar](https://github.com/Code-with-Beto/opportunity-radar) | Product application | 05,08,12,13 | R1 | EXTRACT | P0 | Aggregate ranking, filters, coverage and privacy boundary; inspect dashboard and contract | VERIFIED |
| REPO-002 | [Rereflect](https://github.com/haqaliz/rereflect) | Product application | 02,04,05,12,19,22 | R1 | EXTRACT | P0 | Ingestion configuration, triage, taxonomy, human workflow, optional keyword baseline | VERIFIED |
| REPO-003 | [Discovery Lens](https://github.com/Lookus22/discovery-lens) | Product application | 05,06,10,12,13 | R1 | ADAPT | P0 | Pipeline and prompts for evidence-linked JTBD, problem clustering and OST | VERIFIED |
| REPO-004 | [Compass](https://github.com/rbcodelabs/compass) | Product application | 13,14,15,18 | R1 | REFERENCE | P2 | Candidate opportunity/solution/experiment navigation; investigate only if accessible | BLOCKED |
| REPO-005 | [ReviewScope](https://github.com/AriBhuiya/ReviewScope) | Product application | 02,04,05,12,23 | R1 | REFERENCE | P2 | Job stages, review trend views and cached versus fresh data distinction | VERIFIED |
| REPO-006 | [LogChimp](https://github.com/logchimp/logchimp) | Product application | 04,05,18,22 | R1 | REFERENCE | P2 | Feedback boards, status and roadmap lifecycle | VERIFIED |
| REPO-007 | [Fider](https://github.com/getfider/fider) | Product application | 04,13,18,22 | R1 | INTEGRATE | P2 | Feedback request and vote import; link status to outcomes | VERIFIED |
| REPO-008 | [Formbricks](https://github.com/formbricks/formbricks) | Product application | 02,06,15,23 | R1 | INTEGRATE | P2 | Survey responses, targeting and research metadata | VERIFIED |
| REPO-009 | [Formbricks Hub](https://github.com/formbricks/hub) | Product backend | 02,03,05,10,12 | R1 | ADAPT | P0 | Typed feedback records, tenant scope and incremental enrichment | VERIFIED |
| REPO-010 | [Quackback](https://github.com/QuackbackIO/quackback) | Product application | 04,05,09,18,22 | R1 | REFERENCE | P2 | Support-to-feedback, status/changelog, knowledge and closure patterns | VERIFIED |
| REPO-011 | [OpenLoop](https://github.com/we-are-singular/OpenLoop) | Product application | 04,18,19,22 | R1 | REFERENCE | P2 | Feedback widget and public roadmap/status conventions; optional customer closure | VERIFIED |
| REPO-012 | [QualCoder](https://github.com/ccbogel/QualCoder) | Product application | 05,06,10,12 | R1 | REFERENCE | P0 | Manual coded excerpts, coding categories and research annotation | VERIFIED |
| REPO-013 | [Taguette](https://github.com/Taguette/taguette) | Product application | 05,10,12 | R1 | REFERENCE | P2 | Qualitative coding and evidence annotation lead; verify canonical source first | BLOCKED |
| REPO-014 | [CompetitorScope](https://github.com/maomaozhe/CompetitorScope) | Product application | 07,08,09,10,20 | R1 | REFERENCE | P1 | Candidate review, source extraction, evidence gates, structured report | VERIFIED |
| REPO-015 | [CompetitorSmart](https://github.com/t0moon/competitorsmart) | Product reference implementation | 07,08,09,17,20 | R1 | REFERENCE | P2 | Market comparison outline and source linked research stages | VERIFIED |
| REPO-016 | [Warp competitive intelligence agent](https://github.com/warpdotdev/competitive-intelligence-agent-oss) | Product reference implementation | 07,08,17,20,21 | R1 | ADAPT | P1 | PM-specific skill workflow ideas, weekly brief, pricing research | VERIFIED |
| REPO-017 | [Market Research Agent](https://github.com/sankasuresh/marketresearch) | Product reference implementation | 07,08,17,20 | R1 | REFERENCE | P2 | Research depth, competitor selection, separate export approvals | VERIFIED |
| REPO-018 | [Competitor Research](https://github.com/Str1nX03/Competitor-Research) | Product reference implementation | 07,08,17,20 | R1 | REFERENCE | P2 | Research/reporter separation, streaming progress and report structure | VERIFIED |
| REPO-019 | [Competitive Intelligence Monitor](https://github.com/Laksh-star/competitive-intelligence) | Product reference implementation | 08,09,19,20 | R1 | REFERENCE | P2 | Saved fixture mode, typed event extraction, MCP queries and digests | VERIFIED |
| REPO-020 | [Plane](https://github.com/makeplane/plane) | Product application | 14,17,18,22 | R1 | INTEGRATE | P2 | Remote issue linkage and work status; no duplicated tracker | VERIFIED |
| REPO-021 | [GrowthBook](https://github.com/growthbook/growthbook) | Product application | 15,18,23,36 | R1 | INTEGRATE | P1 | Experiment definition, metric and variant result linkage | VERIFIED |
| REPO-022 | [PostHog](https://github.com/PostHog/posthog) | Product application | 06,15,18,23,33,36 | R1 | INTEGRATE | P1 | Funnel/cohort metrics and outcome links; authorised aggregated imports | VERIFIED |
| REPO-023 | [PostHog FOSS](https://github.com/PostHog/posthog-foss) | Product application | 15,18,23,33 | R1 | REFERENCE | P2 | Non-proprietary analytics implementation reference | VERIFIED |
| REPO-024 | [OpenPanel](https://github.com/Openpanel-dev/openpanel) | Product application | 06,15,23 | R1 | REFERENCE | P2 | Funnel, cohort, event and privacy controls UX | VERIFIED |
| REPO-025 | [Agenta](https://github.com/Agenta-AI/agenta) | Product application | 28,29,30,31,32 | R1 | REFERENCE | P1 | Playground variants, datasets, test history, workflow workbench | VERIFIED |
| REPO-026 | [Langfuse](https://github.com/langfuse/langfuse) | Product application | 29,31,33,34,36 | R2 | INTEGRATE | P1 | Prompt/trace/dataset interchange; trace-to-eval workflow | VERIFIED |
| REPO-027 | [Arize Phoenix](https://github.com/Arize-ai/phoenix) | Product application | 30,31,33,34,36 | R2 | REFERENCE | P2 | Span inspector, annotation, failed run to dataset | VERIFIED |
| REPO-028 | [Opik](https://github.com/comet-ml/opik) | Product application | 28,29,31,33,34,36 | R1 | INTEGRATE | P1 | Trace, experiment result and scoring import | VERIFIED |
| REPO-029 | [Dify](https://github.com/langgenius/dify) | Product application | 20,28,30,32 | R1 | REFERENCE | P1 | Workflow stages, run inspect, model/tool config patterns | VERIFIED |
| REPO-030 | [Flowise](https://github.com/FlowiseAI/Flowise) | Product application | 28,30,32 | R1 | REFERENCE | P2 | Visual nodes and workflow inspection, not full deployment | PRIOR |
| REPO-031 | [Langflow](https://github.com/langflow-ai/langflow) | Product application | 28,30,32 | R1 | REFERENCE | P2 | RAG canvas and component input/output pattern | PRIOR |
| REPO-032 | [AnythingLLM](https://github.com/Mintplex-Labs/anything-llm) | Product application | 10,20,30 | R1 | REFERENCE | P2 | Workspace knowledge and retrieval interaction | PRIOR |
| REPO-033 | [Open WebUI](https://github.com/open-webui/open-webui) | Product application | 20,26,28,29 | R1 | REFERENCE | P2 | Model selection and chat configuration patterns | PRIOR |
| REPO-034 | [LibreChat](https://github.com/danny-avila/LibreChat) | Product application | 20,28,29 | R1 | REFERENCE | P2 | Provider switching and conversation context controls | PRIOR |
| REPO-035 | [LobeHub](https://github.com/lobehub/lobehub) | Product application | 20,28,29 | R1 | REFERENCE | P2 | Assistant settings and multi-provider workspace patterns | PRIOR |
| REPO-036 | [GPT Researcher](https://github.com/assafelovic/gpt-researcher) | Product reference implementation | 07,08,10,20 | R1 | REFERENCE | P2 | Research planner, source-linked reporting | PRIOR |
| REPO-037 | [Changedetection.io](https://github.com/dgtlmoon/changedetection.io) | Product application | 09,19,21 | R2 | REFERENCE | P1 | Diff history, change suppression, watch state | PRIOR |
| REPO-038 | [SearXNG](https://github.com/searxng/searxng) | Product application | 07,08,20 | R1 | REFERENCE | P2 | Search provider aggregation concept | PRIOR |
| REPO-039 | [LightRAG](https://github.com/HKUDS/LightRAG) | Product reference implementation | 10,11,30 | R1 | REFERENCE | P2 | Graph-assisted retrieval concept | PRIOR |
| REPO-040 | [GraphRAG](https://github.com/microsoft/graphrag) | Product reference implementation | 10,11,30 | R1 | REFERENCE | P2 | Evidence graph and community-level retrieval | PRIOR |
| REPO-041 | [Graphiti](https://github.com/getzep/graphiti) | Product reference implementation | 10,11,20 | R1 | REFERENCE | P2 | Temporal assertions, validity intervals, entity reconciliation | PRIOR |
| REPO-042 | [Mem0](https://github.com/mem0ai/mem0) | Product reference implementation | 10,20,29 | R1 | REFERENCE | P2 | Memory scoping/expiry and retrieval selection | PRIOR |
| REPO-043 | [Letta](https://github.com/letta-ai/letta) | Product reference implementation | 20,29,32 | R1 | REFERENCE | P2 | Stateful agent memory management | PRIOR |
| REPO-044 | [Evidently](https://github.com/evidentlyai/evidently) | Product application | 23,31,33 | R1 | REFERENCE | P2 | Quality/drift report patterns | PRIOR |
| REPO-045 | [MLflow](https://github.com/mlflow/mlflow) | Product application | 26,28,31,36 | R1 | REFERENCE | P2 | Run metadata, experiment registry and versioning | PRIOR |
| REPO-046 | [LLM Comparator](https://github.com/PAIR-code/llm-comparator) | Product application | 28,31 | R1 | REFERENCE | P2 | Pairwise output inspection and reviewer disagreements | PRIOR |
| REPO-047 | [Excalidraw](https://github.com/excalidraw/excalidraw) | Product application/component | 06,13,14,17 | R1 | REFERENCE | P2 | Discovery canvas interaction, export pattern | PRIOR |

*Earliest module activation is not a commitment to integrate in that release. Use RELEASE_WISE_REPOSITORY_MAPPING.csv for actual proposed timing.

## Runtime libraries, connectors, evaluation and implementation tools — secondary
| ID | Project | Kind | Modules | Decision | Priority | Potential reuse | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| REPO-048 | [Promptfoo](https://github.com/promptfoo/promptfoo) | Evaluation tool | 28,29,31,35,36 | INTEGRATE | P1 | Versioned eval config and result interchange, security regression tests | VERIFIED |
| REPO-049 | [DeepEval](https://github.com/confident-ai/deepeval) | Evaluation tool | 30,31,35 | REFERENCE | P2 | Rubric and task-specific evaluation methods | PRIOR |
| REPO-050 | [Ragas](https://github.com/explodinggradients/ragas) | Evaluation tool | 30,31 | REFERENCE | P2 | Retrieval and groundedness metrics | PRIOR |
| REPO-051 | [Inspect AI](https://github.com/UKGovernmentBEIS/inspect_ai) | Evaluation tool | 31,32,35 | REFERENCE | P2 | Agent task evaluation and reproducible records | PRIOR |
| REPO-052 | [app-reviews](https://github.com/0xfirattamur/app-reviews) | Connector library | 02,08 | REFERENCE | P2 | Pagination, partial failures, own-app/public distinction | PRIOR |
| REPO-053 | [google-play-scraper](https://github.com/facundoolano/google-play-scraper) | Connector library | 02,08 | ADAPT | P2 | Package resolution and review adapter candidates | PRIOR |
| REPO-054 | [app-store-scraper](https://github.com/facundoolano/app-store-scraper) | Connector library | 02,08 | ADAPT | P2 | Storefront/review metadata adapter | PRIOR |
| REPO-055 | [RSSHub](https://github.com/DIYgod/RSSHub) | Connector service | 02,09,19 | REFERENCE | P2 | Source route and feed mapping ideas | PRIOR |
| REPO-056 | [Readability](https://github.com/mozilla/readability) | Library | 02,09,10 | ADOPT | P2 | Article text extraction | PRIOR |
| REPO-057 | [Cheerio](https://github.com/cheeriojs/cheerio) | Library | 02,09,10 | ADOPT | P2 | HTML parsing for permitted static pages | PRIOR |
| REPO-058 | [Crawl4AI](https://github.com/unclecode/crawl4ai) | Connector service | 02,08,10 | REFERENCE | P2 | Structured extraction and crawl policy references | PRIOR |
| REPO-059 | [Firecrawl](https://github.com/mendableai/firecrawl) | Connector service | 02,08,10 | INTEGRATE | P2 | Optional authorised extracted text API | PRIOR |
| REPO-060 | [Scrapling](https://github.com/D4Vinci/Scrapling) | Connector library | 02,09 | REFERENCE | P2 | Adaptive selector concepts for allowed pages | PRIOR |
| REPO-061 | [PDF.js](https://github.com/mozilla/pdf.js) | Library | 02,10 | ADOPT | P2 | Browser document text parsing and viewing | PRIOR |
| REPO-062 | [Mammoth](https://github.com/mwilliamson/mammoth.js) | Library | 02,10 | ADOPT | P2 | DOCX text extraction | PRIOR |
| REPO-063 | [Papa Parse](https://github.com/mholt/PapaParse) | Library | 02,03 | ADOPT | P0 | CSV column parse and preview | PRIOR |
| REPO-064 | [ExcelJS](https://github.com/exceljs/exceljs) | Library | 02 | ADOPT | P2 | Spreadsheet import with mapping | PRIOR |
| REPO-065 | [Tesseract.js](https://github.com/naptha/tesseract.js) | Library | 02,10 | REFERENCE | P2 | OCR optional later | PRIOR |
| REPO-066 | [Docling](https://github.com/docling-project/docling) | Library | 02,10 | REFERENCE | P2 | Document layout extraction patterns | PRIOR |
| REPO-067 | [MarkItDown](https://github.com/microsoft/markitdown) | Library | 02,10 | REFERENCE | P2 | Document conversion patterns | PRIOR |
| REPO-068 | [Unstructured](https://github.com/Unstructured-IO/unstructured) | Library | 02,10,30 | REFERENCE | P2 | Document partitioning patterns | PRIOR |
| REPO-069 | [Whisper.cpp](https://github.com/ggml-org/whisper.cpp) | Library | 02,06,10 | REFERENCE | P2 | Optional local transcription | PRIOR |
| REPO-070 | [BERTopic](https://github.com/MaartenGr/BERTopic) | Library | 05,12 | REFERENCE | P2 | Topic model benchmark and cluster quality | PRIOR |
| REPO-071 | [Sentence Transformers](https://github.com/huggingface/sentence-transformers) | Library | 12,30 | REFERENCE | P2 | Embedding baseline comparison | PRIOR |
| REPO-072 | [Transformers.js](https://github.com/huggingface/transformers.js) | Library | 12,30 | ADOPT | P2 | Optional browser inference | PRIOR |
| REPO-073 | [Vercel AI SDK](https://github.com/vercel/ai) | Library | 20,26,28,29,32 | ADOPT | P0 | Typed provider calls, structured responses, streaming | PRIOR |
| REPO-074 | [LiteLLM](https://github.com/BerriAI/litellm) | Library | 26,28,34 | REFERENCE | P2 | Routing and cost normalisation patterns | PRIOR |
| REPO-075 | [Instructor](https://github.com/jxnl/instructor) | Library | 28,29,31 | REFERENCE | P2 | Structured extraction validation pattern | PRIOR |
| REPO-076 | [Zod](https://github.com/colinhacks/zod) | Library | 02,24,27,28,31,32 | ADOPT | P0 | Schema and tool argument validation | PRIOR |
| REPO-077 | [Guardrails AI](https://github.com/guardrails-ai/guardrails) | Library | 28,31,35 | REFERENCE | P2 | Output guard patterns | PRIOR |
| REPO-078 | [NeMo Guardrails](https://github.com/NVIDIA/NeMo-Guardrails) | Library | 32,35 | REFERENCE | P2 | Policy and conversation safety patterns | PRIOR |
| REPO-079 | [Cloudflare Agents SDK](https://github.com/cloudflare/agents) | Library | 20,21,32,33 | ADOPT | P1 | Bounded state and resumable interactive agent calls | PRIOR |
| REPO-080 | [Mastra](https://github.com/mastra-ai/mastra) | Library | 20,21,32 | REFERENCE | P2 | Typed orchestration alternative | PRIOR |
| REPO-081 | [LangGraph](https://github.com/langchain-ai/langgraph) | Library | 20,21,32 | REFERENCE | P2 | State transitions and checkpoints | PRIOR |
| REPO-082 | [Pydantic AI](https://github.com/pydantic/pydantic-ai) | Library | 20,32 | REFERENCE | P2 | Typed agent and tool contracts | PRIOR |
| REPO-083 | [DSPy](https://github.com/stanfordnlp/dspy) | Library | 29,31 | REFERENCE | P2 | Prompt/program optimisation experiment design | PRIOR |
| REPO-084 | [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk) | Library | 20,21,32 | ADOPT | P2 | Approved tool/resource interoperability | PRIOR |
| REPO-085 | [React Flow](https://github.com/xyflow/xyflow) | Library | 06,11,13,32 | ADOPT | P1 | Typed graph rendering and editable OST/workflow canvas | PRIOR |
| REPO-086 | [Mermaid](https://github.com/mermaid-js/mermaid) | Library | 11,17,27 | ADOPT | P2 | Diagram export/render | PRIOR |
| REPO-087 | [Tiptap](https://github.com/ueberdosis/tiptap) | Library | 10,17,27 | ADOPT | P2 | Rich-text editing with source-link nodes | PRIOR |
| REPO-088 | [SurveyJS](https://github.com/surveyjs/survey-library) | Library | 06,15 | ADOPT | P2 | Survey schema/rendering; export responses | PRIOR |
| REPO-089 | [OpenFeature](https://github.com/open-feature/spec) | Standard | 15,18,36 | INTEGRATE | P2 | Feature flag interoperability contract | PRIOR |
| REPO-090 | [shadcn/ui](https://github.com/shadcn-ui/ui) | UI library | 04,17,24,28 | ADOPT | P2 | Accessible UI primitives, adapted original design | PRIOR |
| REPO-091 | [Radix UI](https://github.com/radix-ui/primitives) | UI library | 04,17,24,28 | ADOPT | P2 | Keyboard focus and overlays | PRIOR |
| REPO-092 | [TanStack Table](https://github.com/TanStack/table) | UI library | 04,08,09,31 | ADOPT | P0 | Filterable evidence and result tables | PRIOR |
| REPO-093 | [TanStack Query](https://github.com/TanStack/query) | UI library | 01,02,24 | ADOPT | P2 | Query caching and invalidation | PRIOR |
| REPO-094 | [ECharts](https://github.com/apache/echarts) | UI library | 08,12,23,34 | ADOPT | P2 | Analytical charts with accessible table fallback | PRIOR |
| REPO-095 | [Recharts](https://github.com/recharts/recharts) | UI library | 08,12,23,34 | REFERENCE | P2 | Alternative charting | PRIOR |
| REPO-096 | [Lucide](https://github.com/lucide-icons/lucide) | UI library | 04,24 | ADOPT | P2 | Consistent iconography | PRIOR |
| REPO-097 | [Hono](https://github.com/honojs/hono) | Library | 24 | ADOPT | P1 | Worker API routing/middleware | PRIOR |
| REPO-098 | [Better Auth](https://github.com/better-auth/better-auth) | Library | 22,24 | ADOPT | P1 | Auth/session candidate | PRIOR |
| REPO-099 | [Drizzle ORM](https://github.com/drizzle-team/drizzle-orm) | Library | 24 | ADOPT | P1 | D1 schema and migrations | PRIOR |
| REPO-100 | [OpenSpec](https://github.com/Fission-AI/OpenSpec) | Development tool | 17,27,18 | INTEGRATE | P1 | Export spec/change conventions; optional coding agent integration | PRIOR |
| REPO-101 | [Spec Kit](https://github.com/github/spec-kit) | Development tool | 17,27,18 | REFERENCE | P2 | Alternate agent-ready specification convention | PRIOR |
| REPO-102 | [BMAD](https://github.com/bmad-code-org/BMAD-METHOD) | Development tool | 17,27 | REFERENCE | P2 | Role/workflow design ideas | PRIOR |
| REPO-103 | [Superpowers](https://github.com/obra/superpowers) | Development tool | 24 | REFERENCE | P2 | TDD/debug workflow for Codex | PRIOR |
| REPO-104 | [Anthropic Skills](https://github.com/anthropics/skills) | Development tool | 20,21 | REFERENCE | P2 | Versioned skill packaging ideas | PRIOR |
| REPO-105 | [AGENTS.md](https://github.com/agentsmd/agents.md) | Development tool | 17,18 | REFERENCE | P2 | Developer handoff and instruction convention | PRIOR |
| REPO-106 | [Playwright](https://github.com/microsoft/playwright) | Development tool | 24,35 | ADOPT | P2 | Browser tests and manual QA support | PRIOR |
| REPO-107 | [Vitest](https://github.com/vitest-dev/vitest) | Development tool | 24,35 | ADOPT | P2 | Targeted unit/integration tests | PRIOR |
| REPO-108 | [OpenAI Skills](https://github.com/openai/skills) | Development tool | 24 | REFERENCE | P2 | Selective Codex procedures | PRIOR |
| REPO-109 | [Repomix](https://github.com/yamadashy/repomix) | Development tool | 24 | REFERENCE | P2 | Targeted source context exports | PRIOR |
| REPO-110 | [Context7](https://github.com/upstash/context7) | Development tool | 24 | REFERENCE | P2 | Library documentation lookup | PRIOR |
| REPO-111 | [Everything Claude Code](https://github.com/affaan-m/everything-claude-code) | Development tool | 24 | REFERENCE | P2 | Context discipline/checkpoint patterns | PRIOR |
| REPO-112 | [Vercel agent skills](https://github.com/vercel-labs/agent-skills) | Development tool | 24 | REFERENCE | P2 | Frontend code review practices | PRIOR |
| REPO-113 | [Cloudflare skills](https://github.com/cloudflare/skills) | Development tool | 24 | REFERENCE | P2 | Cloudflare deployment practices | PRIOR |
| REPO-114 | [RTK](https://github.com/rtk-ai/rtk) | Development tool | 24 | REFERENCE | P2 | Terminal output compression | PRIOR |
| REPO-115 | [Serena](https://github.com/oraios/serena) | Development tool | 24 | REFERENCE | P2 | Symbol navigation | PRIOR |
| REPO-116 | [Knip](https://github.com/webpro-nl/knip) | Development tool | 24 | REFERENCE | P2 | Dead code/dependency checks | PRIOR |

## Explicit rejection of unsuitable directions
Previous rejected exploration (not PM Signal dependencies): Uptime Kuma, Beszel, Umami as standalone monitoring dashboards; Crucix, God's Eye View and ShadowBroker as full OSINT platforms; OSV-Scanner, OpenSanctions and scientific data lakes as alternative niche products; Repomix/RepoDNA as a standalone repo intelligence product; Paperclip as entire agent-company platform; SkillSpector as a standalone skills-security product. Relevant patterns may be considered only if tied to an approved requirement. None justifies expanding PM Signal into a different product. Earlier app-review and competitor research remains the first wedge.
