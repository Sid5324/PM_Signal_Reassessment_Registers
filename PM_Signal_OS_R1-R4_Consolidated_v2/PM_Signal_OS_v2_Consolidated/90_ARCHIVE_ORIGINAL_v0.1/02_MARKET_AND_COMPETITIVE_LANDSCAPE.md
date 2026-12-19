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
