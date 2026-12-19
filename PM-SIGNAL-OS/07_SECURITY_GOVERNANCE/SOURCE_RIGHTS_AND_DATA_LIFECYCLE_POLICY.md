# Source Rights and Data Lifecycle Policy — R1 Local Feasibility

Status: ACTIVE FOR THE LOCAL HARNESS ONLY. This operational policy is not legal advice or a privacy-compliance certification.

## Source admission

| Source class | Permitted now | Required record | Default action |
|---|---|---|---|
| Synthetic fixture | Yes | Fixture ID, creator, purpose, generated date | Process in local harness |
| User-supplied material with confirmed authority | Conditionally | User attestation, owner, purpose, capture date, retention instruction | Do not process until a persisted policy/UX exists |
| Public web/app-review/market content | No | Rights/terms/licence, collection method, coverage and retention assessment | Reject/defer |
| Credentials, support exports, analytics/traces | No | Authorisation, data-processing/security review and redaction plan | Reject/defer |
| Unknown rights | No | N/A | Reject before parse |

Public availability never establishes a right to collect, retain or redistribute content. No CAPTCHA bypass, credential harvesting, unauthorised connector, scraping, background collection or third-party write is permitted.

## Minimum provenance record

Every accepted signal must retain: opaque source ID, non-secret label, source-rights class, source captured-at time, import time, input row, workspace scope and deterministic input/version identifiers when persistence is introduced. Do not expose raw imported text in logs, error messages, generated Markdown or model context by default.

## Lifecycle behavior

1. The harness keeps data in session memory by default. It also offers an explicitly saved synthetic-only browser-local snapshot; this separate copy survives a page reload until deleted or browser storage is cleared/evicted. It is not a backup or a real-data durability claim. See `05_ENGINEERING/R1_LOCAL_SNAPSHOT_CONTRACT.md`.
2. A source deletion request removes affected in-memory signals and marks claims that cite them `stale`. A saved synthetic snapshot and downloaded files remain separately and the UI discloses this. The local behavior is covered by TE-P1-004 and TE-P2-018.
3. A persisted implementation must define content deletion/anonymisation, derived-record propagation, backups, restore handling, retention window, export access and audit metadata separately before accepting non-synthetic material.
4. Immutable audit metadata must not retain deleted raw content. It may retain a minimal deletion event, scope, timestamp and affected-record count where permitted by the selected policy.

## Handling controls

- Treat CSV cells, filenames, document text, URLs and model output as untrusted.
- Enforce size/type/schema limits before parsing; do not construct filesystem paths from input.
- Escape source text at its presentation context; the current export omits raw source text entirely.
- Do not send source text to a model without a specific approved purpose, rights check, redaction review, budget reservation and trace record.
- On a policy violation, stop processing, retain only the minimum diagnostic metadata, and record the reason without echoing sensitive content.

## Open controls before real user data

Authenticated local profile, device storage encryption posture, PII classification/redaction, retention schedule, data-subject request workflow, legal basis/terms review, backup/restore behavior, incident response and audit-event access controls.
