# ADR-008: R1 local-first delivery profile

Status: SUPERSEDED for R1 deployment direction by ADR-009 after the project owner selected Cloudflare hosting. The local synthetic implementation remains feasibility evidence.

Authority: project owner delegated product and technical choices in the current execution conversation.
Scope: local single-user R1; no paid services or overages.

## Target outcome

An individual product manager compares feedback from up to three products, traces observations to their source, corrects classifications, and creates a candidate opportunity brief. This is a product hypothesis, not evidence of customer demand.

## Decision and alternatives

Build the first usable R1 as a local-first browser experience, with a deterministic no-model path and explicit export. Select browser-local persistence as the next implementation target, after a concrete storage, migration, lifecycle and recovery contract is tested with synthetic data. This permits a no-cost single-user workflow without an account or hosted infrastructure. Compare:

- Session-only memory avoids retention but loses work on reload; it remains the present proof, not the intended complete R1.
- Browser-local persistence supports an offline single-user workflow but needs explicit deletion, migration, export/recovery and device-security guidance; it does not provide collaboration or server-side access control.
- A hosted Cloudflare profile could support future collaboration but requires account-specific quota, identity, tenancy, runtime and operational evidence. Defer it rather than assume free capacity or paid access.

## Data and ownership defaults

- Synthetic fixtures are permitted for development and tests. A real source remains blocked until its owner, processing rights, purpose and retention are verified and the corresponding safeguards are implemented. Delegation of product choices does not establish rights for a particular dataset.
- For future local persistence, do not collect raw source files, credentials or telemetry by default. Define retention, clear/delete, backups/exports and browser storage limits before accepting real data; do not claim secure device-level erasure or encryption without evidence.
- The requesting user is the project sponsor; the assistant may make implementation decisions within the user's constraints. Final release status requires the recorded acceptance evidence and an identifiable accountable owner; no customer validation or human sign-off is presumed.

## Consequences

No cloud deployment, new account, model inference, external collection or paid dependency is required for this profile. Authentication, multi-user collaboration, hosted backups and live integrations are deferred, not silently marked complete. Supersedes ADR-007's open deployment-profile question for R1 planning; it does not assert that persistence or release acceptance has been implemented.
