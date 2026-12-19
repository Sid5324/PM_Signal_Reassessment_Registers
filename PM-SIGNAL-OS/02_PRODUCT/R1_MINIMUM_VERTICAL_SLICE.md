# R1 Minimum Vertical Slice â€” Provisional Local Profile

Status: HISTORICAL local feasibility scope. ADR-009 now selects Cloudflare-hosted R1; the local evidence below remains useful but does not represent the hosted target or its current implementation status. Consult `PROGRESS.md` and the canonical requirement register for current status.

## User outcome

An individual PM can turn an authorised CSV or synthetic fixture into an inspectable, evidence-linked candidate opportunity brief without mandatory AI inference or paid infrastructure.

```text
Create local project context
  â†’ declare source rights and import bounded CSV
  â†’ inspect valid/invalid/duplicate result and provenance
  â†’ deterministically classify; optionally correct a classification
  â†’ compare counts and denominators across selected products
  â†’ inspect evidence IDs and create a candidate opportunity
  â†’ export deterministic Markdown brief with limitations
```

## Scope boundary

| Capability | R1 vertical-slice commitment | Current local evidence | Not included in this proof |
|---|---|---|---|
| Project context | Name/question/products held for the session | NOT TESTED | Archive, multi-user sharing, durable project storage |
| Sources | Synthetic or user-authorised CSV only; reject unknown rights | PARTIAL â€” harness guard/provenance | Public scraping, API/RSS/webhook connectors, documents |
| Import | Bounded mapping, invalid-row reporting, conservative dedup and re-run idempotency | PARTIAL â€” 12 local tests | Browser upload, arbitrary encodings, background queue, persistence |
| Signals/evidence | Workspace-scoped signal/evidence IDs, human correction, stale claims on source deletion | PARTIAL â€” in-memory contract | Search UI, FTS, durable access control |
| Intelligence | Deterministic rule-based intent triage and counts with denominator | PARTIAL â€” no model | Validated clustering, model quality, embeddings or claims of market demand |
| Comparison/opportunity | Product/intent counts plus candidate brief linked to evidence IDs | NOT TESTED as UI/workflow | Statistical inference, automated ranking, decision automation |
| Export | Deterministic Markdown that excludes untrusted evidence text | PARTIAL â€” local function | CSV/PDF, templates, sharing/export permissions |
| AI | Optional; the entire slice works without it | PASS locally | Model registry, playground, evaluation or agents |

## Requirement disposition

The slice keeps the original R1 FRs as the source of truth. The following are on the critical path: FR-001, FR-002, FR-003, FR-005, FR-006, FR-007, FR-008, FR-009, FR-010, FR-011, FR-012, FR-013, FR-014 and FR-015. FR-004 is limited to a future bounded connector interface; FR-016 and FR-017 retain their R2/R4 allocation.

The local harness only supplies partial evidence for FR-003, FR-005, FR-006, FR-008, FR-009, FR-011 and FR-014. It does not satisfy any full R1 acceptance gate.

## Definition of done for a later R1 build

1. The workflow is executable through a real local interface using a deliberately selected non-sensitive fixture.
2. Every displayed factual claim exposes evidence IDs, source coverage and limitations; zero is distinct from unknown.
3. Import failure, duplicate, cancellation and budget-exhaustion paths are visible and recoverable.
4. The same input/version yields the same deterministic export; any model-assisted output is labelled and correctable.
5. Local data deletion removes/anonymises configured content and marks dependent claims stale; the behavior is tested.
6. The full test evidence, requirement destinations and known limits are recorded before R2 work starts.

## Deferred, not removed

Hosted tenancy, authentication/RBAC, D1, public connectors, browser automation, models, embeddings, clustering, monitoring, team collaboration and all later-release modules remain outside this local proof. Each needs a separate decision and evidence gate.

