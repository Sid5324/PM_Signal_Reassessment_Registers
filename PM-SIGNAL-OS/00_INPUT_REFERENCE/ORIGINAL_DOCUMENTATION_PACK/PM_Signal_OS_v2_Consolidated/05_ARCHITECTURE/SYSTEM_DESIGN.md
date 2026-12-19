# System design — proposed Cloudflare-native modular monolith
```mermaid
flowchart TD
UI[React TypeScript UI] --> API[Hono Worker API and auth]
API --> DOMAIN[Domain modules and shared engines]
DOMAIN --> D1[(D1 canonical data + FTS)]
DOMAIN --> Q[Queues and Workflows]
Q --> AD[Source adapters and model gateway]
Q --> D1
DOMAIN --> STORE[Optional R2 or capped text storage]
CRON[Cron] --> Q
DOMAIN --> DO[Optional Durable Objects]
```
Eight shared engines: Product Context, Evidence, Intelligence, Decision, AI Evaluation, Agent Orchestration, Learning, Governance/Budget. Use typed module boundaries, not eight deployed servers.

Flow: evidence → claim → problem → opportunity → hypothesis → alternative → requirement → evaluation → decision → initiative → release → outcome → learning. Context stores references to canonical versioned records rather than copying private data into unrestricted memory.

API authenticates then authorises workspace and object; domain validates input; write canonical record and job ledger; enqueue idempotently; worker checks permissions and budget again; execute bounded step; persist result and state; UI polls or subscribes. Reconciliation repairs enqueue failures.

Job states: pending → running → awaiting_approval / paused_budget / retry_wait → succeeded / failed / cancelled. Side-effecting steps require unique operation keys and provider reconciliation; do not retry ambiguous writes blindly.

Architecture candidates: React/Vite, Hono, D1/Drizzle, Better Auth, Zod, Workers, Queues, Workflows, Cron, optional DO/R2, AI SDK. All require compatibility tests. No mandatory Python, Docker, VPS, Redis or PostgreSQL.

Deployment sequence: build/test → migrations on isolated test DB → smoke test → security and budget checks → explicit production approval → release and rollback evidence. Actual infrastructure not deployed in this turn.
