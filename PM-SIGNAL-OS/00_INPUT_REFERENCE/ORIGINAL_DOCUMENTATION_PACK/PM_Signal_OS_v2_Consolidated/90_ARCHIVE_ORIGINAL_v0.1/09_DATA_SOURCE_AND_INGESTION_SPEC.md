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
