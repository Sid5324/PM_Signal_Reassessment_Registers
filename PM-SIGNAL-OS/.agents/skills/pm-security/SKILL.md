---
name: pm-security
description: Review PM Signal OS changes involving imports, data boundaries, authentication, permissions, network access, or infrastructure for concrete security risks.
---

# PM Signal OS Security

Read the active batch, risk register, source-rights policy, and only the affected code. Apply the appropriate secure-coding guidance for the language and data path.

Prioritise input validation, path containment, XSS-safe rendering, prototype-pollution resistance, scoped access, idempotency, secrets handling, and bounded resource use. Test the relevant negative paths.

Do not claim a security audit from static checks alone. Escalate any required production authentication, retention, PII, connector, or infrastructure decision to the blocker record.
