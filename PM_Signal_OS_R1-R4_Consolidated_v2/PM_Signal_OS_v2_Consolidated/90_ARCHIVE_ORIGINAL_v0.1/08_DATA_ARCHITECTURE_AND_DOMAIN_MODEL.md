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
