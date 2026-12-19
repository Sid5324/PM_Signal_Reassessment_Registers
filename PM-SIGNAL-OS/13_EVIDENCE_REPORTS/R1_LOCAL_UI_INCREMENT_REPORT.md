# R1 Local UI Increment Report

Date: 2026-12-19 (Asia/Kolkata)  
Status: **PARTIAL**

## Implemented increment

`12_IMPLEMENTATION/phase-1-local-harness/` includes a local Vite/React browser interface over the tested deterministic core. It offers a session-only research question; explicit source-rights selection; bounded CSV selection through the browser file control or pasted CSV text; visible mapping; invalid/duplicate counts; escaped evidence text; local intent correction with old-to-new session history; a deterministic candidate brief with visible supporting/counter evidence identifiers and limitations; a fixed-name UTF-8 Markdown download containing evidence IDs rather than raw evidence text; and source removal that marks linked local claims stale.

Repeated imports into the single declared local source add previously unseen signals and retain earlier corrections. Duplicate-only or invalid-only imports leave existing signals intact. The in-memory store and displayed ledger are updated together; an older overlapping import result is ignored.

Each signal has a keyboard-accessible provenance panel showing its evidence ID, declared source and rights, input row, and local session timestamps. The timestamps are explicitly distinguished from the time the underlying feedback was originally collected.

The signal ledger supports local case-insensitive text, product and classification filters with an empty state and reset. Up to ten named filters can be applied or removed and are retained only in an explicitly saved synthetic snapshot. Filters affect the ledger only; the candidate and comparison continue to use all session signals.

An explicitly saved synthetic snapshot can restore the research question, signals and correction history after reload. It is a separate browser-local copy with explicit deletion; the UI explains that source removal does not remove it. Real-source import is disabled until its rights and lifecycle safeguards are ready.

Up to three product names can be selected for the comparison. Names are compared case-insensitively, duplicate and fourth entries are rejected, and an unmeasured product is distinct from a measured zero. Selection removal does not delete imported signals; current synthetic snapshots preserve product selections while v1 snapshots restore with none.

Users can manually group signals into candidate themes, edit membership, inspect evidence IDs and compare member counts against each selected product's imported-signal denominator. A candidate brief can use a selected theme and its explicitly designated counter-evidence. Signals not designated for either role remain unassessed; intent-based briefs do not automatically label other signals as counter-evidence. This is manual grouping, not automatic or validated clustering.

The interface never uses a selected file path. It reads the browser-provided `File` object only after a 256 KiB size check, keeps content in session memory, and sends no file content to a service. Mapping state uses null-prototype records and blocks prototype-sensitive column names. The local removal dialog focuses Keep source each time it opens and supports keyboard Escape cancellation and returned focus. Confirmed removal clears session signals and staged CSV text, selected file, mapping, result and rights selection; stale pending file reads/imports cannot restage them. It does not erase the original file, exports or prove secure memory wiping.

The visual direction is intentionally an evidence desk rather than a dashboard: paper-toned surface, large editorial heading, restrained amber warning marker and dense-but-readable mapping/result panels.

## Executed evidence

| Check | Result |
|---|---|
| Component/core tests | PASS - 21 Vitest tests across 2 files |
| Static type/build | PASS - `tsc --noEmit` and Vite static build |
| Dependency audit | PASS - `npm audit --audit-level=high --no-fund` found 0 vulnerabilities |
| Rendered local browser smoke | PASS - rights gate, synthetic file selection, import, native-dialog Escape, source deletion; no console errors |
| Rendered browser ingestion-safety path | PASS - oversized file rejection, malformed CSV alert, and disabled `__proto__` mapping with safe-column import; no console errors |
| Rendered browser content-safety path | PASS - synthetic HTML/script-like text remains inert and absent from Markdown export; keyboard Enter/Escape dialog path returns focus; no console errors |
| Rendered browser correction-history path | PASS - changing a synthetic signal reveals labelled old/new local history and re-selecting the effective intent does not duplicate it; no console errors |
| Rendered browser export-boundary path | PASS - two generated Markdown downloads have the fixed filename and byte-identical LF-only UTF-8 content, include candidate/evidence/limitation metadata, and omit raw imported text; no console errors |
| Rendered browser candidate-evidence path | PASS - labelled candidate evidence and limitation lists expose IDs, name the empty counter-evidence state after correction, and omit raw imported text; no console errors |
| Rendered keyboard correction/deletion path | PASS - keyboard correction, safe default focus on opening/reopening, Escape/focus return, and keyboard-confirmed session-signal removal; no console errors |
| Rendered staged removal path | PASS - cancel preserves staging; confirm clears staging and session signals, and delayed reads/imports cannot restore removed data; no console errors |
| Rendered repeated-import path | PASS - unique additions, cross-import duplicates, retained corrections, invalid-only and overlapping imports, and matching session removal count; no console errors |
| Rendered provenance path | PASS - keyboard-opened details, candidate/evidence ID consistency, rights/row/session times, correction stability, and zero axe violations in expanded imported state; no console errors |
| Rendered product comparison path | PASS - synthetic product denominators, zero and unknown counts, correction updates, expanded-state axe and keyboard-reachable 320px table scrolling; no console errors |
| Rendered signal filter path | PASS - local text/product/classification filters, empty/reset states, unchanged comparison scope and imported-state axe; no console errors |
| Rendered CSV export path | PASS - repeated synthetic CSV brief downloads match and omit raw feedback; formula-like metadata cases covered in core tests |
| Synthetic browser snapshot | PASS - explicit save/restore, correction recovery, separate deletion, corruption and storage-blocked handling; no console errors |
| Product selection and snapshot migration | PASS - three-product limit, duplicate and fourth-product rejection, unmeasured state, removal without data deletion, current snapshot restore and v1 compatibility |
| Named filter and snapshot migration | PASS - save/apply/remove, duplicate and ten-filter limits, v3 restore and v2 compatibility; source removal clears session filters |
| Manual candidate themes | PASS - evidence membership creation/editing, per-product denominator/zero/unmeasured counts, source cleanup, v4 snapshot restore and v3 compatibility |
| Theme-backed briefs | PASS - manually designated support/counter roles, unassessed signals, escaped theme title, metadata-only downloads, v5 restore and v4 in-memory migration |
| Automated accessibility rules | PASS - local axe-core 4.14.1 returned 0 violations for WCAG 2/2.1/2.2 A/AA tags on the initial rendered page |
| Screenshot review | PASS - `test-artifacts/browser-smoke.png` and `test-artifacts/browser-candidate-evidence.png` reviewed locally |

## Security and boundary checks

The interface uses React text rendering for CSV content, contains no HTML injection API, has no fetch/network path, reads no filesystem path, has no credential/model configuration and allows no unknown-rights import. Locally generated Markdown and CSV briefs contain candidate metadata, evidence IDs and limitations, not raw evidence text. CSV cells are quoted and formula-like values prefixed; spreadsheet behavior varies and no universal spreadsheet safety is claimed.

## Non-claims

This is not a production-ready product, multi-user app, Cloudflare proof, real-data persistence, PII/retention solution, accessibility conformance result, user study or R1 release. Session data disappears on reload unless a synthetic snapshot is explicitly saved; the browser may clear or evict that separate copy. The acceptance plan remains largely NOT TESTED.

## Next safe work

Complete local persistence lifecycle/recovery evidence and remaining R1 workflows; complete manual screen-reader, 200% zoom and reduced-motion checks. Hosted deployment remains a separate future decision.
