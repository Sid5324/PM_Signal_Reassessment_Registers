-- Unapplied synthetic development candidate; test and review before use on D1.
CREATE TRIGGER pmsig_r1_product_insert_revision AFTER INSERT ON pmsig_r1_project_products
BEGIN
  UPDATE pmsig_r1_projects SET revision=revision+1,updated_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE workspace_id=NEW.workspace_id AND project_id=NEW.project_id;
END;

-- The service currently supports add/remove only. Block unversioned edits.
CREATE TRIGGER pmsig_r1_product_update_forbidden BEFORE UPDATE ON pmsig_r1_project_products
BEGIN
  SELECT RAISE(ABORT, 'Product updates require an explicit versioned operation');
END;

CREATE TRIGGER pmsig_r1_product_delete_revision AFTER DELETE ON pmsig_r1_project_products
BEGIN
  UPDATE pmsig_r1_projects SET revision=revision+1,updated_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')
  WHERE workspace_id=OLD.workspace_id AND project_id=OLD.project_id;
END;
