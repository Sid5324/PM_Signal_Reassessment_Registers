const ID = /^[A-Za-z0-9_-]{1,128}$/u;
const okId = (value) => typeof value === "string" && ID.test(value);
const REVISION_TRIGGERS = "(SELECT COUNT(*) FROM sqlite_master WHERE type='trigger' AND name IN ('pmsig_r1_product_insert_revision','pmsig_r1_product_delete_revision','pmsig_r1_product_update_forbidden'))";

function normalizedName(value) {
  if (typeof value !== "string" || value.length > 100) return null;
  const name = value.normalize("NFKC").trim().replace(/\s+/gu, " ");
  const key = name.toLowerCase();
  return name.length > 0 && name.length <= 100 && key.length <= 100 ? { name, key } : null;
}

/** Internal service: principal must come from verified server-side identity. */
export function createProductService(db, principal) {
  if (!db || typeof db.prepare !== "function" || !principal || !okId(principal.userId)) throw new TypeError("A database and verified principal are required.");
  const actor = principal.userId;

  async function list(workspaceId, projectId) {
    if (!okId(workspaceId) || !okId(projectId)) return null;
    const result = await db.prepare(`SELECT p.revision,p.archived,x.slot,x.name FROM pmsig_r1_projects p
      LEFT JOIN pmsig_r1_project_products x ON x.workspace_id=p.workspace_id AND x.project_id=p.project_id
      WHERE p.workspace_id=? AND p.project_id=? AND EXISTS (SELECT 1 FROM pmsig_r1_memberships m
        WHERE m.workspace_id=p.workspace_id AND m.user_id=? AND m.active=1 AND m.role IN ('owner','editor','viewer'))
      ORDER BY x.slot`).bind(workspaceId, projectId, actor).all();
    const rows = result.results ?? [];
    if (rows.length === 0) return null;
    return { revision: rows[0].revision, archived: rows[0].archived === 1,
      products: rows.filter((row) => row.slot !== null).map((row) => ({ slot: row.slot, name: row.name })) };
  }

  async function failure(workspaceId, projectId, expectedRevision, key) {
    const row = await db.prepare(`SELECT p.revision,p.archived,${REVISION_TRIGGERS} AS trigger_count,
      (SELECT COUNT(*) FROM pmsig_r1_project_products x WHERE x.workspace_id=p.workspace_id AND x.project_id=p.project_id) AS product_count,
      EXISTS(SELECT 1 FROM pmsig_r1_project_products x WHERE x.workspace_id=p.workspace_id AND x.project_id=p.project_id AND x.normalized_name=?) AS duplicate
      FROM pmsig_r1_projects p WHERE p.workspace_id=? AND p.project_id=? AND EXISTS (
        SELECT 1 FROM pmsig_r1_memberships m WHERE m.workspace_id=p.workspace_id AND m.user_id=? AND m.active=1 AND m.role IN ('owner','editor'))`)
      .bind(key ?? "", workspaceId, projectId, actor).first();
    if (!row) return { status: "not_found" };
    if (row.trigger_count !== 3) return { status: "unavailable" };
    if (row.archived === 1 || row.revision !== expectedRevision) return { status: "conflict" };
    if (key && row.duplicate === 1) return { status: "duplicate" };
    if (key && row.product_count >= 3) return { status: "full" };
    return { status: "not_found" };
  }

  async function add(workspaceId, projectId, expectedRevision, input) {
    const parsed = normalizedName(input?.name);
    if (!okId(workspaceId) || !okId(projectId) || !Number.isSafeInteger(expectedRevision) || expectedRevision < 0 || !parsed) return { status: "invalid" };
    const row = await db.prepare(`INSERT INTO pmsig_r1_project_products (workspace_id,project_id,slot,name,normalized_name)
      SELECT ?,?,s.slot,?,? FROM (SELECT 1 AS slot UNION ALL SELECT 2 UNION ALL SELECT 3) s
      WHERE NOT EXISTS (SELECT 1 FROM pmsig_r1_project_products x WHERE x.workspace_id=? AND x.project_id=? AND x.slot=s.slot)
      AND EXISTS (SELECT 1 FROM pmsig_r1_projects p WHERE p.workspace_id=? AND p.project_id=? AND p.revision=? AND p.archived=0
        AND EXISTS (SELECT 1 FROM pmsig_r1_memberships m WHERE m.workspace_id=p.workspace_id AND m.user_id=? AND m.active=1 AND m.role IN ('owner','editor')))
      AND ${REVISION_TRIGGERS}=3
      ORDER BY s.slot LIMIT 1 ON CONFLICT DO NOTHING RETURNING slot,name`)
      .bind(workspaceId, projectId, parsed.name, parsed.key, workspaceId, projectId, workspaceId, projectId, expectedRevision, actor).first();
    return row ? { status: "added", product: { slot: row.slot, name: row.name }, revision: expectedRevision + 1 }
      : failure(workspaceId, projectId, expectedRevision, parsed.key);
  }

  async function remove(workspaceId, projectId, expectedRevision, slot) {
    if (!okId(workspaceId) || !okId(projectId) || !Number.isSafeInteger(expectedRevision) || expectedRevision < 0 || !Number.isInteger(slot) || slot < 1 || slot > 3) return { status: "invalid" };
    const row = await db.prepare(`DELETE FROM pmsig_r1_project_products WHERE workspace_id=? AND project_id=? AND slot=?
      AND EXISTS (SELECT 1 FROM pmsig_r1_projects p WHERE p.workspace_id=pmsig_r1_project_products.workspace_id
        AND p.project_id=pmsig_r1_project_products.project_id AND p.revision=? AND p.archived=0
        AND EXISTS (SELECT 1 FROM pmsig_r1_memberships m WHERE m.workspace_id=p.workspace_id AND m.user_id=? AND m.active=1 AND m.role IN ('owner','editor')))
      AND ${REVISION_TRIGGERS}=3
      RETURNING slot,name`).bind(workspaceId, projectId, slot, expectedRevision, actor).first();
    return row ? { status: "removed", product: { slot: row.slot, name: row.name }, revision: expectedRevision + 1 }
      : failure(workspaceId, projectId, expectedRevision, null);
  }

  return { list, add, remove };
}
