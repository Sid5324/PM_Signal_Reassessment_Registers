-- Unapplied development candidate. Receipts and product changes commit together.
CREATE TABLE pmsig_r1_product_receipts (
  workspace_id TEXT NOT NULL,
  project_id TEXT NOT NULL,
  actor_id TEXT NOT NULL,
  request_key TEXT NOT NULL CHECK (length(request_key) BETWEEN 1 AND 128),
  operation TEXT NOT NULL CHECK (operation IN ('add', 'remove')),
  expected_revision INTEGER NOT NULL CHECK (expected_revision >= 0),
  slot INTEGER NOT NULL CHECK (slot BETWEEN 1 AND 3),
  name TEXT NOT NULL CHECK (length(trim(name)) BETWEEN 1 AND 100),
  normalized_name TEXT NOT NULL CHECK (length(normalized_name) BETWEEN 1 AND 100),
  PRIMARY KEY (workspace_id, project_id, actor_id, request_key),
  FOREIGN KEY (workspace_id, project_id) REFERENCES pmsig_r1_projects (workspace_id, project_id) ON DELETE RESTRICT
);

CREATE TRIGGER pmsig_r1_product_receipt_apply AFTER INSERT ON pmsig_r1_product_receipts
BEGIN
  SELECT CASE WHEN NOT EXISTS (
    SELECT 1 FROM pmsig_r1_projects p WHERE p.workspace_id=NEW.workspace_id AND p.project_id=NEW.project_id
      AND p.revision=NEW.expected_revision AND p.archived=0 AND EXISTS (
        SELECT 1 FROM pmsig_r1_memberships m WHERE m.workspace_id=p.workspace_id AND m.user_id=NEW.actor_id
          AND m.active=1 AND m.role IN ('owner','editor'))
  ) THEN RAISE(ABORT, 'Project state or membership changed') END;
  INSERT INTO pmsig_r1_project_products (workspace_id,project_id,slot,name,normalized_name)
    SELECT NEW.workspace_id,NEW.project_id,NEW.slot,NEW.name,NEW.normalized_name WHERE NEW.operation='add';
  DELETE FROM pmsig_r1_project_products WHERE NEW.operation='remove' AND workspace_id=NEW.workspace_id
    AND project_id=NEW.project_id AND slot=NEW.slot AND name=NEW.name AND normalized_name=NEW.normalized_name;
  SELECT CASE WHEN NOT EXISTS (
    SELECT 1 FROM pmsig_r1_projects p WHERE p.workspace_id=NEW.workspace_id AND p.project_id=NEW.project_id
      AND p.revision=NEW.expected_revision+1
  ) THEN RAISE(ABORT, 'Product revision was not updated') END;
END;
