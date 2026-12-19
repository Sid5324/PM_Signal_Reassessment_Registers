-- Candidate D1 schema. Do not apply to an existing database without an
-- explicit target, ownership review, backup and an approved migration plan.
-- Unapplied development candidate: this does not upgrade the earlier draft.
CREATE TABLE pmsig_r1_workspaces (
  workspace_id TEXT PRIMARY KEY NOT NULL CHECK (length(workspace_id) BETWEEN 1 AND 128),
  name TEXT NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 120),
  created_at TEXT NOT NULL CHECK (length(created_at) = 24),
  creation_nonce TEXT UNIQUE CHECK (creation_nonce IS NULL OR length(creation_nonce) BETWEEN 1 AND 128)
);

CREATE TABLE pmsig_r1_memberships (
  workspace_id TEXT NOT NULL,
  user_id TEXT NOT NULL CHECK (length(user_id) BETWEEN 1 AND 128),
  role TEXT NOT NULL CHECK (role IN ('owner', 'editor', 'viewer')),
  active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1)),
  revision INTEGER NOT NULL DEFAULT 0 CHECK (revision >= 0),
  PRIMARY KEY (workspace_id, user_id),
  FOREIGN KEY (workspace_id) REFERENCES pmsig_r1_workspaces (workspace_id) ON DELETE RESTRICT
);

CREATE TABLE pmsig_r1_projects (
  project_id TEXT PRIMARY KEY NOT NULL CHECK (length(project_id) BETWEEN 1 AND 128),
  workspace_id TEXT NOT NULL,
  name TEXT NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 120),
  research_question TEXT NOT NULL CHECK (length(trim(research_question)) BETWEEN 1 AND 10000),
  archived INTEGER NOT NULL DEFAULT 0 CHECK (archived IN (0, 1)),
  revision INTEGER NOT NULL DEFAULT 0 CHECK (revision >= 0),
  created_at TEXT NOT NULL CHECK (length(created_at) = 24),
  updated_at TEXT NOT NULL CHECK (length(updated_at) = 24),
  UNIQUE (workspace_id, project_id),
  FOREIGN KEY (workspace_id) REFERENCES pmsig_r1_workspaces (workspace_id) ON DELETE RESTRICT
);

CREATE INDEX pmsig_r1_projects_workspace_archive_updated
  ON pmsig_r1_projects (workspace_id, archived, updated_at, project_id);

CREATE INDEX pmsig_r1_projects_workspace_id
  ON pmsig_r1_projects (workspace_id, project_id);

CREATE TABLE pmsig_r1_project_products (
  workspace_id TEXT NOT NULL,
  project_id TEXT NOT NULL,
  slot INTEGER NOT NULL CHECK (slot BETWEEN 1 AND 3),
  name TEXT NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 100),
  normalized_name TEXT NOT NULL CHECK (length(normalized_name) BETWEEN 1 AND 100),
  PRIMARY KEY (workspace_id, project_id, slot),
  UNIQUE (workspace_id, project_id, normalized_name),
  FOREIGN KEY (workspace_id, project_id) REFERENCES pmsig_r1_projects (workspace_id, project_id) ON DELETE RESTRICT
);
