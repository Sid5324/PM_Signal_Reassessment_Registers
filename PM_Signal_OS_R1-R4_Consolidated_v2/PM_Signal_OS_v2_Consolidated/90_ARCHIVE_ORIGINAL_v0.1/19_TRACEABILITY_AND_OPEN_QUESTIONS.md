# 19 — Traceability Matrix and Open Questions

## 1. Discovery-to-delivery traceability

| Discovery need | Product capability | PRD requirement | Design surface | Validation |
|---|---|---|---|---|
| Reduce manual collection | Source ingestion + CSV | FR-003–006 | Import flow | Import task completion |
| Find patterns | Classification + clustering | FR-009–012 | Theme detail | Human usefulness rating |
| Verify findings | Evidence lineage | FR-008, FR-013 | Signal/theme detail | Evidence correctness |
| Compare competitors | Cross-product comparison | FR-012 | Comparison matrix | Interpretation test |
| Share findings | Opportunity brief/export | FR-013–014 | Brief/report | Export use |
| Monitor changes | Later monitoring | FR-016–017 | Release/alert screens | Repeat use |

## 2. Open questions — product

1. Which segment has the strongest repeated pain: mobile PMs, SaaS PMs or founders?
2. Which category should be used for first demo data?
3. Does competitor research happen weekly, monthly or only around launches?
4. What does the user currently do with the result?
5. Is a report enough, or is continuous monitoring essential?
6. Which competitor products are used today?
7. What would make the PM distrust the result?

## 3. Open questions — data

1. Which sources can be used reliably and lawfully for the intended purpose?
2. What is the actual collection coverage by app and date range?
3. Can the product obtain enough historical data for meaningful trends?
4. How should language and translation be handled?
5. Which fields are consistently available?
6. What is the retention/redistribution position for each source?
7. How are app updates and review edits represented?

## 4. Open questions — architecture

1. Is the first deployment local-first or hosted?
2. What is the target hardware for local ML?
3. Is external model inference acceptable for uploaded data?
4. What dataset size should the prototype support?
5. Is PostgreSQL needed before multi-user mode?
6. Which candidate repository survives code and license audit?
7. Is Cloudflare a requirement or a preference?

## 5. Open questions — GTM

1. Is the product a portfolio project, open-source tool or commercial SaaS?
2. Who is the economic buyer?
3. What is the strongest acquisition channel?
4. What is the recurring job that creates retention?
5. Which feature would justify payment?
6. What evidence would prove willingness to pay?

## 6. Go/no-go gates

### Gate 1 — Problem
At least five interviewees describe a repeated, costly competitor-feedback workflow.

### Gate 2 — Data
A connector or CSV flow can produce a useful, transparent dataset without violating access constraints.

### Gate 3 — Intelligence
Users find candidate themes useful and can verify them from evidence.

### Gate 4 — Workflow
A PM completes a realistic investigation faster or with better evidence than their current workflow.

### Gate 5 — Retention
At least three design partners return for a second real task within the pilot period.

If a gate fails, narrow or change the workflow before adding more features.
