# Operations and zero-spend plan
Prior research documented free-plan allowances (recheck current official docs before deployment): Workers 100k requests/day, D1 5m rows read and 100k written/day, 5GB total; Queues 10k operations/day and 24h free retention; Workers AI 10k neurons/day; Browser Run 10min/day. Workflows/DO limits account-dependent. R2 optional and billing eligibility unverified.

Proposed internal caps: 20k requests, 1m reads, 20k writes, 2k queue operations, 6k neurons, 5 browser minutes/day. Account-wide usage and retries count; queue operations are not jobs. Reserve capacity atomically before work, reconcile actual usage; fail closed if uncertain.

Fallback: deterministic classification/manual review, FTS instead of embeddings, static fetch/manual import instead of browser, persisted jobs instead of lost queue, capped text storage instead of R2. Never automatically enable paid overages.

Runbook: source failure → mark stale and show reason; model failure → approved fallback or pause; quota exhaustion → pause/resume after allowance; queue expiry → reconcile durable ledger; security incident → revoke access, preserve restricted audit, investigate and notify as appropriate; migration failure → stop, restore verified backup or rollback compatible version. Test restore before relying on backups.

Sources retained from earlier research: https://developers.cloudflare.com/workers/platform/pricing/ ; https://developers.cloudflare.com/d1/platform/pricing/ ; https://developers.cloudflare.com/queues/platform/pricing/ ; https://developers.cloudflare.com/workers-ai/platform/pricing/ . No new quota verification or deployment in this turn.
