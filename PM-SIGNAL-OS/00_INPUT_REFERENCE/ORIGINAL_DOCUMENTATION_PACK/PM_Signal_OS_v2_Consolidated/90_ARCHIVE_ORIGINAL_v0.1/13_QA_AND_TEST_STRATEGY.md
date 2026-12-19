# 13 — Quality Assurance and Test Strategy

## 1. Test layers

### Unit
- Normalisation.
- Canonical schema validation.
- Deduplication.
- Date handling.
- Rate calculations.
- Scoring components.
- Permission checks.
- Export generation.

### Integration
- Connector fixtures.
- Database transactions.
- Job lifecycle.
- Retry and cursor resume.
- Analysis pipeline.
- File upload and parsing.

### End-to-end
- Create project.
- Add products.
- Import CSV.
- Inspect signals.
- Run analysis.
- Correct a theme.
- Create opportunity.
- Export report.

### Security
- Cross-project access.
- Malicious file handling.
- SSRF attempts.
- Prompt injection in source records.
- Secret exposure.
- Rate-limit bypass.
- XSS in imported text.

### AI evaluation
- Labelled test set.
- Classification precision/recall.
- Cluster coherence.
- Evidence citation validity.
- Contradictory evidence handling.
- Hallucination tests.
- Regression tests by model/prompt version.

## 2. Critical test cases

- Empty dataset.
- One-record dataset.
- Duplicate import.
- Same text from different products.
- Missing publication date.
- Different timezone formats.
- Non-English reviews.
- Emoji and unusual Unicode.
- HTML/script in review body.
- Provider returns partial pages.
- Provider changes response schema.
- 429 and Retry-After.
- Network timeout.
- Invalid CSV header.
- Huge CSV.
- Malformed PDF.
- Analysis job crashes midway.
- User edits cluster during analysis.
- Export after source deletion.

## 3. Quality gates

A release cannot pass if:
- Original evidence is lost.
- An insight has no source lineage.
- Cross-project data can be accessed.
- Partial import is shown as complete.
- Counts do not reconcile with stored records.
- Export includes private identifiers unexpectedly.
- A model output can crash the pipeline without a recoverable error state.

## 4. Manual usability test

Participants should complete the six core tasks in the UX specification. Capture:
- Completion.
- Time.
- Wrong turns.
- Need for help.
- Evidence verification behaviour.
- Trust rating.
- Perceived usefulness.
- Whether they would repeat the workflow.

## 5. Release checklist

- [ ] Automated tests pass.
- [ ] Migrations tested on clean and existing DB.
- [ ] Backup and restore tested.
- [ ] Source connectors tested with fixtures.
- [ ] Provider limitations visible.
- [ ] AI benchmark run and compared to baseline.
- [ ] Security checks completed.
- [ ] Accessibility smoke test completed.
- [ ] Error/empty/loading states reviewed.
- [ ] Documentation and changelog updated.
