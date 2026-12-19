# R1 Local Interaction and Accessibility Specification

Status: PARTIALLY IMPLEMENTED. Covers the provisional local single-user vertical slice only. A synthetic local browser increment exists; an initial automated axe check passes, while manual accessibility and full acceptance remain untested.

## Design intent

The interface is a calm evidence instrument. It helps a PM see what entered the system, what the deterministic logic did, what remains uncertain, and how to inspect or remove the source—not merely a result dashboard.

## Screen inventory and user flow

| Screen | Primary job | Required state/interaction |
|---|---|---|
| Local project setup | Capture research question, selected products and a non-secret local project label | Required-field validation; session-only notice; no implied cloud sync |
| Source declaration and import | Declare source class, map CSV columns, preview valid/invalid/duplicate rows | Source rights selection is required; unknown rights blocks parsing; file size/row constraints are announced before commit |
| Import result | Explain accepted, invalid and duplicate rows, provenance and budget state | Summary is textual and visual; invalid row reasons are keyboard reachable; `paused_budget` offers a manual retry path without losing the mapping |
| Signal inbox and evidence drawer | Inspect source-derived signals and correct deterministic intent | Table has list/card alternative at narrow widths; each row opens a labelled evidence drawer; correction exposes old/new value and preserves history |
| Comparison and candidate opportunity | Compare product/intent counts with denominators; draft a candidate brief | Zero, unknown and unavailable use distinct text/icons; candidate status and limitations remain visible; no automated decision claim |
| Export and source deletion | Export Markdown or remove a source and review impacts | Preview export metadata; deletion requires an explicit confirmation naming the source and affected claim count; completed deletion announces stale claims |

## Interaction rules

### Import

1. The source-class control defaults to `unknown`; the primary action is disabled until a permitted class is explicit.
2. Mapping uses labelled native selects. `product` and `text` are required; duplicate or unsupported mappings show inline explanation and an error summary.
3. Preview is non-destructive. Commit starts a bounded local operation; show determinate row processing where available, otherwise text such as “Validating 12 rows”.
4. Success announces accepted/invalid/duplicate counts. Failure preserves source declaration and mapping. Budget pause does not discard the preview.

### Evidence and correction

- Show raw source text as text, never injected HTML. Pair it with source label, rights class, captured/import time and input row.
- Deterministic intent is labelled “rule-based suggestion”; `unknown` is a valid outcome.
- “Correct intent” opens a native dialog or equivalent labelled form. Confirmed correction adds a visible history entry; cancelling changes nothing.

### Candidate brief, export and deletion

- Counts always display their denominator and active product/date/source scope.
- Candidate briefs distinguish supporting evidence IDs, counter-evidence IDs and limitations. “Candidate” persists in title and export.
- Source deletion is a destructive action. It uses a confirmation dialog with a non-destructive default focus, states irreversible local-content removal, and reports the resulting stale claim count in a polite live region.

## Accessibility acceptance criteria (WCAG 2.2 AA target)

| Area | Requirement |
|---|---|
| Structure | One `h1`, logical heading levels, `main` landmark, labelled navigation and a skip link in any multi-screen shell |
| Input/error | Every control has a programmatic label. Invalid controls use `aria-invalid` and link to concise errors; submit focuses the error summary and announces it with a live region |
| Keyboard | All actions use native controls where possible; no keyboard trap; dialogs return focus to their invoker; destructive actions are not triggered by focus alone |
| Focus/zoom | Focus indicator has at least 3:1 contrast, is not hidden by sticky regions, and all flows work at 200% zoom |
| Data display | Tables have headers/scopes and a narrow-width list alternative; colour is never the sole meaning for error, stale, denied or budget status |
| Motion | Feedback motion is limited to opacity/transform under 200 ms; `prefers-reduced-motion` removes non-essential transitions |
| Targets | Interactive controls meet 24×24 CSS px minimum; 44×44 is preferred for repeated/icon-only actions |
| Content safety | Evidence text is rendered as text; generated export avoids raw imported text by default; icon-only controls have accessible names |

## State matrix

| State | User-visible response | Action availability |
|---|---|---|
| Empty | Explain the first permitted data path and privacy boundary | Start source declaration |
| Validating | Show progress/status without trapping focus | Cancel if the operation supports cancellation |
| Invalid rows | Count plus row-specific reason, downloadable detail only after a safe-export decision | Fix mapping/retry; do not silently drop rows |
| Duplicate rows | Explain dedup key class without exposing private raw content | Inspect/retry with explicit new source only |
| Source denied | Explain that unknown/unapproved rights cannot be processed | Return to source declaration |
| Budget paused | State no records were committed and show current local limit | Adjust a permitted local limit/retry; no automatic paid escalation |
| Stale claim | Name removed source scope and mark claim stale | Inspect surviving evidence or delete/rebuild the claim |
| Error | Plain-language message and a stable request/import identifier when one exists | Retry safe operation or return without data loss |

## Validation plan

Before calling this design implemented, test the import, correction, delete and export path with keyboard-only operation; 200% zoom; a screen reader; reduced motion; narrow viewport; empty/invalid/duplicate/denied/budget/stale states. An initial automated rendered-page axe check is recorded, but it does not replace those checks. See `08_TESTING_EVALUATION/R1_ACCEPTANCE_TEST_PLAN.md`.
