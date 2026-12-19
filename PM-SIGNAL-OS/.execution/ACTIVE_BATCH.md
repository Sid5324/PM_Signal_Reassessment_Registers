# Active Batch: R1-B28 - Cloudflare-hosted Project Foundation

Status: IN PROGRESS
Release: R1  
Requirements: `FR-001`, `FR-002`, `M01`; partial synthetic schema evidence only.

## Outcome

`12_IMPLEMENTATION/cloudflare-r1-foundation/` provides a candidate shared-workspace and project schema with eight passing synthetic SQLite tests including simultaneous guarded writes, recorded as `TE-P3-002`. It is not a live D1 test, authentication, authorization, a job executor or an implemented hosted workflow.

ADR-009/010 select Cloudflare hosting, multi-user workspaces and bounded concurrency. Read-only discovery found existing PM Intelligence resources, but their relationship to this project is unconfirmed and billing scope is missing; do not change them or assume no-cost operation. The user's meaning of “MCB” remains to be clarified.

## Next batch

Continue R1-B28: confirm the intended Cloudflare target and plan; build authenticated, workspace-scoped server-side project operations and bounded job execution, then execute isolated synthetic D1 tests when safe and authorized. Preserve the existing deployment and avoid unnecessary apps.
