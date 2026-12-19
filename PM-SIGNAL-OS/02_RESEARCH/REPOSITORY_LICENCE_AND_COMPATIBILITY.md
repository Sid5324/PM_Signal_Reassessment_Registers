# Repository license and compatibility — evidence versus approval
This is a technical screening checklist, not legal advice. Verify the exact pinned license, dependency tree, third-party assets/data terms and commercial use before copying. "Unverified" means no copying approved. "Verified" refers to documents, not full legal review. Do not use GPL/AGPL, ELv2, source-available or enterprise directories as if they were MIT. A repository being publicly readable does not mean it has a reusable licence.

## High-impact license findings
- Opportunity Radar: MIT source according to repository, but public aggregate snapshot is CC BY-SA 4.0; source reviews' underlying rights remain unsettled, no raw evidence present. Do not import private or implied underlying text. [README](https://github.com/Code-with-Beto/opportunity-radar)
- Formbricks Hub: Apache-2.0 datastore per repository; Formbricks suite has AGPL documentation and different scope. Do not merge stacks. [Hub](https://github.com/formbricks/hub) / [suite org](https://github.com/formbricks)
- Fider, Quackback: AGPL metadata; evaluate network copyleft and modified-service obligations before code reuse. Reference/API only pending review.
- Phoenix: package-level ELv2 observed, which includes hosted-service and notice restrictions. Do not treat its branding as proof of unconditionally permissive reuse. [license](https://github.com/Arize-ai/phoenix/blob/main/packages/phoenix-evals/LICENSE)
- Dify: Apache-based modified terms, additional conditions reported for multi-tenant and branding. Reference its capability, independently build our own distinct design. [upstream license](https://github.com/langgenius/dify/blob/main/LICENSE)
- Langfuse: MIT core, enterprise code separately licensed. [enterprise license](https://github.com/langfuse/langfuse/blob/main/ee/LICENSE)
- GrowthBook: MIT general code and separately licensed enterprise directories. [license](https://github.com/growthbook/growthbook/blob/main/LICENSE)
- PostHog FOSS: MIT-labelled read-only mirror separated from proprietary main repo code. [mirror](https://github.com/PostHog/posthog-foss)
- Promptfoo: MIT license text retrieved. This does not make Node CLI Worker-compatible. [license](https://github.com/promptfoo/promptfoo/blob/main/LICENSE)

## Complete candidate screening
| ID | Repository | License snapshot | Runtime compatibility / boundary | Approval |
| --- | --- | --- | --- | --- |
| REPO-001 | [Opportunity Radar](https://github.com/Code-with-Beto/opportunity-radar) | MIT code; tracked aggregate CC BY-SA 4.0, underlying rights unresolved | React/TS dashboard portable candidate; private SQLite/Python pipeline not mandatory | Not approved |
| REPO-002 | [Rereflect](https://github.com/haqaliz/rereflect) | MIT stated in README | Docker/FastAPI backend not acceptable; port selected logic only | Not approved |
| REPO-003 | [Discovery Lens](https://github.com/Lookus22/discovery-lens) | MIT reported previously; license file visible, contents not rechecked | Streamlit/Python reference; no mandatory Python host | Not approved |
| REPO-004 | [Compass](https://github.com/rbcodelabs/compass) | Unknown; no copying | Unknown; retrieval failed | Not approved |
| REPO-005 | [ReviewScope](https://github.com/AriBhuiya/ReviewScope) | Licence file requires review | Go/FastAPI/Python/Mongo/Docker unsuitable as full stack | Not approved |
| REPO-006 | [LogChimp](https://github.com/logchimp/logchimp) | Recheck exact license | Full self-hosted service; avoid second backend | Not approved |
| REPO-007 | [Fider](https://github.com/getfider/fider) | AGPL-3.0 repository label | Only authorised API/export; no deployment | Not approved |
| REPO-008 | [Formbricks](https://github.com/formbricks/formbricks) | AGPLv3 stated via org README; verify editions/files | Authorised export or SDK; no full stack | Not approved |
| REPO-009 | [Formbricks Hub](https://github.com/formbricks/hub) | Apache-2.0 stated in repository | Go + PostgreSQL reference only; port domain concepts | Not approved |
| REPO-010 | [Quackback](https://github.com/QuackbackIO/quackback) | AGPL-3.0 repository label | Self-host service not mandatory; integrate only if authorised | Not approved |
| REPO-011 | [OpenLoop](https://github.com/we-are-singular/OpenLoop) | Unknown | Node/PostgreSQL; repo setup URL mismatch needs clarification | Not approved |
| REPO-012 | [QualCoder](https://github.com/ccbogel/QualCoder) | LGPL-3.0 repo label | Desktop qualitative tool; no hosted dependency | Not approved |
| REPO-013 | [Taguette](https://github.com/Taguette/taguette) | Unknown | Unknown; retrieval failed | Not approved |
| REPO-014 | [CompetitorScope](https://github.com/maomaozhe/CompetitorScope) | No licence verified | Python/web prototype; no clone until rights and code verified | Not approved |
| REPO-015 | [CompetitorSmart](https://github.com/t0moon/competitorsmart) | Unknown | Python/LangGraph and external inference; not mandatory | Not approved |
| REPO-016 | [Warp competitive intelligence agent](https://github.com/warpdotdev/competitive-intelligence-agent-oss) | MIT repository label | Warp-dependent examples; rewrite as native bounded skills | Not approved |
| REPO-017 | [Market Research Agent](https://github.com/sankasuresh/marketresearch) | Unknown | Python/Streamlit/You.com; avoid provider dependence | Not approved |
| REPO-018 | [Competitor Research](https://github.com/Str1nX03/Competitor-Research) | Unknown | Python/LangGraph; do not import speculative revenue estimates as facts | Not approved |
| REPO-019 | [Competitive Intelligence Monitor](https://github.com/Laksh-star/competitive-intelligence) | Unknown | Optional Tavily/LLM/PostgreSQL live mode not mandatory | Not approved |
| REPO-020 | [Plane](https://github.com/makeplane/plane) | Verify edition and licence | Existing authorised API/export; full Django/Redis/PG not required | Not approved |
| REPO-021 | [GrowthBook](https://github.com/growthbook/growthbook) | MIT core; separate enterprise directories | API/export only, no hosted service requirement | Not approved |
| REPO-022 | [PostHog](https://github.com/PostHog/posthog) | Mixed; check edition; FOSS mirror separate | Large multi-service platform; use export/API only | Not approved |
| REPO-023 | [PostHog FOSS](https://github.com/PostHog/posthog-foss) | MIT repository label; check files | Not a new backend; complex deployment | Not approved |
| REPO-024 | [OpenPanel](https://github.com/Openpanel-dev/openpanel) | Licence not rechecked | Do not run another analytics server | Not approved |
| REPO-025 | [Agenta](https://github.com/Agenta-AI/agenta) | Edition/component terms need review | No whole backend; PM-facing surface built independently | Not approved |
| REPO-026 | [Langfuse](https://github.com/langfuse/langfuse) | MIT core; enterprise code commercially licensed | Only authorised data import/API; no mandatory self-host | Not approved |
| REPO-027 | [Arize Phoenix](https://github.com/Arize-ai/phoenix) | ELv2 observed in phoenix-evals package; do not assume unrestricted SaaS | Python server and Docker not required; import compatible trace shape | Not approved |
| REPO-028 | [Opik](https://github.com/comet-ml/opik) | Apache-2.0 repository label | API/export only; test small fixtures | Not approved |
| REPO-029 | [Dify](https://github.com/langgenius/dify) | Modified Apache-based terms; multi-tenant/branding restrictions red flag | No mandatory Dify stack or replicated UI | Not approved |
| REPO-030 | [Flowise](https://github.com/FlowiseAI/Flowise) | Unverified | Node service; evaluate small concepts | Not approved |
| REPO-031 | [Langflow](https://github.com/langflow-ai/langflow) | Unverified | Python server; no mandatory deployment | Not approved |
| REPO-032 | [AnythingLLM](https://github.com/Mintplex-Labs/anything-llm) | Unverified | Full runtime unnecessary | Not approved |
| REPO-033 | [Open WebUI](https://github.com/open-webui/open-webui) | Review exact branding/licence restrictions | No whole application; avoid copying branded surfaces | Not approved |
| REPO-034 | [LibreChat](https://github.com/danny-avila/LibreChat) | Unverified | No server dependency | Not approved |
| REPO-035 | [LobeHub](https://github.com/lobehub/lobehub) | Unverified | No whole application | Not approved |
| REPO-036 | [GPT Researcher](https://github.com/assafelovic/gpt-researcher) | Unverified | Python research service optional only | Not approved |
| REPO-037 | [Changedetection.io](https://github.com/dgtlmoon/changedetection.io) | Unverified | Python/browser runtime not mandatory; native static diff | Not approved |
| REPO-038 | [SearXNG](https://github.com/searxng/searxng) | Unverified | No own server; external endpoint rights/limits | Not approved |
| REPO-039 | [LightRAG](https://github.com/HKUDS/LightRAG) | Unverified | External Python/service not required | Not approved |
| REPO-040 | [GraphRAG](https://github.com/microsoft/graphrag) | Unverified | Batch Python; no full deployment | Not approved |
| REPO-041 | [Graphiti](https://github.com/getzep/graphiti) | Unverified | Graph backend not required; implement in D1 if approved | Not approved |
| REPO-042 | [Mem0](https://github.com/mem0ai/mem0) | Unverified | No separate memory DB required | Not approved |
| REPO-043 | [Letta](https://github.com/letta-ai/letta) | Unverified | No second orchestration server | Not approved |
| REPO-044 | [Evidently](https://github.com/evidentlyai/evidently) | Unverified | Python offline/CI optional | Not approved |
| REPO-045 | [MLflow](https://github.com/mlflow/mlflow) | Unverified | No full tracking server | Not approved |
| REPO-046 | [LLM Comparator](https://github.com/PAIR-code/llm-comparator) | Unverified | Small UI concepts, not a complete eval backend | Not approved |
| REPO-047 | [Excalidraw](https://github.com/excalidraw/excalidraw) | Unverified | React component optional; React Flow preferred for structured graph | Not approved |
| REPO-048 | [Promptfoo](https://github.com/promptfoo/promptfoo) | MIT license file observed | Run in approved local/CI Node context, not Worker by default | Not approved |
| REPO-049 | [DeepEval](https://github.com/confident-ai/deepeval) | Unverified | Python optional CI/reference, do not duplicate runner | Not approved |
| REPO-050 | [Ragas](https://github.com/explodinggradients/ragas) | Unverified | Python optional CI/reference | Not approved |
| REPO-051 | [Inspect AI](https://github.com/UKGovernmentBEIS/inspect_ai) | Verify canonical redirect and license | Python optional CI/reference | Not approved |
| REPO-052 | [app-reviews](https://github.com/0xfirattamur/app-reviews) | MIT reported previously | Python reference only; rights gate | Not approved |
| REPO-053 | [google-play-scraper](https://github.com/facundoolano/google-play-scraper) | Unverified | JS dependency runtime test; unofficial source disabled pending rights | Not approved |
| REPO-054 | [app-store-scraper](https://github.com/facundoolano/app-store-scraper) | Unverified | JS runtime and rights gate; fallback CSV | Not approved |
| REPO-055 | [RSSHub](https://github.com/DIYgod/RSSHub) | Previously reported AGPL; verify | Use native permitted RSS first; no full service | Not approved |
| REPO-056 | [Readability](https://github.com/mozilla/readability) | Unverified | Requires DOM-compatible parser; test Worker/browser | Not approved |
| REPO-057 | [Cheerio](https://github.com/cheeriojs/cheerio) | Unverified | Test Worker compatibility and resource cap | Not approved |
| REPO-058 | [Crawl4AI](https://github.com/unclecode/crawl4ai) | Unverified | Python/browser deployment not required | Not approved |
| REPO-059 | [Firecrawl](https://github.com/mendableai/firecrawl) | Unverified | Pricing/rights gate; no mandatory external spend | Not approved |
| REPO-060 | [Scrapling](https://github.com/D4Vinci/Scrapling) | Unverified | Python; do not bypass access controls; no mandatory host | Not approved |
| REPO-061 | [PDF.js](https://github.com/mozilla/pdf.js) | Unverified | File caps, page limits, hostile document tests | Not approved |
| REPO-062 | [Mammoth](https://github.com/mwilliamson/mammoth.js) | Unverified | Sanitise output, no macros | Not approved |
| REPO-063 | [Papa Parse](https://github.com/mholt/PapaParse) | Unverified | Browser/Worker fixture test; cap size | Not approved |
| REPO-064 | [ExcelJS](https://github.com/exceljs/exceljs) | Unverified | Optional browser parse; cap memory and rows | Not approved |
| REPO-065 | [Tesseract.js](https://github.com/naptha/tesseract.js) | Unverified | Browser-side CPU/memory limits | Not approved |
| REPO-066 | [Docling](https://github.com/docling-project/docling) | Unverified | Python models not required | Not approved |
| REPO-067 | [MarkItDown](https://github.com/microsoft/markitdown) | Unverified | Python; optional local preparation | Not approved |
| REPO-068 | [Unstructured](https://github.com/Unstructured-IO/unstructured) | Unverified | Python dependencies excluded from core deployment | Not approved |
| REPO-069 | [Whisper.cpp](https://github.com/ggml-org/whisper.cpp) | Unverified | No dedicated GPU/long-running server | Not approved |
| REPO-070 | [BERTopic](https://github.com/MaartenGr/BERTopic) | Unverified | Python offline comparison only | Not approved |
| REPO-071 | [Sentence Transformers](https://github.com/huggingface/sentence-transformers) | Unverified | Python offline; model licence separate | Not approved |
| REPO-072 | [Transformers.js](https://github.com/huggingface/transformers.js) | Unverified | Benchmark memory, downloads and model licences; never mandatory | Not approved |
| REPO-073 | [Vercel AI SDK](https://github.com/vercel/ai) | Unverified | Worker compatibility spike and no paid fallback | Not approved |
| REPO-074 | [LiteLLM](https://github.com/BerriAI/litellm) | Unverified | Do not deploy Python proxy | Not approved |
| REPO-075 | [Instructor](https://github.com/jxnl/instructor) | Unverified | Prefer Zod and typed TS | Not approved |
| REPO-076 | [Zod](https://github.com/colinhacks/zod) | Unverified | Use current existing version if compatible | Not approved |
| REPO-077 | [Guardrails AI](https://github.com/guardrails-ai/guardrails) | Unverified | No mandatory Python runtime | Not approved |
| REPO-078 | [NeMo Guardrails](https://github.com/NVIDIA/NeMo-Guardrails) | Unverified | No full service | Not approved |
| REPO-079 | [Cloudflare Agents SDK](https://github.com/cloudflare/agents) | Unverified in this pass | Prototype only after current account/runtime checks | Not approved |
| REPO-080 | [Mastra](https://github.com/mastra-ai/mastra) | Unverified | Avoid overlapping runtime; compare only if CF fails | Not approved |
| REPO-081 | [LangGraph](https://github.com/langchain-ai/langgraph) | Unverified | No Python host; TS alternative requires separate test | Not approved |
| REPO-082 | [Pydantic AI](https://github.com/pydantic/pydantic-ai) | Unverified | Python reference | Not approved |
| REPO-083 | [DSPy](https://github.com/stanfordnlp/dspy) | Unverified | Offline experimentation only | Not approved |
| REPO-084 | [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk) | Unverified | Pin version; permission and SSRF tests | Not approved |
| REPO-085 | [React Flow](https://github.com/xyflow/xyflow) | Unverified | Browser component; keyboard/list alternative | Not approved |
| REPO-086 | [Mermaid](https://github.com/mermaid-js/mermaid) | Unverified | Sanitise labels; avoid executing arbitrary config | Not approved |
| REPO-087 | [Tiptap](https://github.com/ueberdosis/tiptap) | Unverified | Browser, verify extension-specific terms | Not approved |
| REPO-088 | [SurveyJS](https://github.com/surveyjs/survey-library) | Unverified | Optional; verify library vs paid builder terms | Not approved |
| REPO-089 | [OpenFeature](https://github.com/open-feature/spec) | Unverified | No flag manager/server; authorised references | Not approved |
| REPO-090 | [shadcn/ui](https://github.com/shadcn-ui/ui) | Unverified | Use existing component system; avoid redundant library imports | Not approved |
| REPO-091 | [Radix UI](https://github.com/radix-ui/primitives) | Unverified | Verify component-specific accessibility manually | Not approved |
| REPO-092 | [TanStack Table](https://github.com/TanStack/table) | Unverified | Client pagination or server query; no unbounded records | Not approved |
| REPO-093 | [TanStack Query](https://github.com/TanStack/query) | Unverified | Only if existing stack benefits | Not approved |
| REPO-094 | [ECharts](https://github.com/apache/echarts) | Unverified | Choose one chart library after size/accessibility check | Not approved |
| REPO-095 | [Recharts](https://github.com/recharts/recharts) | Unverified | Do not add both chart stacks | Not approved |
| REPO-096 | [Lucide](https://github.com/lucide-icons/lucide) | Unverified | Existing UI conventions first | Not approved |
| REPO-097 | [Hono](https://github.com/honojs/hono) | Unverified in this pass | Conditional on hosted decision | Not approved |
| REPO-098 | [Better Auth](https://github.com/better-auth/better-auth) | Unverified in this pass | D1 compatibility and tenant authorization test, hosted only | Not approved |
| REPO-099 | [Drizzle ORM](https://github.com/drizzle-team/drizzle-orm) | Unverified in this pass | Test transactional and migration behaviour | Not approved |
| REPO-100 | [OpenSpec](https://github.com/Fission-AI/OpenSpec) | MIT reported previously | CLI outside runtime; one spec system | Not approved |
| REPO-101 | [Spec Kit](https://github.com/github/spec-kit) | Unverified | Do not maintain parallel spec authority | Not approved |
| REPO-102 | [BMAD](https://github.com/bmad-code-org/BMAD-METHOD) | Unverified | Not a product dependency | Not approved |
| REPO-103 | [Superpowers](https://github.com/obra/superpowers) | Unverified | Selective dev-only; verify installation | Not approved |
| REPO-104 | [Anthropic Skills](https://github.com/anthropics/skills) | Unverified | No execution of unreviewed skills | Not approved |
| REPO-105 | [AGENTS.md](https://github.com/agentsmd/agents.md) | Unverified | No runtime dependency | Not approved |
| REPO-106 | [Playwright](https://github.com/microsoft/playwright) | Unverified | Local/CI only; account limits | Not approved |
| REPO-107 | [Vitest](https://github.com/vitest-dev/vitest) | Unverified | Local/CI only | Not approved |
| REPO-108 | [OpenAI Skills](https://github.com/openai/skills) | Unverified | Dev-only; do not install wholesale | Not approved |
| REPO-109 | [Repomix](https://github.com/yamadashy/repomix) | Unverified | Dev-only; avoid private data and oversized packs | Not approved |
| REPO-110 | [Context7](https://github.com/upstash/context7) | Unverified | Dev-only; inspect service terms and limits | Not approved |
| REPO-111 | [Everything Claude Code](https://github.com/affaan-m/everything-claude-code) | Unverified | Dev-only; no bulk rules install | Not approved |
| REPO-112 | [Vercel agent skills](https://github.com/vercel-labs/agent-skills) | Unverified | Dev-only; exact skill review | Not approved |
| REPO-113 | [Cloudflare skills](https://github.com/cloudflare/skills) | Unverified | Dev-only; no paid deployment | Not approved |
| REPO-114 | [RTK](https://github.com/rtk-ai/rtk) | Unverified | Dev-only; preserve raw logs | Not approved |
| REPO-115 | [Serena](https://github.com/oraios/serena) | Unverified | Dev-only; no unnecessary context server | Not approved |
| REPO-116 | [Knip](https://github.com/webpro-nl/knip) | Unverified | Dev-only audit | Not approved |

## File-level review required before integration
Record upstream URL and resolved commit; exact source file path and SHA; copyright/license/SPDX; enterprise/third-party exclusion; intended reuse type and destination; dependencies, notices and transitive terms; data rights separately; security/maintenance/code quality; fixture test and Worker or browser compatibility; budget measurement; human approval. Keep license/NOTICE artifacts in the active repository if needed. No actual source clones, builds, SBOMs or compatibility tests executed in this pass.
