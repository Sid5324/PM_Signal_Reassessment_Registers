# Repository reuse shortlist and audit gates
**Status:** proposed specification; no new repository builds, live data tests, interviews or deployment verification performed.

| Domain | Candidates | Preliminary decision |
|---|---|---|
| Feedback | Rereflect; Opportunity Radar; LogChimp; Fider; ReviewScope | Extract UI/logic; do not merge whole apps |
| Discovery | Discovery Lens; Compass | Adapt analytical patterns; Compass retrieval previously blocked |
| Collection | google-play-scraper; app-store-scraper; app-reviews; RSSHub; Cheerio; Readability | Conditional adapters; rights and runtime tests |
| Research | GPT Researcher; Crawl4AI; Firecrawl; SearXNG; Changedetection.io | Reference or authorised external integration; no mandatory server |
| Documents | PDF.js; Mammoth; Papa Parse; ExcelJS; Tesseract.js; Docling; MarkItDown; Unstructured; Whisper.cpp | Browser parsers first; heavy runtimes optional |
| Knowledge | BERTopic; Sentence Transformers; Transformers.js; LightRAG; GraphRAG; Graphiti; Mem0; Letta | Reference; D1 canonical model; optional inference |
| AI eval | Promptfoo; DeepEval; Ragas; Inspect AI; Langfuse; Phoenix; Opik; Agenta; MLflow; Evidently; LLM Comparator | Promptfoo external runner candidate; trace import; no separate mandatory stack |
| Agents | Cloudflare Agents SDK; Mastra; LangGraph; Pydantic AI; DSPy; Dify; Flowise; Langflow; AnythingLLM; Open WebUI; LibreChat; LobeHub | Cloudflare preferred test candidate; alternatives reference |
| Model gateway | Vercel AI SDK; LiteLLM; Instructor; Zod; Guardrails AI; NeMo Guardrails; MCP SDK | Typed TS gateway and validation; conditional tools |
| Design | React Flow; Excalidraw; Mermaid; Tiptap; shadcn/ui; Radix UI; TanStack Table; TanStack Query; ECharts; Recharts; Lucide | Select one per purpose; accessibility review |
| Product integrations | SurveyJS; Formbricks; GrowthBook; Plane; OpenFeature | Integrate rather than recreate |
| Specs | OpenSpec; Spec Kit; BMAD; Superpowers; Anthropic Skills; AGENTS.md | Export conventions and skill patterns |
| Infrastructure | Hono; Better Auth; Drizzle; Vitest; Playwright | Compatibility tests prior to adoption |

Key source links: https://github.com/Code-with-Beto/opportunity-radar ; https://github.com/haqaliz/rereflect ; https://github.com/Lookus22/discovery-lens ; https://github.com/promptfoo/promptfoo ; https://github.com/cloudflare/agents ; https://github.com/Fission-AI/OpenSpec . Other candidate names are discovery leads, not verified identifiers.

Opportunity Radar aggregate dataset lacks raw review evidence; separate data licence and source rights apply. Rereflect full backend is incompatible with mandatory cloud-only zero-cost target. Discovery Lens cluster/sentiment proxies are not validated ODI survey measures. Promptfoo CLI belongs in external CI until Worker compatibility is proven. Agenta/Phoenix etc. are references or integrations, not mandatory services.

Audit fields for each candidate: canonical URL, pinned SHA, licence and dependency obligations, package manifests, exact reusable paths, test commands and outputs, security findings, deployment compatibility, integration effort, decision and approver. Prior GitHub clone was blocked by DNS; no file-level reuse is approved. Recheck at execution time.
