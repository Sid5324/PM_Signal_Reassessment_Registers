# ADR-010: Shared workspaces and bounded concurrency

Status: SELECTED by project owner on 2026-12-19; implementation incomplete. Extends ADR-009 and supersedes the earlier assumption that R1 could defer multi-user access.

## Product direction

The hosted product must support multiple authenticated users working in shared, isolated workspaces, and protect simultaneous work from silent overwrites. Plan for multiple jobs to run concurrently with explicit safeguards; the exact meaning of the user's term “MCB” and their intended job scope remain to be clarified. This direction does not make every later-release collaboration feature complete or change the source requirement IDs.

Use one coherent Cloudflare-hosted application where practical; do not create an app per user, workspace, feature or job. Reuse of the existing PM Intelligence deployment depends on confirming its purpose and compatibility. Do not rely on a client-supplied user ID, workspace ID, role or an unverified identity header for authorization.

## Workspace boundary

- A verified server-side identity has membership in zero or more workspaces. A workspace contains projects; each project and child record remains scoped to its workspace.
- Candidate roles are owner, editor and viewer. Membership creation, revocation and role changes require a verified owner; preserve at least one active owner by an atomic, tested server-side operation. Owners manage workspace membership, editors can modify project work, and viewers have read-only access. All actions, exports, jobs and downloads need explicit authorization rules.
- Server handlers must authorize every read and write, including background jobs at execution time where appropriate. No access is granted merely by knowing an identifier. Use bound query parameters, explicit membership checks and negative tests for cross-workspace, revoked and insufficient-role requests.
- The development foundation now includes a private-pilot Cloudflare Access assertion adapter, workspace/member/project APIs and workspace-scoped SQL. They are tested with synthetic signed assertions and SQLite, not live Access or D1. There is no verified invitation/consent or account re-linking workflow, enforced database row-level security, production identity provisioning or complete membership lifecycle. SQL constraints cannot themselves enforce end-user authorization.

## Simultaneous work and jobs

- For each mutable project, return a revision; update with an atomic guarded statement that checks the expected revision and actor's active membership, then increments the revision. A stale edit must result in an explicit conflict and offer refresh/merge rather than silently overwriting another change. Apply a comparable strategy to other independently editable entities.
- Use explicit job states, idempotency keys, bounded attempts, timeout/lease recovery, cancellation and visible failure/budget states. A durable mechanism and atomic claim/reservation are needed for multi-worker concurrency; an in-memory counter or a read followed by an unguarded update is insufficient.
- Enforce limits at account, workspace and operation levels, including any third-party usage. Never assume a queue concurrency setting alone enforces a per-workspace or cost limit. Pause or reject work before unauthorized spend; billing visibility and controls are still unresolved.
- Cloudflare Queues is a candidate, not an adopted dependency: it supports configurable consumer concurrency and at-least-once delivery, so handlers must tolerate duplicates. Its plan, usage and integration with the existing deployment remain unverified. [Concurrency](https://developers.cloudflare.com/queues/configuration/consumer-concurrency/); [delivery guarantees](https://developers.cloudflare.com/queues/reference/delivery-guarantees/). D1 documents guarded atomic updates for claim-like transitions: [D1 query patterns](https://developers.cloudflare.com/d1/best-practices/query-d1/).

## Acceptance evidence still required

Test real authentication and session lifecycle, workspace membership administration, invitations and revocation, all role and cross-workspace denial paths, concurrent edits and retries against a controlled D1 runtime, parallel job claims, duplicate delivery, cancellation, crash recovery, quota exhaustion, cost controls, auditability and deletion. Synthetic local SQLite tests are preliminary checks, not a hosted or production security proof.
