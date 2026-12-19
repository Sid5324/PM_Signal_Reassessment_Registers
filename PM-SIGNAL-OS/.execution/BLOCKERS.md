# Open Blockers and Decisions

| ID | Decision or missing evidence | Effect | Status |
|---|---|---|---|
| D-01 | Name the target user and primary task | Determines the validated R1 workflow and customer evidence | USER DECISION REQUIRED |
| D-02 | Confirm local-only versus Cloudflare-hosted, multi-workspace-ready production profile | Blocks persistence, authentication, schema and tenant implementation | USER DECISION REQUIRED |
| D-03 | Approve source-rights, retention, deletion/anonymisation, and PII policy for real data | Blocks authorised non-synthetic ingestion | USER DECISION REQUIRED |
| D-04 | Name product owner and release-acceptance authority | Blocks release sign-off | USER DECISION REQUIRED |
| E-01 | Customer/task validation | Product value and scope remain unvalidated | NOT TESTED |
| E-02 | File-level licences/security/build review for candidate repositories | Blocks code reuse/dependency adoption | PARTIAL |
| E-03 | Cloudflare account/quota/runtime evidence | Not needed for local proof; required before hosted claims | NOT TESTED |

Safe local synthetic work may continue only where it does not assume a resolution above.
