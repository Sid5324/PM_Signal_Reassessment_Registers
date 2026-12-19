# Phase 1 Harness Dependency Register

Scope: the local feasibility harness only. These packages are not approved production dependencies or evidence of Cloudflare compatibility.

| Package | Exact version | Role | Licence metadata checked | Audit result | Decision |
|---|---:|---|---|---|---|
| TypeScript | 7.1.2 | Static type-checking | Apache-2.0 | Included in `npm audit`; no high-severity findings | Approved for local harness only |
| Vitest | 5.1.2 | Deterministic unit/integration-style harness tests | MIT | Included in `npm audit`; no high-severity findings | Approved for local harness only |
| React / React DOM | 19.3.1 | Local-only browser interface | MIT / MIT | Included in `npm audit`; no high-severity findings | Approved for local UI increment only |
| Vite / React plugin | 8.4.4 / 6.3.1 | Local development and static browser build | MIT / MIT | Included in `npm audit`; no high-severity findings | Approved for local UI increment only |
| Testing Library / user-event | 16.3.3 / 14.6.15 | Rendered component interaction test | MIT / MIT | Included in `npm audit`; no high-severity findings | Approved for local UI increment only |
| axe-core | 4.14.1 | Local browser accessibility-rule test injection | MPL-2.0 | Included in `npm audit`; no high-severity findings | Approved for local test evidence only |
| jsdom | 27.2.0 | Node 24.13-compatible browser-like test environment | MIT | Included in `npm audit`; no high-severity findings | Approved for local UI increment only |

Evidence:

- Installation command: `npm install --ignore-scripts --no-audit --no-fund` (lifecycle scripts disabled). The initially selected jsdom 31.3.0 required Node 24.15+, so it was replaced with compatible jsdom 27.2.0 before UI tests were added.
- Licence/version metadata: `npm view typescript@7.1.2 license version --json` and `npm view vitest@5.1.2 license version --json`.
- Accessibility-test package metadata: `npm view axe-core version license --json`; installed with `npm install --save-dev --save-exact axe-core@4.14.1 --ignore-scripts --no-audit --no-fund`.
- Security check: `npm audit --audit-level=high --no-fund` returned `found 0 vulnerabilities`.
- Reproducibility pin: `12_IMPLEMENTATION/phase-1-local-harness/package-lock.json`.

Remaining gate: inventory and review transitive licence/notice obligations, package compatibility with the approved runtime, and supply-chain controls before any package becomes part of the application.
