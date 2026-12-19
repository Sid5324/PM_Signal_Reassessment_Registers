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
