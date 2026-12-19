# Release Dependency Plan

Status: proposed execution sequence. It does not mark any release complete.

```text
Phase 0: preserve + reconcile + evidence registers
    ↓
Phase 1: deployment profile, rights, CSV/provenance, tenant, budget feasibility
    ↓ (all R1 critical gates pass)
R1 vertical slice: import → analyse → inspect evidence → compare → opportunity → brief
    ↓ (executed acceptance and real-task evidence)
R2: pinned evaluation + model/cost/retrieval intelligence
    ↓
R3: discovery → decision → AI specification → engineering handoff
    ↓
R4: bounded monitoring/automation → approval → outcome learning
```

## Non-negotiable dependencies

| Later capability | Depends on |
|---|---|
| Any imported customer/public data | Source rights, provenance, retention/deletion policy and safe parser tests |
| Hosted multi-workspace access | Authorisation contract, tenant-negative tests, secrets/incident/backup controls |
| Any model call | Optional-inference fallback, budget reservation, versioned configuration and evaluation plan |
| Automated collection or monitoring | Terms/rights review, idempotent job ledger, quota pause and manual fallback |
| R2 evaluation | An R1 evidence model plus pinned datasets and holdout separation |
| R3 decisions/AI specifications | Evidence links, alternatives, acceptance/test mapping and R2 quality/cost evidence where AI is involved |
| R4 agents/workflows | Explicit permissions, human approval, trace lineage, replay/idempotency, recovery and collaboration isolation |

## Proposed R1 scope boundary for approval

The source baseline lists 16 R1 module entry points. The proposed Phase 1 proof narrows the **implemented definition of done** to: authorised CSV or synthetic fixture; project and product context; source/provenance; signal inbox/search; deterministic or optional bounded classification; human correction; inspectable evidence; simple product/theme comparison with denominators; opportunity brief; deterministic export; budget and auth/profile controls.

This is a scoping candidate, not a silent removal of R1 modules. All v2 records remain in the requirements register; each deferred feature must carry an approved release/acceptance decision before it leaves the critical path.
