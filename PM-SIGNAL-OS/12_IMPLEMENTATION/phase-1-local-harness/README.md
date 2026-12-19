# Phase 1 Local Feasibility Harness

This is an executable, no-spend **feasibility harness**, not PM Signal OS and not a deployment target. It proves a deliberately narrow deterministic path using synthetic/authorised CSV text supplied in-memory by a caller.

## What it exercises

- Reject unknown-rights sources before parsing.
- Bound input size, row count, field size and supported column mappings.
- Parse CSV without file-system access, network access, dynamic code execution or model inference.
- Preserve source provenance; surface invalid rows; deduplicate conservatively; support idempotent re-run via supplied dedup keys.
- Reserve a budget before import and pause without creating records when unavailable.
- Produce deterministic classification, evidence counts, correction history and Markdown export without rendering untrusted source text as HTML.
- Exercise in-memory workspace-scoped reads/claims, deletion-triggered stale-claim marking and a bounded idempotent job-state machine.

## Explicitly not proven

Cloudflare deployment/D1 behavior, authentication, real tenant persistence, browser uploads, live connectors, customer-data rights, PII redaction, model quality, clustering quality, accessibility, or production security controls. The in-memory store/ledger proves contracts only and is not a database or recovery solution.

## Commands

```powershell
npm install
npm run check
```

The test fixtures are synthetic. Do not add customer data, credentials, URLs to fetch, or paid-service configuration to this harness.
