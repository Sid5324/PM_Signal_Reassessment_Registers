# Active Batch: R1-B28 - Cloudflare-hosted Project Foundation

Status: IN PROGRESS
Release: R1  
Requirements: `FR-001`, `FR-002`, `M01`; partial synthetic schema evidence only.

## Outcome

`12_IMPLEMENTATION/cloudflare-r1-foundation/` provides a private-pilot Access assertion adapter, workspace/member/project/product APIs, product retry receipts, and a synthetic-only job ledger with recovery. Synthetic SQLite tests are recorded as `TE-P3-005/006/007/009/010`. They are not live Access/D1 tests, a real job executor, spending controls or a hosted release.

ADR-009/010 select Cloudflare hosting, multi-user workspaces and bounded concurrency. Read-only discovery found existing PM Intelligence resources, but their relationship to this project is unconfirmed and billing scope is missing; do not change them or assume no-cost operation. The user's meaning of “MCB” remains to be clarified.

## Next batch

Continue R1-B28: design receipt retention/deletion, implement request/usage controls, invitation and identity re-linking, and safe real-job dispatch/recovery. Confirm the intended Cloudflare target and plan, then execute isolated synthetic D1/Access tests when safe and authorized. Preserve the existing deployment and avoid unnecessary apps.
