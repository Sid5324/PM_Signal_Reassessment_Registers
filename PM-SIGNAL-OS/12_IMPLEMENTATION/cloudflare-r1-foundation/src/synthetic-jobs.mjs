// Internal synthetic feasibility code only. Identity must be supplied by a
// trusted adapter; claim/finish must never be exposed to clients or real jobs.
const ID = /^[A-Za-z0-9_-]{1,128}$/u;
const GLOBAL_RUNNING_LIMIT = 2;
const WORKSPACE_RUNNING_LIMIT = 2;
const WORKSPACE_QUEUED_LIMIT = 20;
const okId = (value) => typeof value === "string" && ID.test(value);

function publicJob(row) {
  return { id: row.job_id, workspaceId: row.workspace_id, projectId: row.project_id,
    requestedBy: row.requested_by, kind: row.kind, state: row.state,
    createdAt: row.created_at, updatedAt: row.updated_at };
}

/** The caller must construct principal from a verified server-side identity. */
export function createSyntheticJobService(db, principal) {
  if (!db || typeof db.prepare !== "function" || !principal || !okId(principal.userId)) {
    throw new TypeError("A database and verified server-side principal are required.");
  }
  const actor = principal.userId;

  async function submit(workspaceId, projectId, idempotencyKey) {
    if (!okId(workspaceId) || !okId(projectId) || !okId(idempotencyKey)) return { status: "invalid" };
    const now = new Date().toISOString();
    const row = await db.prepare(`INSERT INTO pmsig_r1_synthetic_jobs
      (job_id,workspace_id,project_id,requested_by,idempotency_key,kind,state,created_at,updated_at)
      SELECT ?,?,?,?,?,'synthetic_preview','queued',?,? WHERE EXISTS (
        SELECT 1 FROM pmsig_r1_memberships m JOIN pmsig_r1_projects p ON p.workspace_id=m.workspace_id
        WHERE m.workspace_id=? AND m.user_id=? AND m.active=1 AND m.role IN ('owner','editor')
        AND p.project_id=? AND p.archived=0)
      AND (SELECT COUNT(*) FROM pmsig_r1_synthetic_jobs q WHERE q.workspace_id=? AND q.state='queued')<?
      ON CONFLICT (workspace_id,requested_by,idempotency_key) DO NOTHING
      RETURNING job_id,workspace_id,project_id,requested_by,kind,state,created_at,updated_at`)
      .bind(crypto.randomUUID(), workspaceId, projectId, actor, idempotencyKey, now, now,
        workspaceId, actor, projectId, workspaceId, WORKSPACE_QUEUED_LIMIT).first();
    if (row) return { status: "created", job: publicJob(row) };
    const existing = await db.prepare(`SELECT j.job_id,j.workspace_id,j.project_id,j.requested_by,j.kind,j.state,j.created_at,j.updated_at
      FROM pmsig_r1_synthetic_jobs j WHERE j.workspace_id=? AND j.requested_by=? AND j.idempotency_key=?
      AND EXISTS (SELECT 1 FROM pmsig_r1_memberships m WHERE m.workspace_id=j.workspace_id
        AND m.user_id=? AND m.active=1 AND m.role IN ('owner','editor'))`)
      .bind(workspaceId, actor, idempotencyKey, actor).first();
    if (!existing) return { status: "not_accepted" };
    return existing.project_id === projectId ? { status: "existing", job: publicJob(existing) } : { status: "conflict" };
  }

  async function get(workspaceId, jobId) {
    if (!okId(workspaceId) || !okId(jobId)) return null;
    const row = await db.prepare(`SELECT j.job_id,j.workspace_id,j.project_id,j.requested_by,j.kind,j.state,j.created_at,j.updated_at
      FROM pmsig_r1_synthetic_jobs j WHERE j.workspace_id=? AND j.job_id=? AND EXISTS (
        SELECT 1 FROM pmsig_r1_memberships m WHERE m.workspace_id=j.workspace_id
        AND m.user_id=? AND m.active=1 AND m.role IN ('owner','editor','viewer'))`)
      .bind(workspaceId, jobId, actor).first();
    return row ? publicJob(row) : null;
  }

  async function cancelQueued(workspaceId, jobId) {
    if (!okId(workspaceId) || !okId(jobId)) return { status: "invalid" };
    const row = await db.prepare(`UPDATE pmsig_r1_synthetic_jobs SET state='cancelled',updated_at=?
      WHERE workspace_id=? AND job_id=? AND state='queued' AND EXISTS (
        SELECT 1 FROM pmsig_r1_memberships m WHERE m.workspace_id=pmsig_r1_synthetic_jobs.workspace_id
        AND m.user_id=? AND m.active=1 AND m.role IN ('owner','editor'))
      RETURNING job_id,workspace_id,project_id,requested_by,kind,state,created_at,updated_at`)
      .bind(new Date().toISOString(), workspaceId, jobId, actor).first();
    return row ? { status: "cancelled", job: publicJob(row) } : { status: "not_cancelled" };
  }

  return { submit, get, cancelQueued };
}

/** Internal worker capability; no HTTP adapter should expose these methods. */
export function createSyntheticJobWorker(db) {
  if (!db || typeof db.prepare !== "function") throw new TypeError("A database is required.");

  async function claim(jobId) {
    if (!okId(jobId)) return { status: "invalid" };
    const token = crypto.randomUUID();
    const row = await db.prepare(`UPDATE pmsig_r1_synthetic_jobs SET state='running',claim_token=?,updated_at=?
      WHERE job_id=? AND state='queued' AND kind='synthetic_preview'
      AND EXISTS (SELECT 1 FROM pmsig_r1_memberships m JOIN pmsig_r1_projects p ON p.workspace_id=m.workspace_id
        WHERE m.workspace_id=pmsig_r1_synthetic_jobs.workspace_id AND m.user_id=pmsig_r1_synthetic_jobs.requested_by
        AND m.active=1 AND m.role IN ('owner','editor') AND p.project_id=pmsig_r1_synthetic_jobs.project_id AND p.archived=0)
      AND (SELECT COUNT(*) FROM pmsig_r1_synthetic_jobs g WHERE g.state='running')<?
      AND (SELECT COUNT(*) FROM pmsig_r1_synthetic_jobs w WHERE w.workspace_id=pmsig_r1_synthetic_jobs.workspace_id AND w.state='running')<?
      RETURNING job_id,workspace_id,project_id,requested_by,kind,state,created_at,updated_at`)
      .bind(token, new Date().toISOString(), jobId, GLOBAL_RUNNING_LIMIT, WORKSPACE_RUNNING_LIMIT).first();
    return row ? { status: "claimed", job: publicJob(row), token } : { status: "unavailable" };
  }

  async function finish(jobId, token, outcome) {
    if (!okId(jobId) || !okId(token) || !["succeeded", "failed"].includes(outcome)) return { status: "invalid" };
    const row = await db.prepare(`UPDATE pmsig_r1_synthetic_jobs SET state=?,claim_token=NULL,updated_at=?
      WHERE job_id=? AND state='running' AND kind='synthetic_preview' AND claim_token=?
      RETURNING job_id,workspace_id,project_id,requested_by,kind,state,created_at,updated_at`)
      .bind(outcome, new Date().toISOString(), jobId, token).first();
    return row ? { status: "finished", job: publicJob(row) } : { status: "unavailable" };
  }

  return { claim, finish };
}

/** A no-input, no-network synthetic task; it cannot run arbitrary callbacks. */
export async function runSyntheticJob(worker, jobId) {
  const claimed = await worker.claim(jobId);
  if (claimed.status !== "claimed") return claimed;
  return worker.finish(jobId, claimed.token, "succeeded");
}
