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
