// Internal synthetic feasibility code only. Identity must be supplied by a
// trusted adapter; claim/finish must never be exposed to clients or real jobs.
const ID = /^[A-Za-z0-9_-]{1,128}$/u;
const GLOBAL_RUNNING_LIMIT = 2;
const WORKSPACE_RUNNING_LIMIT = 2;
const WORKSPACE_QUEUED_LIMIT = 20;
const MAX_ATTEMPTS = 3;
const DB_NOW = "strftime('%Y-%m-%dT%H:%M:%fZ','now')";
const DB_DEADLINE = "strftime('%Y-%m-%dT%H:%M:%fZ','now','+30 seconds')";
const okId = (value) => typeof value === "string" && ID.test(value);

function publicJob(row) {
  return { id: row.job_id, workspaceId: row.workspace_id, projectId: row.project_id,
    requestedBy: row.requested_by, kind: row.kind, state: row.state,
    createdAt: row.created_at, updatedAt: row.updated_at, attempts: row.attempts,
    cancelRequested: row.cancel_requested === 1 };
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
      RETURNING job_id,workspace_id,project_id,requested_by,kind,state,created_at,updated_at,attempts,cancel_requested`)
      .bind(crypto.randomUUID(), workspaceId, projectId, actor, idempotencyKey, now, now,
        workspaceId, actor, projectId, workspaceId, WORKSPACE_QUEUED_LIMIT).first();
    if (row) return { status: "created", job: publicJob(row) };
    const existing = await db.prepare(`SELECT j.job_id,j.workspace_id,j.project_id,j.requested_by,j.kind,j.state,j.created_at,j.updated_at,j.attempts,j.cancel_requested
      FROM pmsig_r1_synthetic_jobs j WHERE j.workspace_id=? AND j.requested_by=? AND j.idempotency_key=?
      AND EXISTS (SELECT 1 FROM pmsig_r1_memberships m WHERE m.workspace_id=j.workspace_id
        AND m.user_id=? AND m.active=1 AND m.role IN ('owner','editor'))`)
      .bind(workspaceId, actor, idempotencyKey, actor).first();
    if (!existing) return { status: "not_accepted" };
    return existing.project_id === projectId ? { status: "existing", job: publicJob(existing) } : { status: "conflict" };
  }

  async function get(workspaceId, jobId) {
    if (!okId(workspaceId) || !okId(jobId)) return null;
    const row = await db.prepare(`SELECT j.job_id,j.workspace_id,j.project_id,j.requested_by,j.kind,j.state,j.created_at,j.updated_at,j.attempts,j.cancel_requested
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
      RETURNING job_id,workspace_id,project_id,requested_by,kind,state,created_at,updated_at,attempts,cancel_requested`)
      .bind(new Date().toISOString(), workspaceId, jobId, actor).first();
    return row ? { status: "cancelled", job: publicJob(row) } : { status: "not_cancelled" };
  }

  async function requestRunningCancellation(workspaceId, jobId) {
    if (!okId(workspaceId) || !okId(jobId)) return { status: "invalid" };
    const row = await db.prepare(`UPDATE pmsig_r1_synthetic_jobs SET cancel_requested=1,updated_at=?
      WHERE workspace_id=? AND job_id=? AND state='running' AND EXISTS (
        SELECT 1 FROM pmsig_r1_memberships m WHERE m.workspace_id=pmsig_r1_synthetic_jobs.workspace_id
        AND m.user_id=? AND m.active=1 AND m.role IN ('owner','editor'))
      RETURNING job_id,workspace_id,project_id,requested_by,kind,state,created_at,updated_at,attempts,cancel_requested`)
      .bind(new Date().toISOString(), workspaceId, jobId, actor).first();
    return row ? { status: "cancellation_requested", job: publicJob(row) } : { status: "not_requested" };
  }

  return { submit, get, cancelQueued, requestRunningCancellation };
}

/** Internal worker capability; no HTTP adapter should expose these methods. */
export function createSyntheticJobWorker(db) {
  if (!db || typeof db.prepare !== "function") throw new TypeError("A database is required.");

  async function claim(jobId) {
    if (!okId(jobId)) return { status: "invalid" };
    const token = crypto.randomUUID();
    const row = await db.prepare(`UPDATE pmsig_r1_synthetic_jobs SET state='running',claim_token=?,updated_at=${DB_NOW},lease_expires_at=${DB_DEADLINE},attempts=attempts+1
      WHERE job_id=? AND state='queued' AND kind='synthetic_preview' AND attempts<? AND cancel_requested=0
      AND EXISTS (SELECT 1 FROM pmsig_r1_memberships m JOIN pmsig_r1_projects p ON p.workspace_id=m.workspace_id
        WHERE m.workspace_id=pmsig_r1_synthetic_jobs.workspace_id AND m.user_id=pmsig_r1_synthetic_jobs.requested_by
        AND m.active=1 AND m.role IN ('owner','editor') AND p.project_id=pmsig_r1_synthetic_jobs.project_id AND p.archived=0)
      AND (SELECT COUNT(*) FROM pmsig_r1_synthetic_jobs g WHERE g.state='running')<?
      AND (SELECT COUNT(*) FROM pmsig_r1_synthetic_jobs w WHERE w.workspace_id=pmsig_r1_synthetic_jobs.workspace_id AND w.state='running')<?
      RETURNING job_id,workspace_id,project_id,requested_by,kind,state,created_at,updated_at,attempts,cancel_requested,lease_expires_at`)
      .bind(token, jobId, MAX_ATTEMPTS, GLOBAL_RUNNING_LIMIT, WORKSPACE_RUNNING_LIMIT).first();
    return row ? { status: "claimed", job: publicJob(row), token, attempt: row.attempts, leaseExpiresAt: row.lease_expires_at } : { status: "unavailable" };
  }

  async function heartbeat(jobId, token, attempt) {
    if (!okId(jobId) || !okId(token) || !Number.isSafeInteger(attempt) || attempt < 1 || attempt > MAX_ATTEMPTS) return { status: "invalid" };
    const row = await db.prepare(`UPDATE pmsig_r1_synthetic_jobs SET lease_expires_at=${DB_DEADLINE},updated_at=${DB_NOW}
      WHERE job_id=? AND state='running' AND kind='synthetic_preview' AND claim_token=? AND attempts=? AND lease_expires_at>${DB_NOW} AND cancel_requested=0
      RETURNING lease_expires_at,cancel_requested`)
      .bind(jobId, token, attempt).first();
    if (row) return { status: "renewed", leaseExpiresAt: row.lease_expires_at, cancelRequested: false };
    const cancellation = await db.prepare(`SELECT cancel_requested FROM pmsig_r1_synthetic_jobs
      WHERE job_id=? AND state='running' AND kind='synthetic_preview' AND claim_token=? AND attempts=? AND lease_expires_at>${DB_NOW} AND cancel_requested=1`)
      .bind(jobId, token, attempt).first();
    return cancellation ? { status: "cancellation_requested" } : { status: "unavailable" };
  }

  async function finish(jobId, token, attempt, outcome) {
    if (!okId(jobId) || !okId(token) || !Number.isSafeInteger(attempt) || attempt < 1 || attempt > MAX_ATTEMPTS || !["succeeded", "failed"].includes(outcome)) return { status: "invalid" };
    const row = await db.prepare(`UPDATE pmsig_r1_synthetic_jobs SET state=CASE WHEN cancel_requested=1 THEN 'cancelled' ELSE ? END,claim_token=NULL,lease_expires_at=NULL,updated_at=${DB_NOW},last_finished_token=?,last_finished_attempt=?,last_finished_outcome=?
      WHERE job_id=? AND state='running' AND kind='synthetic_preview' AND claim_token=? AND attempts=? AND lease_expires_at>${DB_NOW}
      RETURNING job_id,workspace_id,project_id,requested_by,kind,state,created_at,updated_at,attempts,cancel_requested`)
      .bind(outcome, token, attempt, outcome, jobId, token, attempt).first();
    if (row) return { status: "finished", job: publicJob(row), repeated: false };
    const receipt = await db.prepare(`SELECT job_id,workspace_id,project_id,requested_by,kind,state,created_at,updated_at,attempts,cancel_requested
      FROM pmsig_r1_synthetic_jobs WHERE job_id=? AND kind='synthetic_preview' AND state IN ('succeeded','failed','cancelled')
      AND last_finished_token=? AND last_finished_attempt=? AND last_finished_outcome=?`)
      .bind(jobId, token, attempt, outcome).first();
    return receipt ? { status: "finished", job: publicJob(receipt), repeated: true } : { status: "unavailable" };
  }

  async function recoverExpired(jobId) {
    if (!okId(jobId)) return { status: "invalid" };
    const row = await db.prepare(`UPDATE pmsig_r1_synthetic_jobs SET state=CASE
        WHEN cancel_requested=1 THEN 'cancelled'
        WHEN attempts>=? OR NOT EXISTS (SELECT 1 FROM pmsig_r1_memberships m JOIN pmsig_r1_projects p ON p.workspace_id=m.workspace_id
          WHERE m.workspace_id=pmsig_r1_synthetic_jobs.workspace_id AND m.user_id=pmsig_r1_synthetic_jobs.requested_by
          AND m.active=1 AND m.role IN ('owner','editor') AND p.project_id=pmsig_r1_synthetic_jobs.project_id AND p.archived=0) THEN 'failed'
        WHEN (SELECT COUNT(*) FROM pmsig_r1_synthetic_jobs q WHERE q.workspace_id=pmsig_r1_synthetic_jobs.workspace_id AND q.state='queued')>=? THEN 'failed'
        ELSE 'queued' END,claim_token=NULL,lease_expires_at=NULL,updated_at=${DB_NOW}
      WHERE job_id=? AND state='running' AND kind='synthetic_preview' AND lease_expires_at<=${DB_NOW}
      RETURNING job_id,workspace_id,project_id,requested_by,kind,state,created_at,updated_at,attempts,cancel_requested`)
      .bind(MAX_ATTEMPTS, WORKSPACE_QUEUED_LIMIT, jobId).first();
    return row ? { status: "recovered", job: publicJob(row) } : { status: "unavailable" };
  }

  async function rejectBlocked(jobId) {
    if (!okId(jobId)) return { status: "invalid" };
    const row = await db.prepare(`UPDATE pmsig_r1_synthetic_jobs SET state='failed',updated_at=${DB_NOW}
      WHERE job_id=? AND state='queued' AND kind='synthetic_preview' AND NOT EXISTS (
        SELECT 1 FROM pmsig_r1_memberships m JOIN pmsig_r1_projects p ON p.workspace_id=m.workspace_id
        WHERE m.workspace_id=pmsig_r1_synthetic_jobs.workspace_id AND m.user_id=pmsig_r1_synthetic_jobs.requested_by
        AND m.active=1 AND m.role IN ('owner','editor') AND p.project_id=pmsig_r1_synthetic_jobs.project_id AND p.archived=0)
      RETURNING job_id,workspace_id,project_id,requested_by,kind,state,created_at,updated_at,attempts,cancel_requested`)
      .bind(jobId).first();
    return row ? { status: "rejected", job: publicJob(row) } : { status: "unavailable" };
  }

  return { claim, heartbeat, finish, recoverExpired, rejectBlocked };
}

/** A no-input, no-network synthetic task; it cannot run arbitrary callbacks. */
export async function runSyntheticJob(worker, jobId) {
  const claimed = await worker.claim(jobId);
  if (claimed.status !== "claimed") return claimed;
  return worker.finish(jobId, claimed.token, claimed.attempt, "succeeded");
}
