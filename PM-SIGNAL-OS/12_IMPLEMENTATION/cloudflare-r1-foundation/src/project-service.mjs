// Internal service only. A future trusted server adapter must authenticate the
// caller before constructing `principal`; no HTTP or identity provider exists here.
const ID = /^[A-Za-z0-9_-]{1,128}$/u;
const PROJECT_COLUMNS = "p.project_id, p.workspace_id, p.name, p.research_question, p.archived, p.revision, p.created_at, p.updated_at";

function identifier(value) {
  return typeof value === "string" && ID.test(value);
}

function text(value, maximum) {
  if (typeof value !== "string" || value.length > maximum) return null;
  const normalized = value.normalize("NFKC").trim();
  return normalized.length > 0 && normalized.length <= maximum ? normalized : null;
}

function scope(principal, workspaceId) {
  return principal !== null && typeof principal === "object" && identifier(principal.userId) && identifier(workspaceId);
}

function project(row) {
  return {
    id: row.project_id, workspaceId: row.workspace_id, name: row.name,
    researchQuestion: row.research_question, archived: row.archived === 1,
    revision: row.revision, createdAt: row.created_at, updatedAt: row.updated_at,
  };
}

/** The supplied principal must come from a verified, trusted server-side adapter. */
export function createProjectService(db, principal) {
  if (!db || typeof db.prepare !== "function" || !principal || !identifier(principal.userId)) {
    throw new TypeError("A database and verified server-side principal are required.");
  }
  const actor = principal.userId;

  async function get(workspaceId, projectId) {
    if (!scope(principal, workspaceId) || !identifier(projectId)) return null;
    const row = await db.prepare(`SELECT ${PROJECT_COLUMNS} FROM pmsig_r1_projects p
      WHERE p.workspace_id=? AND p.project_id=? AND EXISTS (
        SELECT 1 FROM pmsig_r1_memberships m WHERE m.workspace_id=p.workspace_id
        AND m.user_id=? AND m.active=1 AND m.role IN ('owner','editor','viewer'))`)
      .bind(workspaceId, projectId, actor).first();
    return row ? project(row) : null;
  }

  async function list(workspaceId, after = "") {
    if (!scope(principal, workspaceId) || (after !== "" && !identifier(after))) return { items: [], next: null };
    const result = await db.prepare(`SELECT ${PROJECT_COLUMNS} FROM pmsig_r1_projects p
      WHERE p.workspace_id=? AND p.project_id>? AND EXISTS (
        SELECT 1 FROM pmsig_r1_memberships m WHERE m.workspace_id=p.workspace_id
        AND m.user_id=? AND m.active=1 AND m.role IN ('owner','editor','viewer'))
      ORDER BY p.project_id LIMIT 51`).bind(workspaceId, after, actor).all();
    const rows = result.results ?? [];
    return { items: rows.slice(0, 50).map(project), next: rows.length > 50 ? rows[49].project_id : null };
  }

  async function create(workspaceId, input) {
    const name = text(input?.name, 120);
    const question = text(input?.researchQuestion, 10000);
    if (!scope(principal, workspaceId) || !name || !question) return { status: "invalid" };
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    const row = await db.prepare(`INSERT INTO pmsig_r1_projects
      (project_id,workspace_id,name,research_question,created_at,updated_at)
      SELECT ?,?,?,?,?,? WHERE EXISTS (
        SELECT 1 FROM pmsig_r1_memberships m WHERE m.workspace_id=? AND m.user_id=?
        AND m.active=1 AND m.role IN ('owner','editor'))
      RETURNING project_id,workspace_id,name,research_question,archived,revision,created_at,updated_at`)
      .bind(id, workspaceId, name, question, now, now, workspaceId, actor).first();
    return row ? { status: "created", project: project(row) } : { status: "not_found" };
  }

  async function change(workspaceId, projectId, expectedRevision, operation, input) {
    if (!scope(principal, workspaceId) || !identifier(projectId) || !Number.isSafeInteger(expectedRevision) || expectedRevision < 0) return { status: "invalid" };
    let sql;
    let values;
    const now = new Date().toISOString();
    if (operation === "edit") {
      const name = text(input?.name, 120);
      const question = text(input?.researchQuestion, 10000);
      if (!name || !question) return { status: "invalid" };
      sql = "name=?, research_question=?, updated_at=?, revision=revision+1";
      values = [name, question, now];
    } else if (operation === "archive" || operation === "restore") {
      sql = "archived=?, updated_at=?, revision=revision+1";
      values = [operation === "archive" ? 1 : 0, now];
    } else return { status: "invalid" };
    const expectedArchive = operation === "restore" ? 1 : 0;
    // SET clause is an application-controlled constant, never caller-provided SQL.
    const row = await db.prepare(`UPDATE pmsig_r1_projects SET ${sql}
      WHERE workspace_id=? AND project_id=? AND revision=? AND archived=? AND EXISTS (
        SELECT 1 FROM pmsig_r1_memberships m WHERE m.workspace_id=pmsig_r1_projects.workspace_id
        AND m.user_id=? AND m.active=1 AND m.role IN ('owner','editor'))
      RETURNING project_id,workspace_id,name,research_question,archived,revision,created_at,updated_at`)
      .bind(...values, workspaceId, projectId, expectedRevision, expectedArchive, actor).first();
    if (row) return { status: "updated", project: project(row) };
    // Only an authorized writer can distinguish stale state from no access.
    const current = await db.prepare(`SELECT p.revision, p.archived FROM pmsig_r1_projects p
      WHERE p.workspace_id=? AND p.project_id=? AND EXISTS (
        SELECT 1 FROM pmsig_r1_memberships m WHERE m.workspace_id=p.workspace_id
        AND m.user_id=? AND m.active=1 AND m.role IN ('owner','editor'))`)
      .bind(workspaceId, projectId, actor).first();
    return current ? { status: "conflict" } : { status: "not_found" };
  }

  return { get, list, create, change };
}
