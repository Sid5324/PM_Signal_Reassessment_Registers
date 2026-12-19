# Resource Budget Register

Status: PARTIAL. This is a no-spend planning guardrail, not account telemetry. No Cloudflare account, paid API or production service was accessed during Phase 0.

| Resource | Current documented free allowance | Proposed internal ceiling | Phase 0 decision | Source |
|---|---:|---:|---|---|
| Workers | 100,000 requests/day; 10 ms CPU/request | 20,000 requests/day; reject CPU-heavy work | Thin API/UI only; no heavy parsing/ML | [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/) |
| D1 | 5m reads/day; 100k writes/day; 5 GB | 1m reads/day; 20k writes/day | Candidate canonical store; verify indexes/read profile | [D1 pricing](https://developers.cloudflare.com/d1/platform/pricing/) |
| Queues | 10k operations/day; 24h retention | 2k operations/day | Optional; durable job ledger remains required | [Queues pricing](https://developers.cloudflare.com/queues/platform/pricing/) |
| Workflows | 3k steps/day; 1 GB-month; Worker CPU limit applies | 0 until smoke test | Conditional only; no R1 dependency | [Workflows pricing](https://developers.cloudflare.com/workflows/reference/pricing/) |
| Durable Objects | 100k requests/day; 13k GB-s/day; SQLite storage | 0 until smoke test | Optional; avoid persistent active objects | [Durable Objects pricing](https://developers.cloudflare.com/durable-objects/platform/pricing/) |
| Workers AI | 10k neurons/day | 6k neurons/day | Optional; reserve before use and fall back deterministically | [Workers AI pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/) |
| Browser Run | 10 minutes/day; 3 concurrent browsers | 5 minutes/day | Optional/manual low-volume assistance only | [Browser Run pricing](https://developers.cloudflare.com/browser-run/pricing/) |
| R2 | 10 GB-month; 1m Class A and 10m Class B operations/month | 0 until smoke test | Optional capped attachments; not a mandatory R1 dependency | [R2 pricing](https://developers.cloudflare.com/r2/pricing/) |
| External model APIs | No budget authorised | 0 | Prohibited unless the user explicitly approves spend/provider | User constraint |

## Enforcement requirements

Every expensive job must reserve per-workspace and per-user capacity before execution, record actual requests/reads/writes/operations/tokens/retries after execution, and fail closed when usage is missing or uncertain. Persist `paused_budget` state with a manual/deterministic alternative. Never enable automatic paid overages.

The official figures were reviewed read-only on 2026-12-18 and must be rechecked immediately before deployment. Actual account eligibility, dashboard metering and service compatibility are NOT TESTED.
