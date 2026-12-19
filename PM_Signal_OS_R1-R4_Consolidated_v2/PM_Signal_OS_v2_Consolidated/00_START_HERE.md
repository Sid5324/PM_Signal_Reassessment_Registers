# PM Signal OS — consolidated v2.0 baseline
Date: 2026-12-17. Covers Release 1 through Release 4.

This is a consolidated **planning and specification baseline**, not a validated production implementation. The updated files at the root and in numbered directories take precedence over the archived v0.1 documents where explicitly superseded. Preserve original FR-001–017 and resolve remaining conflicts in a decision log. The two original packages are preserved verbatim for provenance.

Read in order: 01 strategy, 02 research, 03 master PRD and module briefs, 04 design, 05 architecture, 06 AI, 07 governance, 08 testing, 09 release plans, 10 GTM, 11 operations, 12 execution prompt. Use the feature register for planning and the manifest for inventory.

**Superseded decisions:** mandatory Python/FastAPI/hosted PostgreSQL are replaced by Cloudflare-first TypeScript candidates; app review analysis remains the R1 entry point, not the full product; 12/24 module versions are superseded by 36 modules; no mandatory paid API, Docker or VPS.

**Open gates:** pinned repository source audits, exact file reuse, licence compatibility, live connector tests, deployment tests, user interviews, exhaustive original prose reconciliation, finished wireframes, physical SQL migrations and executable OpenAPI contracts. Do not infer these are finished merely because the package contains a specification.

Start coding only after relevant research, design and feasibility gates are satisfied. No paid spending or production deployment without approval.
