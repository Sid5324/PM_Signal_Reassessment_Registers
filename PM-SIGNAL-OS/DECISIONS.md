# Decision Log

| ID | Decision / question | Status | Rationale and evidence | Revisit trigger |
|---|---|---|---|---|
| ADR-000 | Preserve the supplied v2.0 package as immutable evidence rather than overwrite or “upgrade” it in place. | ACCEPTED | The execution prompt requires original-history preservation. The supplied manifest provides hashes for the 83-file consolidated package. | A new user-provided input pack is accepted and separately baselined. |
| ADR-001 | Cloudflare-first TypeScript modular monolith is the leading architecture candidate. | PROPOSED | Supplied `05_ARCHITECTURE/SYSTEM_DESIGN.md`; no deployment or compatibility test exists. | Phase 1 dependency and quota smoke tests. |
| ADR-002 | R1 begins with the evidence-to-opportunity vertical slice, not all 36 modules. | PROPOSED | Supplied R1 plan and original narrow-slice strategy. | Customer-task validation and source-rights review. |
| ADR-003 | Never make paid infrastructure or model inference mandatory. | ACCEPTED | User constraint and supplied zero-spend plan. Deterministic/manual fallback is required. | Only explicit user approval may change it. |
| ADR-004 | Treat public-source collection and repository reuse as conditional, not approved integrations. | ACCEPTED | Supplied governance/repository notes identify rights, runtime and licence gaps. | Pinned source and licence audit plus live fixture result. |
| ADR-005 | Do not scaffold the application before feasibility gates produce an approved minimal slice. | ACCEPTED | Explicit master-execution instruction; avoids mock functionality masquerading as delivery. | Approved Phase 1 gate. |
| ADR-006 | Use a local, synthetic-data, deterministic harness to test input/provenance/dedup/budget/AI-off mechanics before choosing a deployable runtime. | ACCEPTED FOR FEASIBILITY ONLY | The 10 ms Worker Free CPU constraint and unresolved deployment profile make it unsafe to treat a production scaffold as evidence. Harness has no network, filesystem, external inference or platform dependency. | Retire/supersede after G1, G4 and G5 are evidenced. |
| ADR-007 | Use a provisional local single-user profile for the next R1 feasibility documents and experiments. | PROVISIONAL | Reversible, no-spend continuation of ADR-006; avoids assuming hosted auth/storage/Cloudflare behavior. | User selects hosted multi-workspace or local persistence is needed. |
