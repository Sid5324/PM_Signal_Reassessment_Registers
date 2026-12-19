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
