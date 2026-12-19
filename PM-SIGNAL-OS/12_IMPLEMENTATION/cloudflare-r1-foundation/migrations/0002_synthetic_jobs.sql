-- Unapplied synthetic feasibility schema; not a migration for a live database.
CREATE TABLE pmsig_r1_synthetic_jobs (
  job_id TEXT PRIMARY KEY NOT NULL CHECK (length(job_id) BETWEEN 1 AND 128),
  workspace_id TEXT NOT NULL,
  project_id TEXT NOT NULL,
  requested_by TEXT NOT NULL,
  idempotency_key TEXT NOT NULL CHECK (length(idempotency_key) BETWEEN 1 AND 128),
  kind TEXT NOT NULL CHECK (kind = 'synthetic_preview'),
  state TEXT NOT NULL CHECK (state IN ('queued', 'running', 'succeeded', 'failed', 'cancelled')),
  claim_token TEXT,
  created_at TEXT NOT NULL CHECK (length(created_at) = 24),
  updated_at TEXT NOT NULL CHECK (length(updated_at) = 24),
  CHECK ((state = 'running' AND claim_token IS NOT NULL) OR (state <> 'running' AND claim_token IS NULL)),
  UNIQUE (workspace_id, requested_by, idempotency_key),
  FOREIGN KEY (workspace_id, project_id) REFERENCES pmsig_r1_projects (workspace_id, project_id) ON DELETE RESTRICT,
  FOREIGN KEY (workspace_id, requested_by) REFERENCES pmsig_r1_memberships (workspace_id, user_id) ON DELETE RESTRICT
);

CREATE INDEX pmsig_r1_synthetic_jobs_state ON pmsig_r1_synthetic_jobs (state);
CREATE INDEX pmsig_r1_synthetic_jobs_workspace_state ON pmsig_r1_synthetic_jobs (workspace_id, state);
