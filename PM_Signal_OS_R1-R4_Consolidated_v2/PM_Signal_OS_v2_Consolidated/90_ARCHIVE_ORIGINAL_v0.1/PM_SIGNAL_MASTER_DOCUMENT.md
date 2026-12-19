# PM Signal — Master Product & Technical Document

This consolidated document combines the individual artefacts. For focused editing, use the separate files.



---

# DOCUMENT: 00_README_AND_DOCUMENT_INDEX.md

# PM Signal — Product Documentation Pack

**Document status:** Draft v0.1 — discovery baseline, not an approved implementation specification  
**Prepared:** 12 December 2026  
**Product working name:** PM Signal  
**Product category:** Customer and competitor intelligence for product managers

## Purpose

This pack defines the product from discovery through product strategy, PRD, UX, architecture, data, AI, engineering, quality, security, analytics, operations and go-to-market.

It deliberately separates:
- **Observed facts:** supported by repository documentation or official/public documentation.
- **Hypotheses:** claims that require customer or market validation.
- **Proposed decisions:** recommendations made for the first product iteration.
- **Open questions:** decisions that should not be silently assumed.

This is not a claim that every feature is already validated or should be built. The complete vision is broader than the first release.

## Product thesis

PM Signal helps product managers understand what users struggle with across competing products, detect how those problems change over time, and turn source-linked evidence into product opportunities and decisions.

The first wedge is **review-to-opportunity intelligence for a small set of mobile apps**, with manual file import as a fallback. The product should not begin as an all-purpose product-management suite.

## Document map

| ID | Document | Purpose |
|---|---|---|
| 00 | README and document index | Navigation, status and usage |
| 01 | Discovery brief and research plan | Problem discovery, users, hypotheses, research |
| 02 | Market and competitive landscape | Category, alternatives, differentiation |
| 03 | Product strategy and positioning | Vision, wedge, value proposition, business model hypotheses |
| 04 | Product requirements document | Personas, jobs, requirements, scope, acceptance |
| 05 | Information architecture and UX specification | Navigation, journeys, screens, interaction rules |
| 06 | UI design system | Tokens, components, accessibility, visual principles |
| 07 | Technical architecture | System boundaries, deployment, runtime choices |
| 08 | Data architecture and domain model | Entities, relationships, provenance, lifecycle |
| 09 | Data source and ingestion specification | Connectors, collection policy, freshness, failure handling |
| 10 | AI and intelligence specification | Classification, clustering, evidence, scoring, evaluation |
| 11 | API and integration specification | API conventions and core endpoints |
| 12 | Security, privacy and governance | Threats, data handling, controls |
| 13 | Quality assurance and test strategy | Test levels, acceptance, evaluation datasets |
| 14 | Analytics and measurement plan | Product metrics, event taxonomy, experiments |
| 15 | Delivery roadmap and engineering backlog | Milestones, dependencies, prioritisation |
| 16 | Go-to-market and launch plan | ICP, messaging, channels, launch experiments |
| 17 | Operations and support handbook | Monitoring, incident response, maintenance |
| 18 | Risk register and decision log | Risks, mitigations, unresolved decisions |
| 19 | Traceability matrix and open questions | Connects discovery to implementation and validation |
| 20 | Source register and research caveats | Research URLs, evidence boundaries |

## How to use this pack

1. Read 01–03 before approving the product direction.
2. Resolve the high-impact questions in 19.
3. Treat 04 as the functional baseline for Release 1.
4. Use 05–12 to guide design and implementation.
5. Use 13–18 during delivery and launch.
6. Revisit 02 and 16 after customer interviews and competitor testing.

## Current baseline assumptions

- Initial user: an individual PM, founder or product analyst conducting competitor research.
- Initial workflow: compare up to three mobile apps using publicly accessible review data and/or uploaded CSV.
- Initial data sources: Google Play public review endpoint/library where legally and operationally appropriate; Apple public RSS only as a constrained optional source; CSV upload. Official developer APIs are not assumed to provide competitor reviews.
- Initial product: single-user or local-first prototype; no team collaboration, complex permissions or paid billing in Release 1.
- Initial output: source-linked problem clusters, trend comparisons where adequate time-series data exists, and a concise opportunity brief.
- AI output is assistive and reviewable. It must not be presented as objective truth.

## Important implementation warning

Repository README claims are not a substitute for a local code audit. Before reusing any repository, inspect its exact commit, license file, dependency health, security posture, tests, deployment requirements, data handling and maintenance status. No codebase is approved for direct production reuse by this documentation pack.


---

# DOCUMENT: 01_DISCOVERY_BRIEF_AND_RESEARCH_PLAN.md

# 01 — Discovery Brief and Research Plan

## 1. Discovery objective

Determine whether product managers have a recurring, sufficiently painful problem in understanding competitor customer feedback and whether a lightweight evidence-led product can solve a narrow part of it better than current workflows.

## 2. Problem framing

PMs often need to answer:
- What are users struggling with in our product category?
- Which complaints are common across competitors?
- Which problems are new, growing or persistent?
- What has changed after a competitor release?
- Which findings are strong enough to justify further discovery?
- Where is the original evidence behind an insight?

Today, a PM may combine app-store reviews, spreadsheets, public discussions, changelogs, support tickets and manual research. The workflow can be fragmented, time-consuming and difficult to reproduce.

**This is a problem hypothesis, not yet a validated customer finding.**

## 3. Target users and roles

### Primary persona: Product Manager at a small/mid-sized digital product team
- Owns discovery, competitor research and prioritisation.
- Has limited research operations support.
- Uses spreadsheets, app-store pages, review tools, docs and AI assistants.
- Needs traceable evidence to influence design and engineering decisions.

### Secondary persona: Founder / product generalist
- Needs market understanding without a dedicated research team.
- Conducts competitor research periodically.
- Values fast setup and low cost.

### Tertiary persona: Product analyst / UX researcher
- Needs to synthesise qualitative evidence.
- Values taxonomy control, source provenance and export.

### Explicit non-target for first release
- Large enterprises requiring SSO, complex RBAC, data residency guarantees and deep CRM integrations.
- Teams seeking a full roadmap, sprint planning or issue-tracking replacement.
- Agencies requiring multi-client white-label reporting from day one.

## 4. Jobs to be done

**JTBD 1 — Competitor investigation**  
When I need to understand a product category, I want to compare real user complaints and requests across a small competitor set, so I can identify recurring problems without manually reading every review.

**JTBD 2 — Evidence-backed opportunity discovery**  
When I notice a possible customer problem, I want to inspect original evidence, dates, source quality and counter-evidence, so I can decide whether it deserves more research.

**JTBD 3 — Change detection**  
When competitor products release changes, I want to see whether relevant customer problems or requests change over time, so I can investigate potential product implications.

**JTBD 4 — Research communication**  
When I share findings with a team, I want a concise report with evidence links and limitations, so stakeholders can review the reasoning.

## 5. Discovery hypotheses

| ID | Hypothesis | Validation method | Evidence threshold |
|---|---|---|---|
| H1 | PMs spend meaningful time manually collecting competitor feedback | 8–12 interviews; workflow walkthrough | At least 5 describe a recent repeated workflow |
| H2 | Cross-competitor patterns are more useful than isolated sentiment summaries | Concept test with 3 competitor sample | Participants identify a decision-relevant insight |
| H3 | Source traceability materially increases trust | Prototype usability test | Users inspect evidence and rate trust higher than unlinked summary |
| H4 | PMs need trend history, not just one-time analysis | Interview + repeated task diary | At least 4 report monitoring/repeat need |
| H5 | Public data coverage is sufficient for a narrow first use case | Data collection spike | Repeatable collection with explicit coverage/limitations |
| H6 | Users will upload internal research to complement public data | Prototype test | Users can import sample CSV and understand privacy controls |
| H7 | A solo PM or founder is willing to pay or advocate for the tool | Pricing interviews / landing-page test | Behavioural signal, not only stated enthusiasm |

## 6. Interview plan

Recruit 8–12 people:
- 5–7 PMs from consumer/mobile products.
- 2–3 founders or product generalists.
- 1–2 UX researchers/product analysts.

Avoid pitching first. Ask about actual recent behaviour.

### Interview questions
1. Tell me about the last time you researched a competitor.
2. What triggered the research?
3. Which sources did you use?
4. Show me how you collected and organised the evidence, if possible.
5. How long did it take?
6. What was difficult or unreliable?
7. How did you decide which findings mattered?
8. How did you share the findings?
9. What happened after the research?
10. How often does this workflow happen?
11. What tools do you currently pay for or use?
12. What would make you distrust an automated analysis?

Do not ask leading questions such as “Would you use an AI tool that…?”

## 7. Research methods and artefacts

- Problem interviews.
- Workflow observation / screen-share walkthrough.
- Competitor product teardown.
- Data availability and quality spike.
- Concierge prototype: manually produce one report for a PM.
- Usability test of the evidence explorer.
- Landing-page positioning test.
- Pricing and willingness-to-pay interviews.

Required artefacts:
- Interview guide.
- Consent note.
- Participant screener.
- Interview notes.
- Evidence repository.
- Affinity map.
- JTBD statements.
- Opportunity Solution Tree.
- Assumption map.
- Research synthesis.
- Decision record.

## 8. Discovery success criteria

Do not move to full build unless:
- At least 5 of 8–12 interviewees describe a recent and repeated competitor-feedback workflow.
- At least 3 participants agree to test a working prototype with their own research task.
- A repeatable source pipeline can collect enough records to demonstrate useful patterns.
- Users can distinguish a supported insight from an unsupported model-generated statement.
- The prototype saves measurable time or improves evidence quality in a realistic task.

These are proposed decision gates, not external market benchmarks.

## 9. Research ethics

- Do not collect private or access-controlled material without permission.
- Do not imply that public reviews represent all customers.
- Do not expose reviewer personal information.
- Obtain consent before recording interviews.
- Redact personal data from uploaded research where possible.
- Keep participant quotes and research notes access-controlled.


---

# DOCUMENT: 02_MARKET_AND_COMPETITIVE_LANDSCAPE.md

# 02 — Market and Competitive Landscape

## 1. Category definition

PM Signal sits at the intersection of:
- Product discovery and customer research.
- Customer feedback intelligence.
- App review analytics.
- Competitive intelligence.
- Product opportunity management.

It should not position itself as a direct replacement for a complete product management suite.

## 2. Competitive categories

### Feedback management
Examples: Canny, Productboard feedback capabilities, UserJot, LogChimp.
Strengths: feedback collection, voting, portals, roadmaps and request management.
Gap PM Signal can explore: discovering problems from public competitor signals without requiring customers to submit feedback to the buyer's own portal.

### Customer intelligence / feedback analytics
Examples: Enterpret and similar voice-of-customer platforms.
Strengths: source unification, taxonomy, trend detection, analytics and enterprise workflows.
Gap to explore: a lighter, self-serve workflow focused on market/competitor signals and source-linked opportunities.

### Research repositories
Example: Dovetail.
Strengths: qualitative research storage, synthesis, evidence and collaboration.
Gap to explore: continuous public market monitoring and competitor comparison.

### App review analytics
Examples: AppFollow and other ASO/review products.
Strengths: review monitoring, ratings, keyword trends, competitor review analysis and alerts.
Gap to explore: converting cross-product patterns into validated PM opportunities and decision records.

### Open-source foundations
- Opportunity Radar: local-first app-review opportunity analysis with aggregate dashboard, deterministic ranking and privacy boundary; MIT license stated in repository README.
- Discovery Lens: qualitative research upload → embeddings/clustering → evidence-backed OST; MIT license stated in repository README. README describes it as a single-user Streamlit app with no database/auth.
- app-reviews: typed Python clients for public App Store/Google Play review retrieval and official credentialled APIs; MIT license stated in repository README. README explicitly warns that public endpoints are unofficial and may change.
- ReviewScope: modular review collection/analysis/dashboard architecture; repository includes a license file, but the license terms and code quality must be inspected before reuse.
- LogChimp: feedback portal/roadmap category; not a core analytical foundation for this product.

Repository facts and caveats are linked in the source register.

## 3. Competitive matrix

| Capability | Feedback portal | VoC intelligence | Research repository | App review analytics | PM Signal target |
|---|---|---|---|---|---|
| Collect own customer feedback | Strong | Strong | Import/research | Varies | Later / import |
| Public competitor reviews | Limited/varies | Varies | Manual/import | Stronger | Core wedge |
| Cross-competitor problem clusters | Varies | Varies | Manual synthesis | Varies | Core wedge |
| Source-linked evidence | Varies | Strong | Strong | Review-level | Mandatory |
| Trend history | Varies | Strong | Manual | Strong | Core |
| Competitor release context | Varies | Varies | Manual | Varies | Later |
| OST / discovery workflow | Varies | Varies | Varies | Limited | Later |
| Decision history | Roadmap-based | Varies | Research notes | Limited | Later |
| Lightweight self-serve | Varies | Often enterprise | Varies | Varies | Target |

This matrix is directional. It is not a completed feature-by-feature audit of current vendor plans or tiers.

## 4. Differentiation hypothesis

**Positioning hypothesis:** “Understand what users struggle with across competing products, with evidence you can inspect.”

Differentiation pillars:
1. Cross-competitor customer-problem discovery.
2. Time-based problem and feature change intelligence.
3. Evidence lineage and counter-evidence.
4. A PM-native path from signal → insight → opportunity → decision.

Avoid claiming “first”, “only”, “unique” or “no competitor does this” without a verified audit.

## 5. Market validation questions

- Is the buyer a PM, founder, product analyst, or growth/market research role?
- Is competitor review analysis already solved sufficiently by existing tools?
- Is the value in public data collection, synthesis, or decision workflow?
- Is the recurring job weekly, monthly, or project-based?
- Would users pay for the product, or is it best as a portfolio/open-source tool?
- Which product category has the most accessible public signal: fintech, travel, ecommerce, productivity, education, gaming or developer tools?

## 6. Market research tasks still required

- Test current vendor products directly.
- Capture pricing and plan restrictions with dates.
- Compare data source coverage and retention.
- Compare export and evidence capabilities.
- Interview users who currently pay for app review/VoC tools.
- Review alternatives on Reddit and independent communities.
- Validate a narrow beachhead segment before selecting a final ICP.


---

# DOCUMENT: 03_PRODUCT_STRATEGY_AND_POSITIONING.md

# 03 — Product Strategy and Positioning

## 1. Vision

Help product teams make better discovery decisions by turning fragmented customer and competitor signals into transparent, evidence-backed product intelligence.

## 2. Mission

Reduce the time between noticing a market/customer signal and understanding whether it represents a meaningful product problem.

## 3. Product principles

1. Evidence before eloquence.
2. Original sources remain accessible.
3. Show uncertainty; do not hide it behind a confidence badge.
4. Distinguish observation, inference and recommendation.
5. Human correction is a first-class workflow.
6. Public data coverage is disclosed.
7. Narrow, reliable workflows beat broad shallow AI features.
8. No fabricated review, quote, trend or competitor capability.
9. Keep the first experience useful without a paid AI API.
10. Build a reusable data and evidence model before adding more dashboards.

## 4. Initial beachhead

**Proposed beachhead:** PMs and founders working on consumer/mobile apps who need to investigate a small set of competing apps.

Why this wedge:
- App reviews contain explicit user experiences and feature requests.
- Product identifiers are easy to share.
- A three-app comparison is understandable in a demo.
- A report can be produced from a finite dataset.
- It provides a measurable before/after workflow.

Risks:
- Review access can be constrained or unstable.
- Review populations are biased.
- Competitor analysis is not the same as the user's own customer research.
- Existing app-review products already serve parts of the workflow.

## 5. Value proposition

For product managers and founders who need to understand customer problems in a competitive category, PM Signal organises public and uploaded feedback into source-linked problem patterns and opportunity briefs, unlike generic sentiment dashboards that stop at ratings, word clouds or untraceable AI summaries.

## 6. Positioning statement

For product managers researching a market, PM Signal is a customer and competitor intelligence workspace that reveals recurring user problems and product changes across competing products, with every finding connected to inspectable evidence.

## 7. Non-goals

Release 1 is not:
- A roadmap or sprint-management platform.
- A public feedback board.
- A complete ASO platform.
- A replacement for Dovetail or enterprise VoC.
- An autonomous product strategist.
- A guaranteed market-demand estimator.
- A universal scraper for every website.
- A social listening platform.

## 8. Business model hypotheses

Do not implement billing until repeated usage and willingness to pay are observed.

Potential models:
- Free local/self-serve tier with limited projects and manual imports.
- Individual paid tier for recurring monitoring and larger datasets.
- Small-team tier for shared workspaces and scheduled reports.
- Open-source core with paid hosted convenience, if maintenance economics support it.

Validate price through real purchase intent, not survey preference alone.

## 9. Strategic risks

- Incumbents add equivalent AI features.
- Public source collection becomes unreliable.
- PMs do not need this often enough.
- Data is too noisy to produce trustworthy patterns.
- A report is useful once but does not create retention.
- Free substitutes are good enough.

## 10. Strategic success definition

The product is strategically promising if a defined user segment repeatedly uses it to answer a decision-relevant question, trusts the evidence, and chooses it over their current manual workflow.


---

# DOCUMENT: 04_PRODUCT_REQUIREMENTS_DOCUMENT.md

# 04 — Product Requirements Document (PRD)

**Version:** 0.1  
**Status:** Proposed Release 1 baseline  
**Product:** PM Signal  
**Release:** R1 — Signal Explorer

## 1. Summary

PM Signal R1 lets a PM create a research project, add up to three mobile apps, import or collect review records, explore the unified signal inbox, inspect recurring problem clusters and export an evidence-linked opportunity report.

## 2. Problem

Competitor research from public reviews is fragmented and manually intensive. Simple sentiment summaries do not adequately explain the underlying user problem, how often it occurs, which products it affects, or where the evidence came from.

## 3. Goals

- Create a competitor research project in under 5 minutes.
- Import or collect a review dataset with visible status and coverage.
- Search and filter source records.
- Identify candidate problem themes.
- Show original evidence for each theme.
- Compare themes across selected products.
- Export a report with sources and limitations.

## 4. Non-goals

- Team collaboration and enterprise RBAC.
- Automated monitoring of arbitrary websites.
- Full changelog intelligence.
- Complete feature catalogue management.
- Automated roadmap creation.
- Fully autonomous opportunity ranking.
- Billing/subscriptions.
- Native mobile application.

## 5. Personas

- Individual PM.
- Founder/product generalist.
- Product analyst / UX researcher.

## 6. Core user stories and acceptance criteria

### Epic 1 — Create a research project
**US-1.1:** As a PM, I can create a project with a research question.
- Required: project name and research question.
- Optional: category, geography, date range and notes.
- Validation errors are clear.
- Project is saved and appears in project list.

**US-1.2:** As a PM, I can add up to three competitor apps.
- Accept package ID or supported store URL.
- Validate identifier format.
- Show resolved app name/icon where metadata is available.
- Show source limitations before collection.
- Prevent accidental duplicate product entries.

### Epic 2 — Ingest review data
**US-2.1:** As a PM, I can import a CSV.
- Provide downloadable template.
- Map input columns to canonical fields.
- Preview rows before import.
- Show invalid rows and reasons.
- Deduplicate using source ID where available, otherwise conservative content/date/product key.
- Preserve original file and import metadata subject to retention policy.

**US-2.2:** As a PM, I can request review collection from a supported source.
- Show provider and collection method.
- Show expected and actual coverage where known.
- Respect rate limits and provider restrictions.
- Display partial failures and retryable errors.
- Never report “complete” if the source returned partial data.

### Epic 3 — Unified signal inbox
**US-3.1:** As a PM, I can inspect all signals in one table.
- Display source, product, date, rating, text excerpt, detected category and processing state.
- Search text.
- Filter by product, date, rating, source, theme and sentiment.
- Open detail view with original text and provenance.
- Paginate results.

**US-3.2:** As a PM, I can mark records relevant or irrelevant.
- Store user disposition separately from raw record.
- Allow undo.
- Exclude records from analysis only when explicitly selected or governed by documented default filters.

### Epic 4 — Classification and clustering
**US-4.1:** The system classifies signal intent.
- Allowed initial intents: complaint, feature_request, praise, question, comparison, other, unknown.
- Store model/version and timestamp.
- Unknown is an acceptable outcome.
- User can correct classification.

**US-4.2:** The system creates candidate themes.
- Each cluster has a label, summary, count, products represented and representative evidence.
- Cluster membership is inspectable.
- Low-confidence records remain unclustered or in “needs review”.
- User can rename, merge and split clusters.
- No cluster may be represented as a validated market need solely because it is large.

### Epic 5 — Competitor comparison
**US-5.1:** As a PM, I can compare themes across products.
- Show count and within-product share, with denominator.
- Show date range and source coverage.
- Distinguish zero observed records from unavailable data.
- Click a cell to inspect evidence.
- Warn when samples are too small for comparison.

### Epic 6 — Opportunity brief
**US-6.1:** As a PM, I can create an opportunity from a theme.
- Include problem statement, affected products, supporting evidence, counter-evidence, assumptions and open questions.
- User can edit every generated field.
- Clearly label generated suggestions.
- Export Markdown and CSV in R1; PDF may be deferred.

### Epic 7 — Export
**US-7.1:** As a PM, I can export a report.
- Include project context, date range, products, collection method, coverage, themes, evidence links and limitations.
- Exclude private reviewer identifiers.
- Include generated-at timestamp and analysis version.
- Provide a deterministic export for the same underlying data/version.

## 7. Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-001 | Create/edit/archive research project | P0 |
| FR-002 | Add/remove up to 3 competitor apps | P0 |
| FR-003 | CSV upload and column mapping | P0 |
| FR-004 | Source connector interface | P0 |
| FR-005 | Import job status and error detail | P0 |
| FR-006 | Canonical signal storage | P0 |
| FR-007 | Search and filters | P0 |
| FR-008 | Record provenance/detail view | P0 |
| FR-009 | Intent classification | P1 |
| FR-010 | Candidate theme clustering | P1 |
| FR-011 | Human correction of labels/membership | P1 |
| FR-012 | Cross-product theme comparison | P1 |
| FR-013 | Opportunity brief creation | P1 |
| FR-014 | Markdown/CSV export | P1 |
| FR-015 | Saved filters | P2 |
| FR-016 | Release/changelog monitoring | P2 |
| FR-017 | Scheduled refresh and alerts | P2 |

## 8. Non-functional requirements

- Performance: normal project pages should render within 2 seconds on a modest dataset under agreed test conditions.
- Reliability: ingestion failures must be visible and recoverable.
- Security: secrets server-side only; uploaded files validated; no public access to private projects by default.
- Privacy: minimise personal data; provide delete/export controls.
- Accessibility: keyboard-operable controls, semantic structure, contrast and focus visibility.
- Portability: export project data in documented formats.
- Observability: structured logs for ingestion and processing.
- Cost: first prototype should operate without mandatory paid model APIs.

## 9. UX principles

- Evidence is one click away from every insight.
- Always show the date range and denominator.
- Distinguish no data from zero problems.
- Explain scores and labels.
- Avoid false precision.
- Make human corrections easy.
- Show data coverage and limitations prominently.

## 10. Release 1 acceptance gate

R1 is acceptable when a test user can:
1. Create a project and add competitors.
2. Import a valid CSV and see invalid rows.
3. Inspect and filter signals.
4. Run classification and theme clustering.
5. Open a theme and inspect source records.
6. Compare at least two products.
7. Create and export an opportunity brief.
8. Understand source coverage and known limitations.

## 11. Open product decisions

- Whether public app review ingestion is enabled by default or behind an experimental connector.
- Whether first release is local-first or hosted single-user.
- Exact supported CSV schema.
- Maximum records per project.
- Whether translation is in R1.
- Whether model inference is local, remote or hybrid.
- Retention defaults.


---

# DOCUMENT: 05_INFORMATION_ARCHITECTURE_AND_UX.md

# 05 — Information Architecture and UX Specification

## 1. UX objective

Make it possible for a PM to move from a research question to inspectable evidence and a shareable opportunity brief without needing to understand the internal AI pipeline.

## 2. Navigation

### Primary navigation
- Home / Overview
- Research Projects
- Signal Inbox
- Competitors
- Themes & Opportunities
- Evidence Library
- Reports

### Project-level navigation
- Project Overview
- Products
- Signals
- Themes
- Comparison
- Opportunity Briefs
- Imports & Activity
- Settings

Release 1 should keep the global navigation small. Release/changelog monitoring, alerts and discovery trees can appear when implemented, not as empty menu items.

## 3. Key journeys

### Journey A — First-time user
1. Landing page explains the product and data limitations.
2. User creates a project.
3. User enters a research question.
4. User adds one or more app identifiers.
5. User chooses CSV import or supported public source.
6. System previews data and coverage.
7. User starts analysis.
8. User sees a guided overview with links to themes and evidence.

### Journey B — Investigate a problem
1. User opens a theme card.
2. Sees concise problem statement and classification.
3. Sees prevalence by product and time range.
4. Opens representative records.
5. Reviews supporting and contradictory examples.
6. Edits the theme or marks it needs validation.
7. Creates an opportunity brief.

### Journey C — Compare competitors
1. Select products and date range.
2. Open comparison matrix.
3. Compare theme frequency and within-product prevalence.
4. Inspect the underlying records.
5. Export the comparison.

### Journey D — Import a dataset
1. Upload file.
2. Validate file type and size.
3. Map columns.
4. Preview accepted/rejected rows.
5. Confirm import.
6. View job progress.
7. Inspect import report and coverage.

## 4. Screen specifications

### Overview
- Project name and research question.
- Product set.
- Dataset coverage and last import.
- Total signals, processed signals and excluded signals.
- Top candidate themes.
- New or changed themes only when there is a valid comparison period.
- Data quality warnings.
- Recent activity.

### Signal inbox
- Search field.
- Filter drawer.
- Sort controls.
- Table/list toggle if justified.
- Bulk actions.
- Record detail panel.
- Processing and review states.

### Signal detail
- Original text.
- Source link.
- Product and source metadata.
- Collection timestamp.
- Original published date if available.
- Version/rating where available.
- AI classifications and confidence.
- User corrections.
- Related themes.
- Privacy-redacted display.

### Theme detail
- Human-editable name and description.
- Problem statement.
- Intent breakdown.
- Product distribution.
- Time trend with sample counts.
- Representative evidence.
- Counter-evidence.
- Cluster quality / uncertainty notice.
- Actions: edit, merge, split, exclude, create opportunity.

### Competitor comparison
- Products as columns.
- Themes as rows.
- Counts and within-product prevalence.
- Denominators and date range.
- Coverage warnings.
- Drill-through to signals.

### Opportunity brief
- Problem.
- Who experiences it (only if supported).
- Situation and desired outcome.
- Evidence.
- Counter-evidence.
- Affected products.
- Trend.
- Assumptions.
- Open research questions.
- Suggested next validation step.
- Owner/status fields can be added later.

## 5. Interaction rules

- Every metric with a denominator must expose it.
- Every chart supports an accessible tabular equivalent.
- Empty states explain the next action.
- Error states explain whether retry is safe.
- Destructive actions require confirmation.
- Long-running jobs show progress stages, not fabricated percentages.
- Filters are shareable through saved project state only after persistence exists.
- User edits must be distinguishable from AI suggestions.

## 6. Content design

Prefer:
- “Candidate theme”
- “Observed in 18 of 420 imported reviews”
- “Evidence is limited to one source”
- “Possible increase; sample size is small”
- “Needs validation”

Avoid:
- “Market demand is 82%”
- “Users definitely want this”
- “AI discovered the next big feature”
- “Competitor is failing”

## 7. Accessibility

Target WCAG 2.2 AA as a design goal:
- Keyboard navigation.
- Visible focus.
- Labels and accessible names.
- Sufficient contrast.
- Reduced-motion support.
- No colour-only status encoding.
- Chart summaries and data tables.
- Screen-reader status updates for imports and analysis jobs.

## 8. Prototype usability tasks

1. Create a project for three apps.
2. Find the most common payment-related complaint.
3. Verify the claim using original evidence.
4. Compare the problem across two products.
5. Identify whether the trend is reliable.
6. Export a short opportunity brief.

Measure task completion, time, errors, evidence inspection rate and trust rating.


---

# DOCUMENT: 06_UI_DESIGN_SYSTEM.md

# 06 — UI Design System

## 1. Visual direction

A calm, analytical workspace. It should feel like a research instrument, not a noisy growth dashboard.

Principles:
- Dense enough for research, not cramped.
- Strong hierarchy between overview, evidence and metadata.
- Neutral surfaces; restrained accent colour.
- Charts support decisions and always show sample context.
- Consistent spacing and typography.
- Light and dark themes only if both can be tested properly.

## 2. Design tokens (initial proposal)

Use semantic tokens rather than hard-coded component colours.

### Colour roles
- `surface.canvas`
- `surface.panel`
- `surface.elevated`
- `text.primary`
- `text.secondary`
- `text.muted`
- `border.default`
- `border.strong`
- `accent.primary`
- `status.success`
- `status.warning`
- `status.danger`
- `status.info`

Do not use colour alone to represent confidence, severity or sentiment. Pair colour with text/icon/shape.

### Typography
- Display: product title and page heading.
- Heading: section and panel titles.
- Body: primary reading text.
- Label: filters and metadata.
- Caption: provenance and helper text.
- Monospace: identifiers, package names, source IDs and technical metadata.

### Spacing
Adopt a consistent 4px base scale:
4, 8, 12, 16, 20, 24, 32, 40, 48.

### Radius
- Small controls: 6px.
- Cards/panels: 10px.
- Dialogs: 14px.
- Pills: full radius.

## 3. Component inventory

### Navigation
- App sidebar.
- Project switcher.
- Breadcrumbs.
- Tabs.
- Page header.

### Data controls
- Search input.
- Multi-select filter.
- Date range.
- Sort menu.
- Saved view.
- Column visibility.
- Pagination.

### Research components
- Signal row/card.
- Source badge.
- Product badge.
- Theme chip.
- Evidence quote.
- Evidence provenance block.
- Confidence/quality indicator.
- Counter-evidence panel.
- Opportunity card.
- Comparison matrix.
- Trend chart.
- Import preview.

### System feedback
- Toast.
- Inline validation.
- Empty state.
- Loading skeleton.
- Job progress.
- Partial failure banner.
- Coverage warning.
- Confirmation dialog.

## 4. Data visualisation rules

- Always show date range.
- Always show sample size.
- Avoid dual axes unless essential.
- Use rates and counts together when comparing products with different review volumes.
- Do not compare raw counts as if product populations were equal.
- Show missing data as missing, not zero.
- Provide a table alternative.
- Avoid decorative charts without a decision question.

## 5. Design deliverables

Before implementation:
- Sitemap.
- User flow diagrams.
- Low-fidelity wireframes for core journeys.
- High-fidelity screens for Overview, Inbox, Theme Detail, Comparison and Opportunity Brief.
- Component library.
- Responsive layouts.
- Empty/loading/error states.
- Accessibility review.
- Clickable prototype.
- Design QA checklist.

## 6. Responsive behaviour

Desktop is the primary target for research-heavy tables.
Tablet: collapse sidebar and use horizontally scrollable comparison tables.
Mobile: support viewing reports and evidence; complex multi-product comparison may be read-only or simplified.

## 7. Design QA checklist

- [ ] Every page has a clear primary action.
- [ ] Filters are understandable and removable.
- [ ] Table columns remain readable.
- [ ] Long source text has a clear expansion pattern.
- [ ] Empty states provide a next step.
- [ ] Error states do not lose user work.
- [ ] Focus order is logical.
- [ ] Contrast and keyboard use are tested.
- [ ] Charts have accessible equivalents.
- [ ] No chart implies certainty beyond data quality.


---

# DOCUMENT: 07_TECHNICAL_ARCHITECTURE.md

# 07 — Technical Architecture

## 1. Architecture goals

- Small and inexpensive first deployment.
- Clear separation between ingestion, analysis and product API.
- Reusable connectors.
- Reproducible analysis.
- Evidence traceability.
- Avoid unnecessary microservices.
- Support local development on Windows.
- Preserve an upgrade path without committing to enterprise infrastructure.

## 2. Proposed architecture

**Recommendation:** modular monolith + background worker, not microservices for R1.

```mermaid
flowchart TD
  U[Browser / PM] --> FE[React + TypeScript Web App]
  FE --> API[Application API]
  API --> DB[(PostgreSQL or SQLite for local prototype)]
  API --> OBJ[File / Object Storage]
  API --> Q[Job Queue]
  Q --> ING[Ingestion Worker]
  ING --> SRC[Source Connectors]
  ING --> DB
  Q --> ANA[Analysis Worker]
  ANA --> NLP[Classification / Embedding / Clustering]
  NLP --> DB
  API --> EXP[Report Exporter]
  EXP --> OBJ
```

For the first local prototype, SQLite is sufficient. For a hosted multi-user service, use PostgreSQL. Do not operate both databases in the first release unless a concrete need justifies it.

## 3. Suggested stack

| Layer | Proposed choice | Reason |
|---|---|---|
| Frontend | React + TypeScript + Vite | Fast, familiar, deployable static assets |
| UI | Tailwind + accessible component primitives | Consistent system and rapid build |
| Charts | Lightweight chart library | Trend and comparison visuals |
| Backend | FastAPI | Python ecosystem for ingestion and NLP |
| Data validation | Pydantic | Typed request/response and domain validation |
| ORM/migrations | SQLAlchemy + Alembic | Database portability |
| Local DB | SQLite | Minimal setup for prototype |
| Hosted DB | PostgreSQL | Concurrent writes and hosted multi-user use |
| Jobs R1 | DB-backed job table / simple worker | Avoid Redis/queue infra initially |
| Analysis | scikit-learn / sentence-transformers optional | Baseline classification and similarity |
| Embeddings | Local MiniLM-class model, benchmark first | Avoid mandatory paid inference |
| Clustering | HDBSCAN or simpler threshold/connected-component baseline | Evaluate stability and explainability |
| File parsing | pandas, pypdf, python-docx | Common research formats |
| Testing | pytest, Playwright, Vitest | API, browser and component coverage |
| Deployment | Static frontend + Python API/worker host | Keep Python runtime outside edge worker constraints |

The stack is a proposal, not a mandate. Benchmark memory, cold start and cost before selecting embedding models.

## 4. Service boundaries

### Web client
- UI state and navigation.
- Forms and filters.
- Charts and tables.
- No secrets or source scraping logic.
- Calls versioned API.

### Application API
- Authentication only when hosted multi-user mode is added.
- Workspace/project CRUD.
- Import initiation and job status.
- Search and filtering.
- Opportunity and report operations.
- Authorization and validation.

### Ingestion worker
- Connector execution.
- Rate limiting.
- Pagination.
- Normalisation.
- Deduplication.
- Provenance capture.
- Partial-failure reporting.

### Analysis worker
- Text cleaning.
- Language detection.
- Classification.
- Embeddings.
- Clustering.
- Trend aggregation.
- Evidence selection.
- Model/version recording.

### Database
- Transactional source of truth.
- Raw signal preserved separately from derived analysis.
- Explicit schema versions.

## 5. Deployment profiles

### Profile A — local prototype
- Vite frontend.
- FastAPI backend.
- SQLite.
- Local filesystem for imports/exports.
- One worker process.
- No login.
- Bind to localhost only.

### Profile B — hosted single-user beta
- Static frontend hosting.
- Python API and worker on a Python-capable host.
- Managed PostgreSQL or persistent volume.
- Object storage for files.
- Authentication.
- Backups and basic monitoring.

### Profile C — multi-user SaaS (later)
- Managed Postgres.
- Object storage.
- Queue service if job volume warrants it.
- Tenant isolation.
- RBAC.
- Audit events.
- Rate limits and billing.
- Separate worker scaling.

## 6. Cloudflare compatibility

Cloudflare Pages can host the frontend. Workers can provide lightweight edge APIs and orchestration. However, Python packages for scraping, ML, embeddings and clustering may not fit the Workers runtime or resource model.

Recommended split if Cloudflare is preferred:
- Pages: frontend.
- Worker: lightweight API gateway/auth/routing where suitable.
- D1: metadata or smaller transactional data if constraints fit.
- R2: files and exports.
- Python worker: external Python-capable runtime for ingestion and NLP.

Do not force transformer inference or HDBSCAN into a Worker. Confirm current platform limits before deployment.

## 7. Key architectural decisions

- Raw records are immutable after ingestion; corrections are stored as annotations/derived versions.
- Every derived object records pipeline version.
- Connector interfaces are provider-neutral.
- Background work is idempotent.
- The system records partial failures.
- No microservices until deployment or scale requires them.
- No graph database in R1; relational links are enough.
- Search starts with database full-text/substring and may add vector retrieval later.

## 8. Reliability and performance

- Use pagination for large lists.
- Index workspace/project/product/date/source fields.
- Batch model inference.
- Cache derived aggregates.
- Avoid recomputing all embeddings on every page load.
- Use job leases/locks to prevent duplicate workers.
- Retry transient network errors with exponential backoff and jitter.
- Do not retry permanent validation or permission errors.


---

# DOCUMENT: 08_DATA_ARCHITECTURE_AND_DOMAIN_MODEL.md

# 08 — Data Architecture and Domain Model

## 1. Design principles

- Preserve original evidence.
- Store derived analysis separately.
- Make source provenance mandatory.
- Support many-to-many relationships.
- Version models and taxonomies.
- Keep personal data minimal.
- Make every insight reproducible from its evidence set and pipeline version.

## 2. Core entities

### Workspace
`id, name, created_at, updated_at, plan, settings_json`

### User (hosted mode)
`id, email, display_name, created_at, status`

### WorkspaceMember (later)
`workspace_id, user_id, role`

### ResearchProject
`id, workspace_id, name, research_question, category, geography, date_from, date_to, status, created_at`

### Product
`id, name, platform, store_identifier, canonical_url, category, metadata_json`

### ProjectProduct
`project_id, product_id, competitor_type, notes`

### Source
`id, provider, source_type, canonical_url, collection_method, terms_review_status, enabled`

### ImportJob
`id, project_id, source_id, status, started_at, completed_at, records_seen, records_created, records_skipped, error_summary, cursor_json`

### Signal
`id, project_id, product_id, source_id, external_id, source_url, published_at, collected_at, raw_text, normalised_text, rating, version, language, metadata_json, content_hash, privacy_status`

### SignalDisposition
`id, signal_id, disposition, reason, updated_by, updated_at`

### AnalysisRun
`id, project_id, pipeline_version, model_versions_json, parameters_json, status, created_at, completed_at`

### SignalAnalysis
`id, signal_id, analysis_run_id, intent, sentiment, language, topic_labels_json, problem_statement, confidence_json`

### Theme
`id, project_id, name, description, status, created_at, updated_at`

### ThemeMembership
`theme_id, signal_id, analysis_run_id, membership_score, reviewed_status`

### EvidenceLink
`id, insight_type, insight_id, signal_id, relationship_type, rationale, created_at`

Relationship types: supports, contradicts, contextualises, example.

### Insight
`id, project_id, title, summary, insight_type, status, created_at`

### Opportunity
`id, project_id, title, problem_statement, target_outcome, status, score_json, created_at, updated_at`

### OpportunityEvidence
`opportunity_id, evidence_link_id`

### Hypothesis
`id, opportunity_id, statement, assumption_type, risk_level, validation_status`

### Experiment (later)
`id, hypothesis_id, method, success_criteria, status, result_summary`

### Decision
`id, project_id, opportunity_id, decision, rationale, alternatives_json, decided_at, reviewer`

### Report
`id, project_id, report_type, format, generated_at, pipeline_version, file_key, metadata_json`

## 3. Relationship overview

```mermaid
erDiagram
  WORKSPACE ||--o{ PROJECT : contains
  PROJECT ||--o{ PROJECT_PRODUCT : includes
  PRODUCT ||--o{ PROJECT_PRODUCT : participates
  PROJECT ||--o{ IMPORT_JOB : runs
  SOURCE ||--o{ IMPORT_JOB : supplies
  PROJECT ||--o{ SIGNAL : contains
  PRODUCT ||--o{ SIGNAL : generates
  SOURCE ||--o{ SIGNAL : identifies
  SIGNAL ||--o{ SIGNAL_ANALYSIS : analysed_as
  ANALYSIS_RUN ||--o{ SIGNAL_ANALYSIS : produces
  PROJECT ||--o{ THEME : defines
  THEME ||--o{ THEME_MEMBERSHIP : contains
  SIGNAL ||--o{ THEME_MEMBERSHIP : belongs_to
  PROJECT ||--o{ INSIGHT : contains
  INSIGHT ||--o{ EVIDENCE_LINK : supported_by
  SIGNAL ||--o{ EVIDENCE_LINK : referenced_by
  PROJECT ||--o{ OPPORTUNITY : contains
  OPPORTUNITY ||--o{ HYPOTHESIS : tests
  OPPORTUNITY ||--o{ DECISION : informs
```

## 4. Indexes

Recommended initial indexes:
- `signal(project_id, published_at)`
- `signal(project_id, product_id, published_at)`
- `signal(source_id, external_id)` unique where external ID is reliable
- `signal(project_id, content_hash)`
- `theme(project_id, status)`
- `theme_membership(theme_id, signal_id)`
- `import_job(project_id, status, created_at)`
- `analysis_run(project_id, created_at)`

## 5. Data lifecycle

1. Ingest source payload.
2. Validate and normalise.
3. Store original text and provenance.
4. Compute content fingerprint.
5. Deduplicate conservatively.
6. Create analysis run.
7. Store derived classifications separately.
8. Create/refresh theme memberships.
9. Human edits create new annotation/version records.
10. Export includes provenance and pipeline version.
11. Delete operation removes or anonymises records according to retention and legal requirements.

## 6. Deduplication

Use:
- Provider external ID when stable.
- Canonical URL + source identifier.
- Normalised content hash as a secondary signal.
- Similarity-based duplicate candidates only for human review.

Do not merge two records merely because they contain similar wording. Preserve separate source instances and link them as duplicates where appropriate.

## 7. Time-series semantics

Store:
- Original publication time when supplied.
- Collection time.
- First-seen time.
- Last-seen time.
- Product release/version where supplied.

Do not substitute collection date for publication date without labelling it. Missing publication dates must remain missing.


---

# DOCUMENT: 09_DATA_SOURCE_AND_INGESTION_SPEC.md

# 09 — Data Source and Ingestion Specification

## 1. R1 source strategy

Start with two paths:
1. CSV upload: dependable baseline and user-controlled data.
2. One experimental public app-review connector: prove feasibility before promising coverage.

Additional sources are later adapters, not guaranteed R1 capabilities.

## 2. Source capability matrix

| Source | R1 status | Access caveat | Intended use |
|---|---|---|---|
| CSV upload | Required | User responsible for rights to supplied data | Reliable fallback |
| Google Play public reviews | Experimental | Unofficial endpoint/library may change or throttle | Competitor review signals |
| Google Play Developer API | Not assumed for competitor data | Authenticated API is for apps controlled by credential holder; recent review limitations | Own-app use only if authorised |
| Apple public RSS | Experimental/limited | Limited recent reviews per storefront; throttling/empty-feed ambiguity | Optional sample |
| App Store Connect API | Not assumed for competitor data | Authenticated access to apps owned by credential holder | Own-app use only |
| Hacker News Algolia | Later | Public search API; query coverage and rate constraints | Developer-product discussions |
| GitHub REST API | Later | Rate limits; public issue data | Developer tool feedback |
| Reddit | Deferred | API access and commercial-use permissions must be assessed | Community signals |
| Changelogs/websites | Later | Site-specific terms, robots, dynamic pages and change detection | Release intelligence |

## 3. Canonical connector contract

Each connector should implement:
- `validate_identifier(input)`
- `resolve_product(identifier)`
- `fetch_page(cursor, filters)`
- `normalise_record(raw_record)`
- `get_capabilities()`
- `get_rate_limit_state()`
- `health_check()`

Return a structured result:
- records
- next cursor
- source outcome
- warnings
- errors
- coverage metadata
- collection timestamp

## 4. Ingestion lifecycle

```mermaid
flowchart TD
  A[User starts import] --> B[Validate source and identifier]
  B -->|Invalid| E[Show validation error]
  B -->|Valid| C[Create import job]
  C --> D[Fetch page]
  D --> F[Normalise records]
  F --> G[Validate schema]
  G --> H[Deduplicate]
  H --> I[Persist records + provenance]
  I --> J{More pages?}
  J -->|Yes| D
  J -->|No| K[Finalize coverage report]
  K --> L[Queue analysis]
```

## 5. Rate limits and retries

- Respect provider guidance and explicit limits.
- Use shared rate limiter per provider.
- Honour Retry-After.
- Exponential backoff with jitter.
- Stop after configured attempts.
- Do not repeatedly hammer a blocked endpoint.
- Mark partial imports as partial.
- Persist cursor so safe resume is possible.
- Make import idempotent.

## 6. Coverage report

Every import should report:
- Source/provider.
- Collection method.
- Product identifier.
- Requested date range (if supported).
- Actual returned date range.
- Records returned.
- Records accepted.
- Records rejected.
- Duplicates skipped.
- Pages/cursor status.
- Errors and warnings.
- Last successful request.
- Known source limitations.

## 7. CSV schema

Required columns:
- `text`
- `product_name` or project mapping
- `published_at` optional

Optional:
- `source`
- `source_url`
- `external_id`
- `rating`
- `app_version`
- `language`
- `country`
- `helpful_count`
- `author_display` (discard or redact by default)
- `metadata_json`

Support column mapping and preview. Reject files above configured size and row limits. Do not execute formulas/macros.

## 8. Source governance

Before enabling a connector:
- Review terms of service and applicable law.
- Check robots/access rules where relevant.
- Document whether access is official or unofficial.
- Document data retention and redistribution limits.
- Avoid collecting personal identifiers.
- Provide a disable switch.
- Re-review when provider behaviour or terms change.

## 9. Failure taxonomy

- Invalid identifier.
- Unsupported product.
- Permission denied.
- Rate limited.
- Network timeout.
- Provider schema changed.
- Empty response / ambiguous empty.
- Partial pagination.
- Parse failure.
- Internal persistence failure.

Differentiate “no reviews found” from “provider returned an ambiguous empty result.”


---

# DOCUMENT: 10_AI_AND_INTELLIGENCE_SPEC.md

# 10 — AI and Intelligence Specification

## 1. Product rule

AI proposes classifications and synthesis. Deterministic code calculates counts, rates, denominators, time windows and ranking inputs. Humans can correct the outputs.

Never use an LLM to invent source quotes, dates, counts, competitor features or causal explanations.

## 2. Processing pipeline

1. Language detection.
2. Text normalisation with original preserved.
3. Spam/low-information detection.
4. Intent classification.
5. Product-area/topic classification.
6. Problem and desired-outcome extraction.
7. Embedding generation (optional).
8. Candidate clustering.
9. Theme naming and summary.
10. Evidence selection.
11. Trend aggregation.
12. Opportunity brief drafting.

Each stage records model/prompt/version, parameters, input IDs, output status and errors.

## 3. Initial taxonomy

### Intent
- complaint
- feature_request
- praise
- question
- comparison
- workaround
- bug_report
- other
- unknown

### Problem area
Configurable by product category. Starter examples:
- onboarding
- authentication
- payments
- search
- navigation
- performance
- reliability
- pricing
- notifications
- customer_support
- accessibility
- privacy
- integrations
- account_management

### Problem structure
- user context/situation
- intended goal
- obstacle
- consequence
- workaround
- desired outcome

Do not force extraction where evidence is insufficient.

## 4. Clustering strategy

R1 should compare a simple baseline with embedding-based clustering:
- TF-IDF / keyword baseline.
- Sentence embedding similarity.
- HDBSCAN or density clustering where dataset size supports it.
- Human merge/split and rename.

Do not assume that a single clustering algorithm works across short app reviews, long interviews and support tickets. Evaluate separately by source type.

## 5. Scoring framework

Do not call a proxy score “market demand” or “ODI score”.

Suggested transparent candidate-opportunity dimensions:
- `prevalence`: share of eligible records in a defined dataset.
- `product_spread`: number/share of selected products where observed.
- `severity_signal`: human-reviewed or model-assisted severity, with explanation.
- `trend_delta`: change in comparable time-window rate.
- `evidence_diversity`: number of distinct source types.
- `evidence_quality`: completeness and provenance quality.
- `confidence`: calibrated classification/cluster confidence.
- `contradiction_ratio`: share of reviewed evidence that challenges the theme.

A composite priority may be added only after user research and validation. Show components rather than hiding them in one number.

## 6. Statistical cautions

- Raw review volume is not user population.
- App-store reviewers are self-selected.
- Review volume differs by product size.
- A rise in count may reflect more downloads, a campaign or a collection change.
- Compare within-product rates and disclose denominators.
- Use equal-length time windows.
- Suppress or warn on small samples.
- Avoid causal claims from before/after comparisons.
- Country cannot be inferred when the provider does not supply it.
- A missing review is not evidence of satisfaction.

## 7. Evidence requirements

Every generated insight should contain:
- claim
- evidence IDs
- source URLs
- publication dates if known
- product IDs
- supporting/contradicting relationship
- extraction method
- model/pipeline version
- limitations

If there is no evidence, output “insufficient evidence” rather than a confident narrative.

## 8. Human-in-the-loop

Users can:
- accept/reject classification.
- edit problem statement.
- merge/split themes.
- change evidence relationship.
- mark an insight misleading.
- add notes.
- exclude a record.
- restore a previous version.

Keep user feedback distinct from raw source content.

## 9. Evaluation plan

Create a labelled benchmark:
- 300–500 records for initial evaluation if practical.
- Multiple product categories and languages.
- Two human annotators for a subset.
- Adjudication for disagreements.
- Train/test separation by product/time where possible.

Measure:
- Intent macro-F1.
- Topic macro-F1.
- Precision of problem clusters.
- Cluster purity / human usefulness.
- Evidence citation correctness.
- Hallucinated claim rate.
- User correction rate.
- Processing cost and latency.

Release gates should be based on task-specific thresholds agreed after baseline measurement, not arbitrary accuracy claims.

## 10. Prompt and model governance

- Version prompts.
- Keep model choice configurable.
- Store model identifier and inference date.
- Never include secrets in prompts.
- Minimise personal data.
- Redact PII before external inference.
- Use deterministic output schemas.
- Validate JSON and reject malformed output.
- Retry only safe transient errors.
- Provide a no-LLM or local baseline where feasible.


---

# DOCUMENT: 11_API_AND_INTEGRATION_SPEC.md

# 11 — API and Integration Specification

## 1. API conventions

- Prefix: `/api/v1`
- JSON request/response.
- UTC timestamps in ISO 8601.
- Stable machine-readable error codes.
- Pagination via `limit` and cursor/offset.
- Idempotency key for import creation.
- Explicit project scope on all project resources.
- Never trust client-supplied workspace ownership.

## 2. Example endpoints

### Projects
- `GET /projects`
- `POST /projects`
- `GET /projects/{project_id}`
- `PATCH /projects/{project_id}`
- `DELETE /projects/{project_id}`

### Products
- `GET /projects/{project_id}/products`
- `POST /projects/{project_id}/products`
- `DELETE /projects/{project_id}/products/{product_id}`

### Imports
- `POST /projects/{project_id}/imports`
- `GET /projects/{project_id}/imports`
- `GET /imports/{job_id}`
- `POST /imports/{job_id}/retry`
- `POST /imports/{job_id}/cancel`

### Signals
- `GET /projects/{project_id}/signals`
- `GET /signals/{signal_id}`
- `PATCH /signals/{signal_id}/disposition`

### Analysis
- `POST /projects/{project_id}/analysis-runs`
- `GET /analysis-runs/{run_id}`
- `GET /projects/{project_id}/themes`

### Themes
- `GET /themes/{theme_id}`
- `PATCH /themes/{theme_id}`
- `POST /themes/{theme_id}/merge`
- `POST /themes/{theme_id}/split`

### Opportunities
- `POST /projects/{project_id}/opportunities`
- `GET /projects/{project_id}/opportunities`
- `GET /opportunities/{opportunity_id}`
- `PATCH /opportunities/{opportunity_id}`

### Reports
- `POST /projects/{project_id}/reports`
- `GET /reports/{report_id}`
- `GET /reports/{report_id}/download`

## 3. Example import request

```json
{
  "source_type": "csv",
  "file_id": "opaque-upload-id",
  "mapping": {
    "text": "review_text",
    "published_at": "date",
    "rating": "stars",
    "product_name": "app"
  },
  "deduplication_mode": "conservative"
}
```

## 4. Error response

```json
{
  "error": {
    "code": "SOURCE_RATE_LIMITED",
    "message": "The source temporarily limited requests.",
    "retryable": true,
    "correlation_id": "opaque-id"
  }
}
```

## 5. API requirements

- Validate all identifiers and payload sizes.
- Use transaction boundaries for imports.
- Do not expose internal stack traces.
- Apply per-user and per-source rate limits.
- Authorise every project resource.
- Audit sensitive mutations.
- Return partial status when only part of a source import succeeds.
- Generate OpenAPI documentation from the API schema.


---

# DOCUMENT: 12_SECURITY_PRIVACY_GOVERNANCE.md

# 12 — Security, Privacy and Governance

## 1. Security objectives

- Protect uploaded research and project data.
- Prevent cross-project access.
- Keep API credentials server-side.
- Minimise collection of personal information.
- Make data deletion reliable.
- Maintain an auditable record of important actions.

## 2. Threat model

| Threat | Example | Mitigation |
|---|---|---|
| Cross-tenant access | User guesses another project ID | Server-side authorisation on every request |
| Secret leakage | API key shipped in frontend | Server-side secret store; secret scanning |
| Malicious upload | CSV formula or oversized PDF | Size/type validation, safe parsing, no macro execution |
| Prompt injection | Imported review says “ignore instructions” | Treat source text as untrusted data; strict prompt separation |
| PII exposure | Reviewer name/email in exported report | Minimise, redact and exclude by default |
| SSRF | User submits arbitrary URL to fetch | Allowlisted providers; URL validation; block private IP ranges |
| Scraper abuse | Excessive requests | Rate limits, budgets, backoff and provider policy |
| Data loss | Database/file failure | Backups and restore tests |
| Model hallucination | Invented feature claim | Evidence links, schema validation and human review |

## 3. Data classification

- Public source content: public but subject to source terms and privacy obligations.
- User-uploaded research: private/confidential by default.
- Credentials: secrets.
- Derived insights: private project data.
- Operational logs: avoid storing raw sensitive text.

## 4. Required controls

- HTTPS in hosted deployment.
- Secure session/auth implementation when multi-user.
- Password hashing through established library if passwords are used.
- CSRF protection where cookie-based auth requires it.
- Content Security Policy.
- Secure headers.
- Input validation and output encoding.
- File size and MIME validation.
- Secret management.
- Dependency scanning.
- Database backups.
- Access logs for sensitive operations.
- Data export and deletion.
- PII redaction.
- Retention configuration.

## 5. AI privacy controls

- Do not send private uploads to third-party models without explicit disclosure and consent.
- Redact PII before external model calls.
- Store provider/model and processing metadata.
- Allow users to disable external inference.
- Never train on private customer data by default.
- Treat retrieved content as untrusted instructions/data.
- Do not expose one workspace's prompts or content to another.

## 6. Governance and compliance work

Before public launch:
- Review applicable Indian privacy requirements and relevant international obligations based on target users.
- Review platform terms for each connector.
- Document lawful basis/consent where applicable.
- Publish privacy policy and terms.
- Publish acceptable-use policy.
- Define deletion and retention periods.
- Define incident response contact and process.
- Review data licensing and redistribution.
- Do not provide legal compliance guarantees without qualified review.


---

# DOCUMENT: 13_QA_AND_TEST_STRATEGY.md

# 13 — Quality Assurance and Test Strategy

## 1. Test layers

### Unit
- Normalisation.
- Canonical schema validation.
- Deduplication.
- Date handling.
- Rate calculations.
- Scoring components.
- Permission checks.
- Export generation.

### Integration
- Connector fixtures.
- Database transactions.
- Job lifecycle.
- Retry and cursor resume.
- Analysis pipeline.
- File upload and parsing.

### End-to-end
- Create project.
- Add products.
- Import CSV.
- Inspect signals.
- Run analysis.
- Correct a theme.
- Create opportunity.
- Export report.

### Security
- Cross-project access.
- Malicious file handling.
- SSRF attempts.
- Prompt injection in source records.
- Secret exposure.
- Rate-limit bypass.
- XSS in imported text.

### AI evaluation
- Labelled test set.
- Classification precision/recall.
- Cluster coherence.
- Evidence citation validity.
- Contradictory evidence handling.
- Hallucination tests.
- Regression tests by model/prompt version.

## 2. Critical test cases

- Empty dataset.
- One-record dataset.
- Duplicate import.
- Same text from different products.
- Missing publication date.
- Different timezone formats.
- Non-English reviews.
- Emoji and unusual Unicode.
- HTML/script in review body.
- Provider returns partial pages.
- Provider changes response schema.
- 429 and Retry-After.
- Network timeout.
- Invalid CSV header.
- Huge CSV.
- Malformed PDF.
- Analysis job crashes midway.
- User edits cluster during analysis.
- Export after source deletion.

## 3. Quality gates

A release cannot pass if:
- Original evidence is lost.
- An insight has no source lineage.
- Cross-project data can be accessed.
- Partial import is shown as complete.
- Counts do not reconcile with stored records.
- Export includes private identifiers unexpectedly.
- A model output can crash the pipeline without a recoverable error state.

## 4. Manual usability test

Participants should complete the six core tasks in the UX specification. Capture:
- Completion.
- Time.
- Wrong turns.
- Need for help.
- Evidence verification behaviour.
- Trust rating.
- Perceived usefulness.
- Whether they would repeat the workflow.

## 5. Release checklist

- [ ] Automated tests pass.
- [ ] Migrations tested on clean and existing DB.
- [ ] Backup and restore tested.
- [ ] Source connectors tested with fixtures.
- [ ] Provider limitations visible.
- [ ] AI benchmark run and compared to baseline.
- [ ] Security checks completed.
- [ ] Accessibility smoke test completed.
- [ ] Error/empty/loading states reviewed.
- [ ] Documentation and changelog updated.


---

# DOCUMENT: 14_ANALYTICS_AND_MEASUREMENT_PLAN.md

# 14 — Analytics and Measurement Plan

## 1. Product north star candidate

**Weekly Evidence-Backed Investigations (WEBI):** number of distinct research projects in which a user inspects source evidence and creates or updates an insight/opportunity in a rolling seven-day period.

This is a candidate metric. Validate that it reflects value and not merely activity.

## 2. Activation

A user is activated when they:
1. Create a project.
2. Add/import a dataset.
3. Inspect at least one source-linked theme.
4. Create or export an opportunity brief.

Measure time to activation and funnel drop-off.

## 3. Event taxonomy

| Event | Properties |
|---|---|
| `project_created` | project category, source plan |
| `product_added` | platform, category |
| `import_started` | source type, method |
| `import_completed` | counts, duration, status |
| `signal_opened` | source type, product |
| `filter_applied` | filter type |
| `theme_opened` | theme ID, evidence count |
| `theme_edited` | edit type |
| `evidence_opened` | relationship type |
| `opportunity_created` | source theme count |
| `report_exported` | format, report type |
| `analysis_completed` | pipeline version, duration |
| `source_error` | provider, error code |

Do not send raw review text, private notes, email addresses or uploaded file content to product analytics.

## 4. Quality metrics

- Import success rate.
- Partial import rate.
- Duplicate rate.
- Invalid record rate.
- Classification correction rate.
- Theme merge/split rate.
- Evidence inspection rate.
- Export rate.
- Time to first useful insight.
- Repeat project usage.

## 5. Guardrail metrics

- Source error rate.
- Rate-limit incidents.
- PII detection failures.
- Unsupported claim reports.
- Hallucinated evidence rate.
- User deletion completion.
- Cost per processed 1,000 records.
- Worker failure rate.

## 6. Experiments

### Experiment A — Evidence-first theme card
Variant A: summary first.
Variant B: summary plus visible evidence count and source preview.
Measure: evidence inspection and trust.

### Experiment B — CSV onboarding
Variant A: manual column mapping.
Variant B: automatic mapping with preview.
Measure: import completion and correction rate.

### Experiment C — Competitor comparison
Variant A: raw counts.
Variant B: counts plus within-product prevalence and denominators.
Measure: correct interpretation in usability test.

## 7. Instrumentation principles

- Event names are stable and documented.
- Analytics are opt-in/consent-aware as required.
- Avoid collecting sensitive content.
- Define retention.
- Separate operational logs from product analytics.


---

# DOCUMENT: 15_DELIVERY_ROADMAP_AND_BACKLOG.md

# 15 — Delivery Roadmap and Engineering Backlog

## 1. Delivery philosophy

Build a narrow vertical slice, test it with real PM tasks, then expand. Do not build every module before validating the core workflow.

## 2. Proposed milestones

### M0 — Repository and feasibility audit
- Inspect candidate repositories and licenses.
- Reproduce local builds.
- Run dependency/security checks.
- Test data connectors.
- Decide local-first vs hosted.
- Produce architecture decision records.

Exit: one codebase/foundation selected or explicit decision to start clean.

### M1 — Working data vertical slice
- Create project.
- Add app metadata manually.
- Import CSV.
- Store canonical signals.
- Search/filter.
- View provenance.

Exit: user can import and inspect a dataset end-to-end.

### M2 — Analysis vertical slice
- Intent classification.
- Topic extraction.
- Candidate clustering.
- Theme detail.
- Evidence linking.
- Human correction.

Exit: useful clusters can be inspected and corrected.

### M3 — Comparison and reporting
- Compare products.
- Calculate denominators.
- Show time window.
- Create opportunity brief.
- Export Markdown/CSV.

Exit: PM completes a realistic competitor investigation.

### M4 — Beta hardening
- Error handling.
- Performance.
- Security.
- Accessibility.
- Evaluation benchmark.
- User testing.
- Deployment and backup.

Exit: limited beta ready.

## 3. Prioritisation

Use MoSCoW for release scope:
- Must: project, CSV, provenance, inbox, analysis baseline, evidence, compare, export.
- Should: public review connector, saved filters, manual theme editing.
- Could: translation, changelog, alerts.
- Won't now: teams, billing, full OST, integrations, autonomous agents.

## 4. Example epics

| Epic | Outcome | Dependencies |
|---|---|---|
| E1 Project foundation | User can define investigation | DB/API |
| E2 Source ingestion | Records arrive reliably | Connector contract |
| E3 Signal inbox | User can explore records | Canonical schema |
| E4 Intelligence pipeline | Candidate themes generated | Data quality |
| E5 Evidence explorer | Claims trace to records | Evidence model |
| E6 Competitor comparison | Cross-product patterns visible | Product mapping |
| E7 Opportunity brief | Findings become actionable | Themes/evidence |
| E8 Export | Findings can be shared | Report schema |
| E9 Reliability | Imports recover safely | Job lifecycle |

## 5. Definition of Ready

A backlog item is ready when:
- User/problem is stated.
- Acceptance criteria are testable.
- Design states are available.
- Data/API dependencies are known.
- Failure and empty states are considered.
- Security/privacy implications are reviewed.

## 6. Definition of Done

- Code reviewed.
- Tests pass.
- Telemetry added where needed.
- Accessibility checked.
- Errors handled.
- Documentation updated.
- No secrets committed.
- Feature works with realistic data.
- Acceptance criteria verified.


---

# DOCUMENT: 16_GO_TO_MARKET_AND_LAUNCH_PLAN.md

# 16 — Go-to-Market and Launch Plan

## 1. GTM objective

Find a narrow user segment that experiences the problem frequently, recruit design partners, validate repeat use and learn whether the product should remain an open-source portfolio tool or become a hosted product.

## 2. Initial ICP hypothesis

- Product managers and founders at small digital/mobile product teams.
- Conduct competitor research at least monthly.
- Work with products that have meaningful public review volume.
- Currently use spreadsheets, app stores, manual research and generic AI tools.
- Need evidence they can show to a founder, designer or engineering lead.

Do not assume this ICP is validated.

## 3. Positioning

**Headline hypothesis:** “Find the customer problems hiding across competitor reviews.”

**Supporting statement:** “Compare user feedback across products, trace every insight to its source, and turn recurring problems into research opportunities.”

Avoid unsupported claims such as “find product-market fit”, “predict demand” or “replace product research”.

## 4. Message pillars

1. Less manual review reading.
2. Patterns across competing products.
3. Original evidence behind every insight.
4. Clear limitations and confidence.
5. PM-ready opportunity briefs.

## 5. Launch stages

### Stage A — Private discovery
- 8–12 user interviews.
- 3 concierge reports.
- Landing page with one clear use case.
- Recruit 5 design partners.

### Stage B — Closed prototype
- Give partners access to CSV workflow.
- Observe real tasks.
- Track activation, evidence inspection and repeat use.
- Collect examples of misleading analysis.
- Fix source and trust problems before adding features.

### Stage C — Public beta
- Publish demo dataset and reproducible analysis.
- Publish architecture and data-source limitations.
- Share build-in-public updates.
- Launch on relevant PM/product communities where self-promotion is permitted.
- Publish a technical case study showing evidence traceability.

### Stage D — Retention validation
- Weekly/fortnightly research workflow.
- Ask users to repeat a real investigation.
- Measure return usage and report sharing.
- Test pricing only after repeat value is demonstrated.

## 6. Channels

- LinkedIn: PM workflow demos, teardown reports, build notes.
- Product management communities: educational examples, not spam.
- GitHub: open-source core or reproducible demo if licence and support model permit.
- Product Hunt: launch only after onboarding and retention are ready.
- Direct outreach: PMs at mobile-first startups.
- SEO: practical guides such as “how to analyse competitor app reviews” and “how to compare user complaints across apps”.

## 7. Content strategy

- Public competitor teardown using a clearly dated sample.
- “What changed in these app reviews over 90 days?” with caveats.
- Evidence-led opportunity report template.
- Tutorial: CSV-to-opportunity workflow.
- Technical article: why sentiment score is not customer demand.
- Build log: handling missing dates, duplicates and source limitations.

## 8. Pricing experiments

Do not publish fixed pricing before testing.
Test:
- Free manual import.
- Free limited project.
- Paid recurring monitoring.
- Paid larger datasets/export/team sharing.

Use a behavioural test such as paid pilot, preorder or actual conversion, not only “would you pay?” interviews.

## 9. Launch metrics

- Qualified landing-page conversion.
- Prototype activation.
- Time to first useful insight.
- Percentage of users inspecting evidence.
- Repeat investigation rate.
- Number of design partners completing a second task.
- Report shares/exports.
- Paid pilot conversion if tested.

## 10. Launch readiness

- Stable onboarding.
- Demo project.
- Clear data-source policy.
- Privacy policy and terms.
- Support contact.
- Known limitations page.
- Bug reporting.
- Backup and incident process.
- No fabricated testimonials or unsupported performance claims.


---

# DOCUMENT: 17_OPERATIONS_AND_SUPPORT_HANDBOOK.md

# 17 — Operations and Support Handbook

## 1. Operational objectives

- Imports are observable and recoverable.
- Analysis jobs are reproducible.
- User data is backed up and deletable.
- Source failures do not silently corrupt results.
- Costs and resource use are visible.

## 2. Monitoring

Track:
- API availability and latency.
- Worker heartbeat.
- Job queue depth.
- Job age.
- Import success/partial/failure.
- Provider 429/403 rates.
- Analysis duration.
- Memory and CPU.
- Database size.
- Storage use.
- Export failures.

## 3. Job states

`queued → running → succeeded | partial | failed | cancelled`

Store stage-level status:
- validate
- fetch
- normalise
- persist
- analyse
- aggregate
- export

## 4. Incident severity

- Sev 1: data exposure, cross-tenant access, destructive data loss.
- Sev 2: core service unavailable or broad import/analysis failure.
- Sev 3: one connector or feature degraded.
- Sev 4: cosmetic or low-impact issue.

## 5. Incident response

1. Acknowledge and assign owner.
2. Stop harmful processing if needed.
3. Preserve logs and relevant job metadata.
4. Assess affected projects/users/data.
5. Mitigate and restore service.
6. Notify affected users where appropriate.
7. Verify data integrity.
8. Write post-incident review and prevention actions.

## 6. Backup and restore

- Define database backup schedule.
- Back up user-uploaded files.
- Encrypt backups where supported.
- Test restore regularly.
- Document RPO/RTO targets before hosted beta.
- Ensure deletion requests propagate to backups according to published retention policy.

## 7. Source connector maintenance

- Monitor upstream changes.
- Keep fixtures for known responses.
- Alert on schema drift.
- Disable connector if terms/access conditions change.
- Do not bypass access controls or blocks.
- Revalidate source limitations before marketing claims.

## 8. Support categories

- Import failed.
- App not found.
- Source returned no data.
- Data appears incomplete.
- Incorrect theme classification.
- Duplicate records.
- Export issue.
- Privacy/deletion request.
- Account/access issue (hosted mode).

## 9. Runbooks to create before beta

- Provider rate limited.
- Connector schema changed.
- Worker stuck.
- Database full.
- Failed migration.
- Corrupt import file.
- Suspected PII exposure.
- Data deletion request.
- Backup restore.


---

# DOCUMENT: 18_RISK_REGISTER_AND_DECISION_LOG.md

# 18 — Risk Register and Decision Log

## 1. Risk register

| ID | Risk | Likelihood | Impact | Mitigation / trigger |
|---|---|---:|---:|---|
| R1 | Public review endpoints change or block access | High | High | CSV fallback, connector health, source caveat |
| R2 | Dataset is not representative | High | High | Show denominator, source bias and coverage |
| R3 | AI clusters unrelated complaints | Medium | High | Human correction, benchmark, confidence gates |
| R4 | PMs use it once but do not return | Medium | High | Validate repeat workflow before adding monitoring |
| R5 | Incumbents already solve target workflow | High | High | Direct competitor tests and narrow wedge |
| R6 | Review content contains PII | Medium | High | Minimise, redact, retention controls |
| R7 | Repository licence/dependency unsuitable | Medium | High | Audit before reuse |
| R8 | Scope grows into full PM suite | High | High | Non-goals and release gates |
| R9 | Public data terms restrict use | Medium | High | Legal/terms review before connector launch |
| R10 | AI inference cost becomes unsustainable | Medium | Medium | Local baseline, batching, budgets |
| R11 | Trend comparisons are statistically misleading | Medium | High | Equal windows, denominators, minimum samples |
| R12 | User corrections are overwritten | Medium | High | Versioned annotations and immutable raw records |

## 2. Initial architecture decisions (proposed)

### ADR-001 — Modular monolith for R1
Decision: one API application and one worker process boundary.
Reason: reduce deployment and debugging overhead.
Revisit when job throughput or team ownership requires separation.

### ADR-002 — SQLite local prototype, PostgreSQL hosted
Decision: SQLite for local proof; PostgreSQL for hosted concurrent use.
Reason: avoid premature managed infrastructure.
Revisit if local-first distribution becomes the core product.

### ADR-003 — CSV is a first-class source
Decision: CSV import is mandatory even if public connectors exist.
Reason: dependable user-controlled input and graceful fallback.

### ADR-004 — Preserve raw evidence
Decision: raw signal content and provenance are immutable; analysis is versioned.
Reason: reproducibility and auditability.

### ADR-005 — Human review for opportunity claims
Decision: model-generated insights are candidates, not validated facts.
Reason: avoid false certainty.

## 3. Decisions not yet approved

- Product name and brand.
- Exact target segment.
- Local-first versus hosted beta.
- Public review connector default status.
- External LLM provider.
- Maximum project size.
- Authentication provider.
- Commercial licensing and hosting model.
- Pricing.
- Whether public source data may be retained and redistributed.


---

# DOCUMENT: 19_TRACEABILITY_AND_OPEN_QUESTIONS.md

# 19 — Traceability Matrix and Open Questions

## 1. Discovery-to-delivery traceability

| Discovery need | Product capability | PRD requirement | Design surface | Validation |
|---|---|---|---|---|
| Reduce manual collection | Source ingestion + CSV | FR-003–006 | Import flow | Import task completion |
| Find patterns | Classification + clustering | FR-009–012 | Theme detail | Human usefulness rating |
| Verify findings | Evidence lineage | FR-008, FR-013 | Signal/theme detail | Evidence correctness |
| Compare competitors | Cross-product comparison | FR-012 | Comparison matrix | Interpretation test |
| Share findings | Opportunity brief/export | FR-013–014 | Brief/report | Export use |
| Monitor changes | Later monitoring | FR-016–017 | Release/alert screens | Repeat use |

## 2. Open questions — product

1. Which segment has the strongest repeated pain: mobile PMs, SaaS PMs or founders?
2. Which category should be used for first demo data?
3. Does competitor research happen weekly, monthly or only around launches?
4. What does the user currently do with the result?
5. Is a report enough, or is continuous monitoring essential?
6. Which competitor products are used today?
7. What would make the PM distrust the result?

## 3. Open questions — data

1. Which sources can be used reliably and lawfully for the intended purpose?
2. What is the actual collection coverage by app and date range?
3. Can the product obtain enough historical data for meaningful trends?
4. How should language and translation be handled?
5. Which fields are consistently available?
6. What is the retention/redistribution position for each source?
7. How are app updates and review edits represented?

## 4. Open questions — architecture

1. Is the first deployment local-first or hosted?
2. What is the target hardware for local ML?
3. Is external model inference acceptable for uploaded data?
4. What dataset size should the prototype support?
5. Is PostgreSQL needed before multi-user mode?
6. Which candidate repository survives code and license audit?
7. Is Cloudflare a requirement or a preference?

## 5. Open questions — GTM

1. Is the product a portfolio project, open-source tool or commercial SaaS?
2. Who is the economic buyer?
3. What is the strongest acquisition channel?
4. What is the recurring job that creates retention?
5. Which feature would justify payment?
6. What evidence would prove willingness to pay?

## 6. Go/no-go gates

### Gate 1 — Problem
At least five interviewees describe a repeated, costly competitor-feedback workflow.

### Gate 2 — Data
A connector or CSV flow can produce a useful, transparent dataset without violating access constraints.

### Gate 3 — Intelligence
Users find candidate themes useful and can verify them from evidence.

### Gate 4 — Workflow
A PM completes a realistic investigation faster or with better evidence than their current workflow.

### Gate 5 — Retention
At least three design partners return for a second real task within the pilot period.

If a gate fails, narrow or change the workflow before adding more features.


---

# DOCUMENT: 20_SOURCE_REGISTER_AND_RESEARCH_CAVEATS.md

# 20 — Source Register and Research Caveats

**Research snapshot:** 12 December 2026. Web pages and repository states can change.

## 1. Repository foundations reviewed

### Opportunity Radar
URL: https://github.com/Code-with-Beto/opportunity-radar  
Observed repository README describes:
- Local-first app-review opportunity analysis.
- React + TypeScript dashboard.
- SQLite for private local workflows.
- Aggregate-only public snapshot.
- Deterministic ranking and privacy screening.
- MIT source license; dataset license separately stated as CC BY-SA 4.0.
- Public demo can run without API key or raw review dataset.

Caveat: repository activity, code quality, tests and license file must be rechecked at the exact commit before reuse. Aggregate public dataset license is distinct from code license.

### Discovery Lens
URL: https://github.com/Lookus22/discovery-lens  
Observed README describes:
- Streamlit qualitative research app.
- Uploads interviews, reviews, tickets and usability notes.
- Embedding/clustering pipeline and evidence-backed OST.
- CPU-only execution, no database/auth.
- MIT license.
- Small public adoption at time checked (3 stars, 3 forks, 157 commits in retrieved repository page).

Caveat: it is a capstone prototype, not a production-ready SaaS foundation. The README acknowledges proxy limitations in its ODI-style scoring.

### app-reviews
URL: https://github.com/0xfirattamur/app-reviews  
Observed README describes:
- Typed Python clients for Google Play and Apple App Store reviews.
- Public unauthenticated sources and credentialled official APIs.
- Resumable cursors, rate limiting, partial failure reporting.
- MIT license.
- Public endpoints are unofficial and may change.
- Official APIs are limited to apps controlled by the credential holder; Google Play Developer API has a recent-review limitation described in the README.
- Apple RSS exposes a limited recent-review window per storefront.

Caveat: this is a candidate connector library, not a guarantee of stable collection. Test actual target apps, countries/storefronts and current terms.

### ReviewScope
URL: https://github.com/AriBhuiya/ReviewScope  
Observed README describes:
- React/Vite frontend.
- Go/Gin API.
- Python scraper and NLP engine.
- FastAPI job queue and MongoDB.
- Docker Compose deployment.
- Google Play scraper; Apple support described as stubbed.

Caveat: repository contains a license file, but license terms, maintenance, dependency vulnerabilities and deployment fit must be audited before reuse. Its multi-service setup is likely excessive for the initial product.

### LogChimp
URL: https://github.com/LogChimp/LogChimp  
Category: open-source feedback board and roadmap alternative.

Caveat: not a core analytics foundation for PM Signal's proposed first wedge. Verify current repository state, license and dependencies before reuse.

## 2. Platform/data references

### Google Play Developer API — reviews
https://developers.google.com/android-publisher/api-ref/rest/v3/reviews  
Official documentation. Authenticated API access is for apps managed by the developer account; it should not be assumed to provide arbitrary competitor reviews.

### App Store Connect API — customer reviews
https://developer.apple.com/documentation/appstoreconnectapi/customer-reviews  
Official documentation. Access is tied to the developer's apps and credentials.

### Hacker News API
https://github.com/HackerNews/API  
Official API documentation. Candidate later source for public developer/product discussions.

### GitHub REST API — issues
https://docs.github.com/en/rest/issues/issues  
Official API documentation. Candidate later source for developer-tool feedback and issue tracking.

### GitHub REST API — rate limits
https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api  
Official rate-limit documentation. Limits depend on authentication and endpoint context; recheck current rules during implementation.

## 3. Competitive product references

- Productboard: https://www.productboard.com/
- Enterpret: https://www.enterpret.com/
- Dovetail: https://dovetail.com/
- Canny: https://canny.io/
- AppFollow: https://appfollow.io/

This pack does not claim a current feature-by-feature or price comparison of these vendors. Their products and plan entitlements change. A direct hands-on audit is still required.

## 4. Research limitations

- Repository README claims have not been independently reproduced in this document-generation step.
- No code has been cloned, built, tested or security-scanned as part of this pack.
- No customer interviews have been conducted.
- No willingness-to-pay evidence has been collected.
- Public data coverage has not been measured across a representative app sample.
- Source access and platform terms require current review.
- Competitor feature comparisons are category-level hypotheses, not a complete vendor audit.

## 5. Evidence handling convention

In future research documents, label each statement:
- `FACT` — direct source evidence.
- `OBSERVATION` — observed behaviour from a test or interview.
- `HYPOTHESIS` — not yet validated.
- `DECISION` — explicitly approved direction.
- `OPEN` — unresolved question.

Record source URL, access date, relevant excerpt/summary and confidence.
