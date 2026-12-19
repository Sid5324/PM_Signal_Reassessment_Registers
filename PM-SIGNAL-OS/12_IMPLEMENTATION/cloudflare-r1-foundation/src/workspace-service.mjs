// The principal is accepted only from a trusted, verified server adapter.
const ID = /^[A-Za-z0-9_-]{1,128}$/u;
const OWNER_WORKSPACE_LIMIT = 5;
const okId = (value) => typeof value === "string" && ID.test(value);

function workspace(row) {
  return { id: row.workspace_id, name: row.name, role: row.role, createdAt: row.created_at };
}

/** Uses D1 batch atomicity; the SQLite test adapter is not Cloudflare D1. */
export function createWorkspaceService(db, principal, { idFactory = () => crypto.randomUUID() } = {}) {
  if (!db || typeof db.prepare !== "function" || typeof db.batch !== "function" || !principal || !okId(principal.userId)) {
    throw new TypeError("A transactional database and verified principal are required.");
  }
  if (typeof idFactory !== "function") throw new TypeError("A trusted ID factory is required.");
  const actor = principal.userId;

  async function create(input) {
    if (typeof input?.name !== "string" || input.name.length > 120 || !okId(input.idempotencyKey)) return { status: "invalid" };
    const name = input.name.normalize("NFKC").trim();
    if (!name || name.length > 120) return { status: "invalid" };
    const id = idFactory();
    const nonce = idFactory();
    if (!okId(id) || !okId(nonce)) throw new TypeError("Invalid generated workspace identifier.");
    const created = new Date().toISOString();
    const results = await db.batch([
      db.prepare(`INSERT INTO pmsig_r1_workspaces (workspace_id,name,created_at,creation_nonce)
        SELECT ?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM pmsig_r1_workspace_creations WHERE requested_by=? AND idempotency_key=?)
        AND (SELECT COUNT(*) FROM pmsig_r1_memberships WHERE user_id=? AND active=1 AND role='owner')<?`)
        .bind(id, name, created, nonce, actor, input.idempotencyKey, actor, OWNER_WORKSPACE_LIMIT),
      db.prepare(`INSERT INTO pmsig_r1_memberships (workspace_id,user_id,role,active)
        SELECT ?,?,'owner',1 WHERE EXISTS (SELECT 1 FROM pmsig_r1_workspaces WHERE workspace_id=? AND creation_nonce=?)`)
        .bind(id, actor, id, nonce),
      db.prepare(`INSERT INTO pmsig_r1_workspace_creations (requested_by,idempotency_key,requested_name,workspace_id)
        SELECT ?,?,?,? WHERE EXISTS (SELECT 1 FROM pmsig_r1_workspaces WHERE workspace_id=? AND creation_nonce=?)`)
        .bind(actor, input.idempotencyKey, name, id, id, nonce),
    ]);
    if (!Array.isArray(results) || results.length !== 3 || results.some((result) => result.success !== true || !Number.isInteger(result.meta?.changes))) {
      throw new Error("Workspace creation result is unavailable.");
    }
    if (results[0].meta.changes === 1 && results[1].meta.changes === 1 && results[2].meta.changes === 1) {
      return { status: "created", workspace: { id, name, role: "owner", createdAt: created } };
    }
    if (results.some((result) => result.meta.changes !== 0)) throw new Error("Unexpected workspace creation result.");
    const previous = await db.prepare(`SELECT w.workspace_id,w.name,w.created_at,m.role,c.requested_name
      FROM pmsig_r1_workspace_creations c JOIN pmsig_r1_workspaces w ON w.workspace_id=c.workspace_id
      JOIN pmsig_r1_memberships m ON m.workspace_id=w.workspace_id AND m.user_id=c.requested_by
      WHERE c.requested_by=? AND c.idempotency_key=? AND m.active=1`)
      .bind(actor, input.idempotencyKey).first();
    if (!previous) return { status: "not_accepted" };
    return previous.requested_name === name ? { status: "existing", workspace: workspace(previous) } : { status: "conflict" };
  }

  async function list(after = "") {
    if (after !== "" && !okId(after)) return { items: [], next: null };
    const result = await db.prepare(`SELECT w.workspace_id,w.name,w.created_at,m.role
      FROM pmsig_r1_memberships m JOIN pmsig_r1_workspaces w ON w.workspace_id=m.workspace_id
      WHERE m.user_id=? AND m.active=1 AND m.workspace_id>? ORDER BY m.workspace_id LIMIT 51`)
      .bind(actor, after).all();
    const rows = result.results ?? [];
    return { items: rows.slice(0, 50).map(workspace), next: rows.length > 50 ? rows[49].workspace_id : null };
  }

  return { create, list };
}
