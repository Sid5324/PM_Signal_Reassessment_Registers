# Repository Candidate Register

Status: PARTIAL. The entries below were checked read-only against public GitHub metadata on 2026-12-18. They are **not** approved for code copy, dependency installation or production use. No clones, builds, file-level licence reviews or security scans were executed.

| ID | Candidate and pinned commit | Licence | Proposed use | Decision / blocking evidence |
|---|---|---|---|---|
| REPO-001 | [opportunity-radar](https://github.com/Code-with-Beto/opportunity-radar) `51acedd627b4daf48c2971be8a683f7409c1a7fa` | MIT | Opportunity-analysis concepts/contracts | CONCEPTS ONLY. Requires Node 24+ and OpenAI; repository has only two commits. Audit exact paths/dependencies before reuse. |
| REPO-002 | [rereflect](https://github.com/haqaliz/rereflect) `5a4d620f82243b0aac60fc913a02bbbe5a5a86bd` | MIT | Feedback UX/logic reference | WHOLE-APP REJECTED for current target: PostgreSQL, Redis, Docker, FastAPI and Celery conflict with zero-spend Cloudflare hypothesis. File-level extraction remains unapproved. |
| REPO-003 | [discovery-lens](https://github.com/Lookus22/discovery-lens) `eacf8cf867c6a589395c1f011f1838369dd73167` | MIT | Methodology reference | REFERENCE ONLY. Streamlit/Python/Groq/large-local-model assumptions are not a fit for current R1 candidate. |
| REPO-004 | [promptfoo](https://github.com/promptfoo/promptfoo) `9a3642eb9646a45ee932a17170118c2d79d84eac` | MIT | Local/external evaluation runner | CONDITIONAL. Keep outside Worker runtime unless a later compatibility spike proves otherwise. No integration approved. |
| REPO-005 | [cloudflare/agents](https://github.com/cloudflare/agents) `2a010c58429d643b770a2047f0589aa8c32fe276` | MIT | Future bounded-agent experiment | DEFER TO R4. Durable Object and free-plan runtime constraints require a separate test. |
| REPO-006 | [OpenSpec](https://github.com/Fission-AI/OpenSpec) `3a369962f6b0345c59a553a38c7d1fe4ffe85aa0` | MIT | Specification conventions | CONDITIONAL CONVENTIONS ONLY; no runtime dependency proposed. |

## Mandatory approval checklist for every candidate

1. Reconfirm canonical repository and commit/tag.
2. Inspect relevant licence files, transitive dependency licences and NOTICE obligations.
3. Record exact reusable files—not a whole-app name—and attribute them where required.
4. Execute relevant build/test commands in an isolated environment and retain output.
5. Review dependency age, secrets, network behavior, authentication, data handling and deployment compatibility.
6. Record an ADR with owner and approval before copying code or adding a package.

The much longer shortlist in the supplied package is a research lead list, not a verified registry. It stays unapproved until this checklist is completed.
