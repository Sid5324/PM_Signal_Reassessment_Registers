-- Candidate D1 schema. Do not apply to an existing database without an
-- explicit target, ownership review, backup and an approved migration plan.
CREATE TABLE pmsig_r1_projects (
  project_id TEXT PRIMARY KEY NOT NULL CHECK (length(project_id) BETWEEN 1 AND 128),
  owner_id TEXT NOT NULL CHECK (length(owner_id) BETWEEN 1 AND 128),
  name TEXT NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 120),
  research_question TEXT NOT NULL CHECK (length(trim(research_question)) BETWEEN 1 AND 10000),
  archived INTEGER NOT NULL DEFAULT 0 CHECK (archived IN (0, 1)),
  created_at TEXT NOT NULL CHECK (length(created_at) = 24),
  updated_at TEXT NOT NULL CHECK (length(updated_at) = 24)
);

CREATE INDEX pmsig_r1_projects_owner_archive_updated
  ON pmsig_r1_projects (owner_id, archived, updated_at, project_id);

CREATE TABLE pmsig_r1_project_products (
  project_id TEXT NOT NULL,
  slot INTEGER NOT NULL CHECK (slot BETWEEN 1 AND 3),
  name TEXT NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 100),
  normalized_name TEXT NOT NULL CHECK (length(normalized_name) BETWEEN 1 AND 100),
  PRIMARY KEY (project_id, slot),
  UNIQUE (project_id, normalized_name),
  FOREIGN KEY (project_id) REFERENCES pmsig_r1_projects (project_id) ON DELETE RESTRICT
);
