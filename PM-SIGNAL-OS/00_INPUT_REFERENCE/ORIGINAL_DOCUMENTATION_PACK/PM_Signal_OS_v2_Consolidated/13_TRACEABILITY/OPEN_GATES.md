# Unresolved gates and precedence
Original 17 numbered FRs mapped in archived 02_original_prd_traceability.csv. Every M01–M36 mapped in master PRD and individual module brief. Original 22 documents preserved unchanged; exhaustive prose-level requirement reconciliation still open.

| Gate | Status | Evidence needed |
|---|---|---|
| Customer validation | NOT TESTED | Interview and prototype records |
| Competitor matrix | PARTIAL | Current workflow and feature/pricing evidence |
| Repo source and licences | BLOCKED/PARTIAL | Pinned source audit and build/test output |
| Connector rights/runtime | NOT TESTED | Permissions and actual collection fixtures |
| Cloudflare deployment | NOT TESTED | Test account smoke and quota evidence |
| Detailed design | PARTIAL | Wireframes and interaction tests |
| Physical DB/API | PARTIAL | Validated SQL migrations and OpenAPI |
| Release acceptance | NOT TESTED | Executed end-to-end tests |

Current archive is a consolidated baseline; no claim of production readiness. Decisions proposed without explicit approval: Cloudflare TypeScript modular monolith, 36 modules, six workspaces, eight engines, release order, AI PM primary audience, candidate repository dispositions and internal budget caps. Revalidate in execution.
