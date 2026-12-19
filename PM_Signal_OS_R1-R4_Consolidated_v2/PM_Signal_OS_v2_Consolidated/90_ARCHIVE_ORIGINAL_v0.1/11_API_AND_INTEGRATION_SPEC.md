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
