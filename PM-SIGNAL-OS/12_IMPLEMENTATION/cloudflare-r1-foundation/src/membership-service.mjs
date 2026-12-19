const ID = /^[A-Za-z0-9_-]{1,128}$/u;
const roles = new Set(["owner", "editor", "viewer"]);
const MAX_MEMBERS = 50;
const okId = (value) => typeof value === "string" && ID.test(value);

function member(row) {
  return { workspaceId: row.workspace_id, userId: row.user_id, role: row.role, active: row.active === 1, revision: row.revision };
}

/** Internal service: principal must come from a verified trusted adapter. */
export function createMembershipService(db, principal) {
  if (!db || typeof db.prepare !== "function" || !principal || !okId(principal.userId)) throw new TypeError("A database and verified principal are required.");
  const actor = principal.userId;

  async function list(workspaceId, after = "") {
    if (!okId(workspaceId) || (after !== "" && !okId(after))) return { items: [], next: null };
    const result = await db.prepare(`SELECT m.workspace_id,m.user_id,m.role,m.active,m.revision FROM pmsig_r1_memberships m
      WHERE m.workspace_id=? AND m.user_id>? AND EXISTS (SELECT 1 FROM pmsig_r1_memberships a
        WHERE a.workspace_id=m.workspace_id AND a.user_id=? AND a.role='owner' AND a.active=1)
      ORDER BY m.user_id LIMIT 51`).bind(workspaceId, after, actor).all();
    const rows = result.results ?? [];
    return { items: rows.slice(0, 50).map(member), next: rows.length > 50 ? rows[49].user_id : null };
  }

  async function add(workspaceId, targetId, role) {
    if (!okId(workspaceId) || !okId(targetId) || !roles.has(role)) return { status: "invalid" };
    const row = await db.prepare(`INSERT INTO pmsig_r1_memberships (workspace_id,user_id,role,active)
      SELECT ?,?,?,1 WHERE EXISTS (SELECT 1 FROM pmsig_r1_memberships a
        WHERE a.workspace_id=? AND a.user_id=? AND a.role='owner' AND a.active=1)
      AND (SELECT COUNT(*) FROM pmsig_r1_memberships m WHERE m.workspace_id=?)<?
      ON CONFLICT (workspace_id,user_id) DO NOTHING RETURNING workspace_id,user_id,role,active,revision`)
      .bind(workspaceId, targetId, role, workspaceId, actor, workspaceId, MAX_MEMBERS).first();
    return row ? { status: "added", member: member(row) } : { status: "not_added" };
  }

  async function change(workspaceId, targetId, role, active, expectedRevision) {
    if (!okId(workspaceId) || !okId(targetId) || !roles.has(role) || typeof active !== "boolean" || !Number.isSafeInteger(expectedRevision) || expectedRevision < 0) return { status: "invalid" };
    const row = await db.prepare(`UPDATE pmsig_r1_memberships SET role=?,active=?,revision=revision+1 WHERE workspace_id=? AND user_id=? AND revision=?
      AND EXISTS (SELECT 1 FROM pmsig_r1_memberships a WHERE a.workspace_id=pmsig_r1_memberships.workspace_id
        AND a.user_id=? AND a.role='owner' AND a.active=1)
      AND (role<>'owner' OR active=0 OR (?='owner' AND ?=1) OR
        (SELECT COUNT(*) FROM pmsig_r1_memberships o WHERE o.workspace_id=pmsig_r1_memberships.workspace_id AND o.role='owner' AND o.active=1)>1)
      RETURNING workspace_id,user_id,role,active,revision`)
      .bind(role, active ? 1 : 0, workspaceId, targetId, expectedRevision, actor, role, active ? 1 : 0).first();
    return row ? { status: "updated", member: member(row) } : { status: "not_updated" };
  }

  return { list, add, change };
}
