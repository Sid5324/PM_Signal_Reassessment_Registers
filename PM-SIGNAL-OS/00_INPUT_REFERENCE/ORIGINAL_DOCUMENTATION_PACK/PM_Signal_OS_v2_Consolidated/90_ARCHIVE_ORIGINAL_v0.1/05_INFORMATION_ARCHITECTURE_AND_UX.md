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
