import { afterEach, beforeEach, describe, it } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, isAbsolute, join, relative, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { Worker } from "node:worker_threads";
import { createSyntheticJobService, createSyntheticJobWorker, runSyntheticJob } from "../src/synthetic-jobs.mjs";

let sqlite;
let db;
const now = "2026-12-19T00:00:00.000Z";

function adapter(database) {
  return { prepare(sql) { return { bind(...params) { return {
    async first() { return database.prepare(sql).get(...params) ?? null; },
  }; } }; } };
}

function seed(database) {
  database.exec("PRAGMA foreign_keys = ON");
  for (const migration of ["0001_project_context.sql", "0002_synthetic_jobs.sql"]) {
    database.exec(readFileSync(new URL(`../migrations/${migration}`, import.meta.url), "utf8"));
  }
  const workspace = database.prepare("INSERT INTO pmsig_r1_workspaces VALUES (?,?,?)");
  workspace.run("ws-a", "A", now); workspace.run("ws-b", "B", now);
  const member = database.prepare("INSERT INTO pmsig_r1_memberships VALUES (?,?,?,?)");
  member.run("ws-a", "alice", "owner", 1); member.run("ws-a", "bob", "editor", 1);
  member.run("ws-a", "viewer", "viewer", 1); member.run("ws-a", "revoked", "editor", 0);
  member.run("ws-b", "outsider", "owner", 1);
  const project = database.prepare("INSERT INTO pmsig_r1_projects (project_id,workspace_id,name,research_question,created_at,updated_at) VALUES (?,?,?,?,?,?)");
  project.run("p1", "ws-a", "One", "Why?", now, now);
  project.run("p2", "ws-a", "Two", "Why?", now, now);
  project.run("p3", "ws-b", "Three", "Why?", now, now);
}

beforeEach(() => { sqlite = new DatabaseSync(":memory:"); seed(sqlite); db = adapter(sqlite); });
afterEach(() => sqlite.close());

const service = (user) => createSyntheticJobService(db, { userId: user });

describe("synthetic job ledger", () => {
  it("submits and reads with scoped roles and never exposes a worker token", async () => {
    assert.throws(() => createSyntheticJobService(db, null), TypeError);
    const result = await service("alice").submit("ws-a", "p1", "key-1");
    assert.equal(result.status, "created");
    assert.equal(result.job.state, "queued");
    for (const user of ["viewer", "revoked", "outsider"]) {
      assert.equal((await service(user).submit("ws-a", "p1", "key-2")).status, "not_accepted");
    }
    assert.equal((await service("viewer").get("ws-a", result.job.id)).id, result.job.id);
    assert.equal(await service("outsider").get("ws-a", result.job.id), null);
    const claim = await createSyntheticJobWorker(db).claim(result.job.id);
    assert.equal(claim.status, "claimed");
    assert.equal(Object.hasOwn(await service("viewer").get("ws-a", result.job.id), "token"), false);
  });

  it("deduplicates submissions and rejects reusing a key for a different project", async () => {
    const first = await service("alice").submit("ws-a", "p1", "once");
    const second = await service("alice").submit("ws-a", "p1", "once");
    assert.equal(second.status, "existing");
    assert.equal(first.job.id, second.job.id);
    assert.equal((await service("alice").submit("ws-a", "p2", "once")).status, "conflict");
    assert.equal((await service("bob").submit("ws-a", "p1", "once")).status, "created");
    assert.equal((await service("alice").submit("ws-a", "p1", "bad key")).status, "invalid");
  });

  it("limits queued work per workspace, while allowing an idempotent retry", async () => {
    let first;
    for (let i = 0; i < 20; i += 1) {
      const result = await service("alice").submit("ws-a", "p1", `key-${i}`);
      assert.equal(result.status, "created");
      if (i === 0) first = result.job;
    }
    assert.equal((await service("alice").submit("ws-a", "p1", "overflow")).status, "not_accepted");
    assert.equal((await service("alice").submit("ws-a", "p1", "key-0")).status, "existing");
    assert.equal((await service("viewer").cancelQueued("ws-a", first.id)).status, "not_cancelled");
    assert.equal((await service("alice").cancelQueued("ws-a", first.id)).status, "cancelled");
    assert.equal((await service("alice").submit("ws-a", "p1", "overflow")).status, "created");
  });

  it("holds running slots until the matching worker completes; duplicate completion is harmless", async () => {
    const jobs = [];
    for (let i = 0; i < 3; i += 1) jobs.push((await service("alice").submit("ws-a", "p1", `run-${i}`)).job);
    const worker = createSyntheticJobWorker(db);
    const one = await worker.claim(jobs[0].id);
    const two = await worker.claim(jobs[1].id);
    assert.equal(one.status, "claimed"); assert.equal(two.status, "claimed");
    assert.equal((await worker.claim(jobs[2].id)).status, "unavailable");
    assert.equal((await worker.claim(jobs[0].id)).status, "unavailable");
    assert.equal((await service("alice").cancelQueued("ws-a", jobs[0].id)).status, "not_cancelled");
    assert.equal((await worker.finish(jobs[0].id, "wrong-token", "succeeded")).status, "unavailable");
    assert.equal((await worker.finish(jobs[0].id, one.token, "succeeded")).status, "finished");
    assert.equal((await worker.finish(jobs[0].id, one.token, "succeeded")).status, "unavailable");
    assert.equal((await worker.claim(jobs[2].id)).status, "claimed");
  });

  it("shares the running limit across workspaces in the same database", async () => {
    const first = (await service("alice").submit("ws-a", "p1", "a1")).job;
    const second = (await service("alice").submit("ws-a", "p1", "a2")).job;
    const third = (await service("outsider").submit("ws-b", "p3", "b1")).job;
    const worker = createSyntheticJobWorker(db);
    const one = await worker.claim(first.id);
    assert.equal((await worker.claim(second.id)).status, "claimed");
    assert.equal((await worker.claim(third.id)).status, "unavailable");
    assert.equal((await worker.finish(first.id, one.token, "failed")).status, "finished");
    assert.equal((await worker.claim(third.id)).status, "claimed");
  });

  it("will not start queued work after the requester is revoked or the project archived", async () => {
    const a = (await service("bob").submit("ws-a", "p1", "revoke")).job;
    const b = (await service("alice").submit("ws-a", "p2", "archive")).job;
    sqlite.prepare("UPDATE pmsig_r1_memberships SET active=0 WHERE workspace_id=? AND user_id=?").run("ws-a", "bob");
    sqlite.prepare("UPDATE pmsig_r1_projects SET archived=1 WHERE project_id=?").run("p2");
    const worker = createSyntheticJobWorker(db);
    assert.equal((await worker.claim(a.id)).status, "unavailable");
    assert.equal((await worker.claim(b.id)).status, "unavailable");
  });

  it("runs only the fixed no-input synthetic task", async () => {
    const job = (await service("alice").submit("ws-a", "p1", "demo")).job;
    assert.equal((await runSyntheticJob(createSyntheticJobWorker(db), job.id)).job.state, "succeeded");
    assert.equal((await runSyntheticJob(createSyntheticJobWorker(db), job.id)).status, "unavailable");
  });

  it("allows at most two simultaneous claims across separate SQLite connections", async () => {
    const parent = resolve(tmpdir());
    const directory = resolve(mkdtempSync(join(parent, "pmsig-jobs-")));
    const rel = relative(parent, directory);
    assert.ok(rel && !rel.startsWith("..") && !isAbsolute(rel) && basename(directory).startsWith("pmsig-jobs-"));
    const path = join(directory, "synthetic.sqlite");
    let disk;
    const workers = [];
    try {
      disk = new DatabaseSync(path); seed(disk);
      const diskService = createSyntheticJobService(adapter(disk), { userId: "alice" });
      const ids = [];
      for (let i = 0; i < 6; i += 1) ids.push((await diskService.submit("ws-a", "p1", `parallel-${i}`)).job.id);
      disk.close(); disk = null;
      const gate = new SharedArrayBuffer(4);
      const readiness = [];
      const results = [];
      for (const jobId of [...ids, ids[0]]) {
        const worker = new Worker(new URL("./job_claim_worker.mjs", import.meta.url), { workerData: { path, gate, jobId } });
        workers.push(worker);
        readiness.push(new Promise((resolveReady, reject) => {
          worker.once("error", reject);
          worker.once("message", (message) => message.ready ? resolveReady() : reject(new Error("Worker failed before ready")));
        }));
        results.push(new Promise((resolveResult, reject) => {
          worker.on("error", reject);
          worker.on("message", (message) => { if (message.error) reject(new Error(message.error)); else if (message.result) resolveResult(message.result); });
        }));
      }
      await Promise.all(readiness);
      Atomics.store(new Int32Array(gate), 0, 1); Atomics.notify(new Int32Array(gate), 0, workers.length);
      const claimed = (await Promise.all(results)).filter((result) => result.status === "claimed");
      assert.equal(claimed.length, 2);
      assert.equal(new Set(claimed.map((result) => result.job.id)).size, 2);
      disk = new DatabaseSync(path);
      assert.equal(disk.prepare("SELECT COUNT(*) AS count FROM pmsig_r1_synthetic_jobs WHERE state='running'").get().count, 2);
    } finally {
      await Promise.all(workers.map((worker) => worker.terminate()));
      if (disk) disk.close();
      rmSync(directory, { recursive: true, force: true });
    }
  });

  it("creates only one job for simultaneous duplicate submissions", async () => {
    const parent = resolve(tmpdir());
    const directory = resolve(mkdtempSync(join(parent, "pmsig-jobs-")));
    const rel = relative(parent, directory);
    assert.ok(rel && !rel.startsWith("..") && !isAbsolute(rel) && basename(directory).startsWith("pmsig-jobs-"));
    const path = join(directory, "synthetic.sqlite");
    let disk;
    const workers = [];
    try {
      disk = new DatabaseSync(path); seed(disk); disk.close(); disk = null;
      const gate = new SharedArrayBuffer(4);
      const readiness = [];
      const results = [];
      for (let i = 0; i < 5; i += 1) {
        const worker = new Worker(new URL("./job_claim_worker.mjs", import.meta.url), { workerData: { path, gate, mode: "submit" } });
        workers.push(worker);
        readiness.push(new Promise((ready, reject) => {
          worker.once("error", reject);
          worker.once("message", (message) => message.ready ? ready() : reject(new Error("Worker failed before ready")));
        }));
        results.push(new Promise((done, reject) => {
          worker.on("error", reject);
          worker.on("message", (message) => { if (message.error) reject(new Error(message.error)); else if (message.result) done(message.result); });
        }));
      }
      await Promise.all(readiness);
      Atomics.store(new Int32Array(gate), 0, 1); Atomics.notify(new Int32Array(gate), 0, workers.length);
      const responses = await Promise.all(results);
      assert.equal(responses.filter((result) => result.status === "created").length, 1);
      assert.equal(responses.filter((result) => result.status === "existing").length, 4);
      assert.equal(new Set(responses.map((result) => result.job.id)).size, 1);
      disk = new DatabaseSync(path);
      assert.equal(disk.prepare("SELECT COUNT(*) AS count FROM pmsig_r1_synthetic_jobs").get().count, 1);
    } finally {
      await Promise.all(workers.map((worker) => worker.terminate()));
      if (disk) disk.close();
      rmSync(directory, { recursive: true, force: true });
    }
  });
});
