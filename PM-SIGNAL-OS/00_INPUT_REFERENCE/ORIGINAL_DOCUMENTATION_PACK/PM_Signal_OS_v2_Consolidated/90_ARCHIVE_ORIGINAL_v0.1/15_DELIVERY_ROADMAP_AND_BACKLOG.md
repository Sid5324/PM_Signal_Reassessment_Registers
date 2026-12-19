# 15 — Delivery Roadmap and Engineering Backlog

## 1. Delivery philosophy

Build a narrow vertical slice, test it with real PM tasks, then expand. Do not build every module before validating the core workflow.

## 2. Proposed milestones

### M0 — Repository and feasibility audit
- Inspect candidate repositories and licenses.
- Reproduce local builds.
- Run dependency/security checks.
- Test data connectors.
- Decide local-first vs hosted.
- Produce architecture decision records.

Exit: one codebase/foundation selected or explicit decision to start clean.

### M1 — Working data vertical slice
- Create project.
- Add app metadata manually.
- Import CSV.
- Store canonical signals.
- Search/filter.
- View provenance.

Exit: user can import and inspect a dataset end-to-end.

### M2 — Analysis vertical slice
- Intent classification.
- Topic extraction.
- Candidate clustering.
- Theme detail.
- Evidence linking.
- Human correction.

Exit: useful clusters can be inspected and corrected.

### M3 — Comparison and reporting
- Compare products.
- Calculate denominators.
- Show time window.
- Create opportunity brief.
- Export Markdown/CSV.

Exit: PM completes a realistic competitor investigation.

### M4 — Beta hardening
- Error handling.
- Performance.
- Security.
- Accessibility.
- Evaluation benchmark.
- User testing.
- Deployment and backup.

Exit: limited beta ready.

## 3. Prioritisation

Use MoSCoW for release scope:
- Must: project, CSV, provenance, inbox, analysis baseline, evidence, compare, export.
- Should: public review connector, saved filters, manual theme editing.
- Could: translation, changelog, alerts.
- Won't now: teams, billing, full OST, integrations, autonomous agents.

## 4. Example epics

| Epic | Outcome | Dependencies |
|---|---|---|
| E1 Project foundation | User can define investigation | DB/API |
| E2 Source ingestion | Records arrive reliably | Connector contract |
| E3 Signal inbox | User can explore records | Canonical schema |
| E4 Intelligence pipeline | Candidate themes generated | Data quality |
| E5 Evidence explorer | Claims trace to records | Evidence model |
| E6 Competitor comparison | Cross-product patterns visible | Product mapping |
| E7 Opportunity brief | Findings become actionable | Themes/evidence |
| E8 Export | Findings can be shared | Report schema |
| E9 Reliability | Imports recover safely | Job lifecycle |

## 5. Definition of Ready

A backlog item is ready when:
- User/problem is stated.
- Acceptance criteria are testable.
- Design states are available.
- Data/API dependencies are known.
- Failure and empty states are considered.
- Security/privacy implications are reviewed.

## 6. Definition of Done

- Code reviewed.
- Tests pass.
- Telemetry added where needed.
- Accessibility checked.
- Errors handled.
- Documentation updated.
- No secrets committed.
- Feature works with realistic data.
- Acceptance criteria verified.
