# 17 — Operations and Support Handbook

## 1. Operational objectives

- Imports are observable and recoverable.
- Analysis jobs are reproducible.
- User data is backed up and deletable.
- Source failures do not silently corrupt results.
- Costs and resource use are visible.

## 2. Monitoring

Track:
- API availability and latency.
- Worker heartbeat.
- Job queue depth.
- Job age.
- Import success/partial/failure.
- Provider 429/403 rates.
- Analysis duration.
- Memory and CPU.
- Database size.
- Storage use.
- Export failures.

## 3. Job states

`queued → running → succeeded | partial | failed | cancelled`

Store stage-level status:
- validate
- fetch
- normalise
- persist
- analyse
- aggregate
- export

## 4. Incident severity

- Sev 1: data exposure, cross-tenant access, destructive data loss.
- Sev 2: core service unavailable or broad import/analysis failure.
- Sev 3: one connector or feature degraded.
- Sev 4: cosmetic or low-impact issue.

## 5. Incident response

1. Acknowledge and assign owner.
2. Stop harmful processing if needed.
3. Preserve logs and relevant job metadata.
4. Assess affected projects/users/data.
5. Mitigate and restore service.
6. Notify affected users where appropriate.
7. Verify data integrity.
8. Write post-incident review and prevention actions.

## 6. Backup and restore

- Define database backup schedule.
- Back up user-uploaded files.
- Encrypt backups where supported.
- Test restore regularly.
- Document RPO/RTO targets before hosted beta.
- Ensure deletion requests propagate to backups according to published retention policy.

## 7. Source connector maintenance

- Monitor upstream changes.
- Keep fixtures for known responses.
- Alert on schema drift.
- Disable connector if terms/access conditions change.
- Do not bypass access controls or blocks.
- Revalidate source limitations before marketing claims.

## 8. Support categories

- Import failed.
- App not found.
- Source returned no data.
- Data appears incomplete.
- Incorrect theme classification.
- Duplicate records.
- Export issue.
- Privacy/deletion request.
- Account/access issue (hosted mode).

## 9. Runbooks to create before beta

- Provider rate limited.
- Connector schema changed.
- Worker stuck.
- Database full.
- Failed migration.
- Corrupt import file.
- Suspected PII exposure.
- Data deletion request.
- Backup restore.
