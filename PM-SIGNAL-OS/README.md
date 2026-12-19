# PM Signal OS

Evidence-led product intelligence and AI product-management workspace. This repository is the execution workspace for Releases 1–4; it is not a claim that any release is implemented or production-ready.

## Current state

Phases 0–4 are partial; basic membership foundations from Phase 7 were also brought forward. The project owner selected Cloudflare as the R1 hosting direction with a small resource footprint; hosted implementation is not yet verified. The supplied consolidated v2.0 planning package is preserved under `00_INPUT_REFERENCE/` as the evidence baseline. See [verified progress](PROGRESS.md) and [ADR-009](04_ARCHITECTURE/ADR-009_R1_CLOUDFLARE_HOSTED.md).

The first product increment remains the R1 vertical slice: import → analyse → inspect evidence → compare products → identify opportunity → export brief. Work may advance only when its requirements, source rights, security controls, test evidence and zero-spend feasibility are recorded.

## Operating rules

- No paid service, paid API, production deployment, destructive migration, external write, or private-data exposure without explicit approval.
- Input reference files are immutable. New conclusions belong in the numbered workstream folders and must cite their source.
- `PASS` means executed and evidenced; a document, proposed test, or successful type-check alone is not a pass.
- AI is optional enhancement. Deterministic and manual paths must remain useful when inference is unavailable or over budget.

## Navigation

- [Execution backlog](TASK.md)
- [Verified progress](PROGRESS.md)
- [Decisions](DECISIONS.md)
- [Documentation index](MASTER_INDEX.md)
- [Canonical requirements](02_PRODUCT/REQUIREMENTS_REGISTER.csv)
- [Traceability matrix](02_PRODUCT/TRACEABILITY_MATRIX.csv)
- [Phase 0 report](13_EVIDENCE_REPORTS/PHASE_0_MASTER_REPORT.md)

## Source preservation

`00_INPUT_REFERENCE/ORIGINAL_DOCUMENTATION_PACK/PM_Signal_OS_v2_Consolidated/` is a byte-for-byte working copy of the provided consolidated package. `00_INPUT_REFERENCE/REASSESSMENT_REGISTERS/` contains the supplied top-level reassessment CSVs. File hashes in the supplied `MANIFEST.csv` are the baseline integrity record.
