# Test Evidence Register

This register distinguishes executed workspace checks from proposed product tests. No application code, migrations, deployment, connector or end-to-end test existed to execute during Phase 0.

| ID | Requirement scope | Command / method | Result | Evidence / limitation |
|---|---|---|---|---|
| TE-P0-001 | Input preservation | SHA-256 comparison of every supplied `MANIFEST.csv` entry against copied reference files | PASS | 82/82 hashes valid; 83 copied source files including the manifest; 310,916 bytes. |
| TE-P0-002 | Requirement/traceability seed | Parse original CSV, PRD, module briefs; assert unique IDs and a trace row for each register row | PASS | 308 requirement rows, 308 trace rows, 236 feature groups, 0 orphan requirement rows. |
| TE-P0-003 | Repository metadata | Read-only public GitHub metadata check plus `git ls-remote <repo> HEAD` for six candidates | PARTIAL | All six recorded HEAD commits matched; no clone, build, file-level licence review or scan. |
| TE-P0-004 | Free-tier feasibility | Read-only official Cloudflare pricing/limits review | PARTIAL | Documentation supports conditional small-R1 plausibility; no account smoke/deployment/usage measurement. |
| TE-P0-005 | Product functional/security/AI quality | N/A | NOT TESTED | No product implementation existed; proposed test targets are not results. |

## Phase 1 local-harness evidence

| ID | Requirement scope | Command / method | Result | Evidence / limitation |
|---|---|---|---|---|
| TE-P1-001 | FR-003, FR-005, FR-009 (deterministic fallback only), FR-011, FR-013, FR-014, M02/M02-F01, NFR-002/NFR-008 | `npm run check` in `12_IMPLEMENTATION/phase-1-local-harness` | PASS | TypeScript type-check passed; Vitest: 16 tests across 2 files (13 core and 3 UI). Synthetic/in-memory only. |
| TE-P1-004 | G2/G4/G5 local contract mechanics | In-memory source deletion, claim staleness, workspace scope and job-state tests within `npm run check` | PASS | Local contract proof only; not a hosted auth, D1 transaction or durable recovery result. |

## Local browser UI increment

| ID | Requirement scope | Command / method | Result | Evidence / limitation |
|---|---|---|---|---|
| TE-P2-001 | Local UI build and deterministic core | `npm run check` and `npm run build` | PASS | Type-check; 16 Vitest tests across 2 files; Vite static build completed. Browser bundle is local-only and has no persistence or backend. |
| TE-P2-002 | TEST-R1-003/004/005/008/009/012 partial flow | Playwright smoke using local Vite server: verify the rights gate, select synthetic CSV through the browser file control, import, inspect evidence, dismiss the native delete dialog with Escape, then delete source | PASS | No browser console errors. Artifact: `12_IMPLEMENTATION/phase-1-local-harness/test-artifacts/browser-smoke.png`. It is not a full persistence, customer-data or accessibility conformance test. |
| TE-P2-003 | Visual implementation review | Local screenshot inspection | PASS | Notebook layout, native file chooser, mapping controls, status, invalid-row result and deletion-complete state visually reviewed. |
| TE-P2-004 | Automated accessibility rules | Playwright loads local Vite UI and injects the pinned local `axe-core` 4.14.1 ruleset for WCAG 2/2.1/2.2 A/AA tags | PASS | 0 axe violations on the initial rendered page. Automated rules cover only a subset of accessibility barriers; this is not WCAG conformance or assistive-technology evidence. |
| TE-P2-005 | FR-003, FR-005, M02/M02-F01, NFR-002 partial browser failure paths | Playwright local Vite test selects a 256 KiB+ synthetic CSV, malformed CSV, then a CSV containing `__proto__` with safe mapped columns | PASS | Oversized file is rejected before staging; malformed CSV is announced as an alert; prototype-sensitive mapping is disabled while safe columns import. No console errors. Artifact: `12_IMPLEMENTATION/phase-1-local-harness/test-artifacts/browser-ingestion-safety.png`. Synthetic local evidence only. |
| TE-P2-006 | NFR-004/NFR-005; TEST-R1-009/010/011 partial assertions | Playwright local Vite test imports a synthetic `<img onerror>` cell, downloads Markdown, then keyboard-activates/dismisses the delete dialog | PASS | Source-like HTML remains literal text; no image node or browser-side payload execution; export omits raw text; Enter/Escape dialog flow returns focus. No console errors. Artifact: `12_IMPLEMENTATION/phase-1-local-harness/test-artifacts/browser-content-safety.png`. Not a persistent-data, full keyboard, screen-reader or security-audit result. |
| TE-P2-007 | FR-009/FR-011/M10 partial correction visibility | Playwright local Vite test imports synthetic CSV, changes the second signal from `complaint` to `feature_request`, then selects the effective value again | PASS | A labelled session history shows the old/new intent; re-selecting the effective intent does not append another history item. No console errors. Artifact: `12_IMPLEMENTATION/phase-1-local-harness/test-artifacts/browser-correction-history.png`. No durable audit, identity, authorisation, concurrency or repository-search proof. |
| TE-P2-008 | FR-013/FR-014/M10 partial candidate/export path | Playwright local Vite test imports synthetic CSV, corrects the second signal, then downloads the generated Markdown brief twice | PASS | Both downloads have the fixed `pm-signal-candidate-brief.md` filename and byte-identical LF-only UTF-8 content. The intercepted Blob type is `text/markdown;charset=utf-8`; it contains candidate/scope/evidence/limitation metadata but no raw imported text. No console errors. Artifact: `12_IMPLEMENTATION/phase-1-local-harness/test-artifacts/browser-export-boundary.png`. No CSV export, persistent report, identity or approval proof. |
| TE-P2-009 | FR-013/M10 partial candidate-evidence inspection | Playwright local Vite test imports synthetic CSV, inspects supporting/counter IDs and two limitations, then corrects the second signal | PASS | The labelled candidate region exposes generated supporting/counter evidence identifiers and every limitation, while excluding raw imported comments. After correction, it names the empty counter-evidence state. No console errors. Artifact: `12_IMPLEMENTATION/phase-1-local-harness/test-artifacts/browser-candidate-evidence.png`. No searchable/durable repository, annotation, contradiction, quality or freshness proof. |
| TE-P2-010 | FR-013/FR-014/NFR-004 partial local keyboard and export path | `python test/browser_keyboard_export.py` with local Vite via `with_server.py` | PASS | Synthetic demo, import and Markdown download activated using Tab and Enter; targeted buttons matched `:focus-visible`; candidate evidence and limitation lists and downloaded sections verified; no console errors. Does not establish screen-reader, zoom, full keyboard, durable privacy or accessibility conformance. |
| TE-P1-002 | Harness dependencies | `npm audit --audit-level=high --no-fund` | PASS | 0 vulnerabilities reported at the requested threshold. This is not a substitute for an application dependency/security review. |
| TE-P1-003 | Basic unsafe-code absence | `rg` scan of `src`/`test` for eval, dynamic Function, fetch, DOM HTML sinks, Object.assign, child_process and node:fs | PASS | No matches. Manual review still required before adding a UI, upload handler, database or network client. |

## Required evidence format for later tests

Record test ID, linked requirement(s), fixture/version, command, environment, expected result, actual result, timestamp, artefact path and status. R1 cannot pass on compilation, static rendering or mocks alone; it needs authorised CSV/synthetic import, provenance, correction, comparison, export, budget pause and negative security evidence.
