# Active Batch: R1-B28 - Cloudflare-hosted Project Foundation

Status: IN PROGRESS
Release: R1  
Requirements: `FR-001`, `FR-002`, `M01`; partial synthetic schema evidence only.

## Outcome

`12_IMPLEMENTATION/cloudflare-r1-foundation/` provides a candidate shared-workspace schema and internal role-checked project service. Eight schema tests and seven service tests pass against SQLite, recorded as `TE-P3-002/003`. They are not live D1 tests, a verified identity adapter, HTTP authorization, a job executor or a hosted workflow.

ADR-009/010 select Cloudflare hosting, multi-user workspaces and bounded concurrency. Read-only discovery found existing PM Intelligence resources, but their relationship to this project is unconfirmed and billing scope is missing; do not change them or assume no-cost operation. The user's meaning of “MCB” remains to be clarified.

## Next batch

Continue R1-B28: integrate verified identity and HTTP authorization, implement bounded job execution, confirm the intended Cloudflare target and plan, then execute isolated synthetic D1 tests when safe and authorized. Preserve the existing deployment and avoid unnecessary apps.
