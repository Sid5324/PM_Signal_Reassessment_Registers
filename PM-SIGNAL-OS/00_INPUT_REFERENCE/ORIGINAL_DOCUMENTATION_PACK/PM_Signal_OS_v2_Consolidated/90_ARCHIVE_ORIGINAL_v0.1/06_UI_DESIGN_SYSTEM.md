# 06 — UI Design System

## 1. Visual direction

A calm, analytical workspace. It should feel like a research instrument, not a noisy growth dashboard.

Principles:
- Dense enough for research, not cramped.
- Strong hierarchy between overview, evidence and metadata.
- Neutral surfaces; restrained accent colour.
- Charts support decisions and always show sample context.
- Consistent spacing and typography.
- Light and dark themes only if both can be tested properly.

## 2. Design tokens (initial proposal)

Use semantic tokens rather than hard-coded component colours.

### Colour roles
- `surface.canvas`
- `surface.panel`
- `surface.elevated`
- `text.primary`
- `text.secondary`
- `text.muted`
- `border.default`
- `border.strong`
- `accent.primary`
- `status.success`
- `status.warning`
- `status.danger`
- `status.info`

Do not use colour alone to represent confidence, severity or sentiment. Pair colour with text/icon/shape.

### Typography
- Display: product title and page heading.
- Heading: section and panel titles.
- Body: primary reading text.
- Label: filters and metadata.
- Caption: provenance and helper text.
- Monospace: identifiers, package names, source IDs and technical metadata.

### Spacing
Adopt a consistent 4px base scale:
4, 8, 12, 16, 20, 24, 32, 40, 48.

### Radius
- Small controls: 6px.
- Cards/panels: 10px.
- Dialogs: 14px.
- Pills: full radius.

## 3. Component inventory

### Navigation
- App sidebar.
- Project switcher.
- Breadcrumbs.
- Tabs.
- Page header.

### Data controls
- Search input.
- Multi-select filter.
- Date range.
- Sort menu.
- Saved view.
- Column visibility.
- Pagination.

### Research components
- Signal row/card.
- Source badge.
- Product badge.
- Theme chip.
- Evidence quote.
- Evidence provenance block.
- Confidence/quality indicator.
- Counter-evidence panel.
- Opportunity card.
- Comparison matrix.
- Trend chart.
- Import preview.

### System feedback
- Toast.
- Inline validation.
- Empty state.
- Loading skeleton.
- Job progress.
- Partial failure banner.
- Coverage warning.
- Confirmation dialog.

## 4. Data visualisation rules

- Always show date range.
- Always show sample size.
- Avoid dual axes unless essential.
- Use rates and counts together when comparing products with different review volumes.
- Do not compare raw counts as if product populations were equal.
- Show missing data as missing, not zero.
- Provide a table alternative.
- Avoid decorative charts without a decision question.

## 5. Design deliverables

Before implementation:
- Sitemap.
- User flow diagrams.
- Low-fidelity wireframes for core journeys.
- High-fidelity screens for Overview, Inbox, Theme Detail, Comparison and Opportunity Brief.
- Component library.
- Responsive layouts.
- Empty/loading/error states.
- Accessibility review.
- Clickable prototype.
- Design QA checklist.

## 6. Responsive behaviour

Desktop is the primary target for research-heavy tables.
Tablet: collapse sidebar and use horizontally scrollable comparison tables.
Mobile: support viewing reports and evidence; complex multi-product comparison may be read-only or simplified.

## 7. Design QA checklist

- [ ] Every page has a clear primary action.
- [ ] Filters are understandable and removable.
- [ ] Table columns remain readable.
- [ ] Long source text has a clear expansion pattern.
- [ ] Empty states provide a next step.
- [ ] Error states do not lose user work.
- [ ] Focus order is logical.
- [ ] Contrast and keyboard use are tested.
- [ ] Charts have accessible equivalents.
- [ ] No chart implies certainty beyond data quality.
