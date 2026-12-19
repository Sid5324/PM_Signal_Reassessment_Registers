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
