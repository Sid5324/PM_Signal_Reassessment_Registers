# Open Blockers and Decisions

| ID | Decision or missing evidence | Effect | Status |
|---|---|---|---|
| D-01 | Validate the selected target user and primary task | Individual PM and cross-product research selected in ADR-008; customer evidence remains missing | HYPOTHESIS SELECTED; NOT VALIDATED |
| D-02 | Implement and verify selected local-first persistence profile | ADR-008 selects local single-user R1; an opt-in synthetic snapshot is implemented, but migration, recovery, multi-tab conflict and real-data safeguards remain open | PARTIAL; MORE EVIDENCE REQUIRED |
| D-03 | Verify rights, retention, deletion/anonymisation, and PII policy for each real source | Synthetic fixtures permitted; no dataset rights have been established | REAL DATA BLOCKED |
| D-04 | Establish accountable owner and release acceptance | Requesting user is sponsor; evidence and identifiable release authority remain required | ACCEPTANCE NOT YET GRANTED |
| E-01 | Customer/task validation | Product value and scope remain unvalidated | NOT TESTED |
| E-02 | File-level licences/security/build review for candidate repositories | Blocks code reuse/dependency adoption | PARTIAL |
| E-03 | Cloudflare account/quota/runtime evidence | Not needed for local proof; required before hosted claims | NOT TESTED |

Safe local synthetic work may continue only where it does not assume a resolution above.
