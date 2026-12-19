# 12 — Security, Privacy and Governance

## 1. Security objectives

- Protect uploaded research and project data.
- Prevent cross-project access.
- Keep API credentials server-side.
- Minimise collection of personal information.
- Make data deletion reliable.
- Maintain an auditable record of important actions.

## 2. Threat model

| Threat | Example | Mitigation |
|---|---|---|
| Cross-tenant access | User guesses another project ID | Server-side authorisation on every request |
| Secret leakage | API key shipped in frontend | Server-side secret store; secret scanning |
| Malicious upload | CSV formula or oversized PDF | Size/type validation, safe parsing, no macro execution |
| Prompt injection | Imported review says “ignore instructions” | Treat source text as untrusted data; strict prompt separation |
| PII exposure | Reviewer name/email in exported report | Minimise, redact and exclude by default |
| SSRF | User submits arbitrary URL to fetch | Allowlisted providers; URL validation; block private IP ranges |
| Scraper abuse | Excessive requests | Rate limits, budgets, backoff and provider policy |
| Data loss | Database/file failure | Backups and restore tests |
| Model hallucination | Invented feature claim | Evidence links, schema validation and human review |

## 3. Data classification

- Public source content: public but subject to source terms and privacy obligations.
- User-uploaded research: private/confidential by default.
- Credentials: secrets.
- Derived insights: private project data.
- Operational logs: avoid storing raw sensitive text.

## 4. Required controls

- HTTPS in hosted deployment.
- Secure session/auth implementation when multi-user.
- Password hashing through established library if passwords are used.
- CSRF protection where cookie-based auth requires it.
- Content Security Policy.
- Secure headers.
- Input validation and output encoding.
- File size and MIME validation.
- Secret management.
- Dependency scanning.
- Database backups.
- Access logs for sensitive operations.
- Data export and deletion.
- PII redaction.
- Retention configuration.

## 5. AI privacy controls

- Do not send private uploads to third-party models without explicit disclosure and consent.
- Redact PII before external model calls.
- Store provider/model and processing metadata.
- Allow users to disable external inference.
- Never train on private customer data by default.
- Treat retrieved content as untrusted instructions/data.
- Do not expose one workspace's prompts or content to another.

## 6. Governance and compliance work

Before public launch:
- Review applicable Indian privacy requirements and relevant international obligations based on target users.
- Review platform terms for each connector.
- Document lawful basis/consent where applicable.
- Publish privacy policy and terms.
- Publish acceptable-use policy.
- Define deletion and retention periods.
- Define incident response contact and process.
- Review data licensing and redistribution.
- Do not provide legal compliance guarantees without qualified review.
