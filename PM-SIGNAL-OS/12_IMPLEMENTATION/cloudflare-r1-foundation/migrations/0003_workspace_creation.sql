-- Unapplied development candidate; review and migration planning required.
CREATE INDEX pmsig_r1_memberships_user_active_role
  ON pmsig_r1_memberships (user_id, active, role, workspace_id);

CREATE TABLE pmsig_r1_workspace_creations (
  requested_by TEXT NOT NULL CHECK (length(requested_by) BETWEEN 1 AND 128),
  idempotency_key TEXT NOT NULL CHECK (length(idempotency_key) BETWEEN 1 AND 128),
  requested_name TEXT NOT NULL CHECK (length(trim(requested_name)) BETWEEN 1 AND 120),
  workspace_id TEXT NOT NULL UNIQUE,
  PRIMARY KEY (requested_by, idempotency_key),
  FOREIGN KEY (workspace_id) REFERENCES pmsig_r1_workspaces (workspace_id) ON DELETE RESTRICT
);
