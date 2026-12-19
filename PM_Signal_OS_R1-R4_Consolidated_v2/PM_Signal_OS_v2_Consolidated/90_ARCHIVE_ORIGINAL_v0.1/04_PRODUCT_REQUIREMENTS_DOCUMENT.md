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
