# 10 — AI and Intelligence Specification

## 1. Product rule

AI proposes classifications and synthesis. Deterministic code calculates counts, rates, denominators, time windows and ranking inputs. Humans can correct the outputs.

Never use an LLM to invent source quotes, dates, counts, competitor features or causal explanations.

## 2. Processing pipeline

1. Language detection.
2. Text normalisation with original preserved.
3. Spam/low-information detection.
4. Intent classification.
5. Product-area/topic classification.
6. Problem and desired-outcome extraction.
7. Embedding generation (optional).
8. Candidate clustering.
9. Theme naming and summary.
10. Evidence selection.
11. Trend aggregation.
12. Opportunity brief drafting.

Each stage records model/prompt/version, parameters, input IDs, output status and errors.

## 3. Initial taxonomy

### Intent
- complaint
- feature_request
- praise
- question
- comparison
- workaround
- bug_report
- other
- unknown

### Problem area
Configurable by product category. Starter examples:
- onboarding
- authentication
- payments
- search
- navigation
- performance
- reliability
- pricing
- notifications
- customer_support
- accessibility
- privacy
- integrations
- account_management

### Problem structure
- user context/situation
- intended goal
- obstacle
- consequence
- workaround
- desired outcome

Do not force extraction where evidence is insufficient.

## 4. Clustering strategy

R1 should compare a simple baseline with embedding-based clustering:
- TF-IDF / keyword baseline.
- Sentence embedding similarity.
- HDBSCAN or density clustering where dataset size supports it.
- Human merge/split and rename.

Do not assume that a single clustering algorithm works across short app reviews, long interviews and support tickets. Evaluate separately by source type.

## 5. Scoring framework

Do not call a proxy score “market demand” or “ODI score”.

Suggested transparent candidate-opportunity dimensions:
- `prevalence`: share of eligible records in a defined dataset.
- `product_spread`: number/share of selected products where observed.
- `severity_signal`: human-reviewed or model-assisted severity, with explanation.
- `trend_delta`: change in comparable time-window rate.
- `evidence_diversity`: number of distinct source types.
- `evidence_quality`: completeness and provenance quality.
- `confidence`: calibrated classification/cluster confidence.
- `contradiction_ratio`: share of reviewed evidence that challenges the theme.

A composite priority may be added only after user research and validation. Show components rather than hiding them in one number.

## 6. Statistical cautions

- Raw review volume is not user population.
- App-store reviewers are self-selected.
- Review volume differs by product size.
- A rise in count may reflect more downloads, a campaign or a collection change.
- Compare within-product rates and disclose denominators.
- Use equal-length time windows.
- Suppress or warn on small samples.
- Avoid causal claims from before/after comparisons.
- Country cannot be inferred when the provider does not supply it.
- A missing review is not evidence of satisfaction.

## 7. Evidence requirements

Every generated insight should contain:
- claim
- evidence IDs
- source URLs
- publication dates if known
- product IDs
- supporting/contradicting relationship
- extraction method
- model/pipeline version
- limitations

If there is no evidence, output “insufficient evidence” rather than a confident narrative.

## 8. Human-in-the-loop

Users can:
- accept/reject classification.
- edit problem statement.
- merge/split themes.
- change evidence relationship.
- mark an insight misleading.
- add notes.
- exclude a record.
- restore a previous version.

Keep user feedback distinct from raw source content.

## 9. Evaluation plan

Create a labelled benchmark:
- 300–500 records for initial evaluation if practical.
- Multiple product categories and languages.
- Two human annotators for a subset.
- Adjudication for disagreements.
- Train/test separation by product/time where possible.

Measure:
- Intent macro-F1.
- Topic macro-F1.
- Precision of problem clusters.
- Cluster purity / human usefulness.
- Evidence citation correctness.
- Hallucinated claim rate.
- User correction rate.
- Processing cost and latency.

Release gates should be based on task-specific thresholds agreed after baseline measurement, not arbitrary accuracy claims.

## 10. Prompt and model governance

- Version prompts.
- Keep model choice configurable.
- Store model identifier and inference date.
- Never include secrets in prompts.
- Minimise personal data.
- Redact PII before external inference.
- Use deterministic output schemas.
- Validate JSON and reject malformed output.
- Retry only safe transient errors.
- Provide a no-LLM or local baseline where feasible.
