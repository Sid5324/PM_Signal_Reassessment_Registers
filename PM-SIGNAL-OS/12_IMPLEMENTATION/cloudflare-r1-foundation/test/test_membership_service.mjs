import { afterEach, beforeEach, describe, it } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, isAbsolute, join, relative, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { Worker } from "node:worker_threads";
import { createMembershipService } from "../src/membership-service.mjs";

let sqlite;
let db;
function seed(database, twoOwners = false) {
  database.exec("PRAGMA foreign_keys = ON");
  database.exec(readFileSync(new URL("../migrations/0001_project_context.sql", import.meta.url), "utf8"));
  const now = "2026-12-19T00:00:00.000Z";
  database.prepare("INSERT INTO pmsig_r1_workspaces (workspace_id,name,created_at) VALUES (?,?,?)").run("ws-a", "A", now);
  const insert = database.prepare("INSERT INTO pmsig_r1_memberships (workspace_id,user_id,role,active) VALUES (?,?,?,?)");
  insert.run("ws-a", "alice", "owner", 1);
  insert.run("ws-a", "bob", twoOwners ? "owner" : "editor", 1);
  insert.run("ws-a", "viewer", "viewer", 1);
  insert.run("ws-a", "revoked", "owner", 0);
}
function adapter(database) { return { prepare(sql) { return { bind(...params) { return {
  async first() { return database.prepare(sql).get(...params) ?? null; },
  async all() { return { results: database.prepare(sql).all(...params) }; },
}; } }; } }; }
beforeEach(() => { sqlite = new DatabaseSync(":memory:"); seed(sqlite); db = adapter(sqlite); });
afterEach(() => sqlite.close());
const service = (actor) => createMembershipService(db, { userId: actor });

describe("workspace membership service", () => {
  it("lets active owners add, list, change and revoke members", async () => {
    assert.equal((await service("alice").add("ws-a", "carol", "editor")).status, "added");
    assert.equal((await service("alice").add("ws-a", "carol", "owner")).status, "not_added");
    assert.equal((await service("alice").change("ws-a", "carol", "viewer", false, 0)).member.active, false);
    assert.equal((await service("alice").change("ws-a", "carol", "editor", true, 1)).member.role, "editor");
    assert.equal((await service("alice").list("ws-a")).items.length, 5);
  });

  it("rejects viewer, editor, revoked and foreign workspace management", async () => {
    for (const actor of ["bob", "viewer", "revoked", "outsider"]) {
      assert.equal((await service(actor).add("ws-a", "mallory", "owner")).status, "not_added");
      assert.equal((await service(actor).change("ws-a", "alice", "viewer", false, 0)).status, "not_updated");
      assert.deepEqual((await service(actor).list("ws-a")).items, []);
    }
    assert.equal((await service("alice").add("ws-b", "mallory", "owner")).status, "not_added");
  });

  it("does not allow removing or demoting the last active owner", async () => {
    assert.equal((await service("alice").change("ws-a", "alice", "editor", true, 0)).status, "not_updated");
    assert.equal((await service("alice").change("ws-a", "alice", "owner", false, 0)).status, "not_updated");
    assert.equal((await service("alice").change("ws-a", "bob", "owner", true, 0)).status, "updated");
    assert.equal((await service("alice").change("ws-a", "alice", "editor", true, 0)).status, "updated");
    assert.equal((await service("bob").change("ws-a", "bob", "viewer", false, 1)).status, "not_updated");
  });

  it("validates roles, identifiers and active flags", async () => {
    assert.equal((await service("alice").add("ws-a", "user", "admin")).status, "invalid");
    assert.equal((await service("alice").add("ws-a", "bad user", "viewer")).status, "invalid");
    assert.equal((await service("alice").change("ws-a", "bob", "editor", "false", 0)).status, "invalid");
    assert.throws(() => createMembershipService(db, null), TypeError);
  });

  it("rejects stale role changes after another owner revokes access", async () => {
    assert.equal((await service("alice").change("ws-a", "bob", "editor", false, 0)).member.revision, 1);
    assert.equal((await service("alice").change("ws-a", "bob", "owner", true, 0)).status, "not_updated");
    assert.equal(sqlite.prepare("SELECT active FROM pmsig_r1_memberships WHERE workspace_id=? AND user_id=?").get("ws-a", "bob").active, 0);
  });

  it("limits total membership rows per workspace, including inactive members", async () => {
    for (let i = 0; i < 46; i += 1) assert.equal((await service("alice").add("ws-a", `user-${i}`, "viewer")).status, "added");
    assert.equal((await service("alice").add("ws-a", "overflow", "viewer")).status, "not_added");
    assert.equal(sqlite.prepare("SELECT COUNT(*) AS count FROM pmsig_r1_memberships WHERE workspace_id=?").get("ws-a").count, 50);
  });

  it("preserves one owner when two owners demote themselves concurrently", async () => {
    const parent = resolve(tmpdir());
    const directory = resolve(mkdtempSync(join(parent, "pmsig-members-")));
    const rel = relative(parent, directory);
    assert.ok(rel && !rel.startsWith("..") && !isAbsolute(rel) && basename(directory).startsWith("pmsig-members-"));
    const path = join(directory, "synthetic.sqlite");
    let disk;
    const workers = [];
    try {
      disk = new DatabaseSync(path); seed(disk, true); disk.close(); disk = null;
      const gate = new SharedArrayBuffer(4);
      const readiness = [];
      const results = [];
      for (const actor of ["alice", "bob"]) {
        const worker = new Worker(new URL("./workspace_worker.mjs", import.meta.url), { workerData: { path, gate, mode: "demote", actor } });
        workers.push(worker);
        readiness.push(new Promise((ready, reject) => { worker.once("error", reject); worker.once("message", (message) => message.ready ? ready() : reject(new Error("Worker failed before ready"))); }));
        results.push(new Promise((done, reject) => { worker.on("error", reject); worker.on("message", (message) => { if (message.error) reject(new Error(message.error)); else if (message.result) done(message.result); }); }));
      }
      await Promise.all(readiness);
      Atomics.store(new Int32Array(gate), 0, 1); Atomics.notify(new Int32Array(gate), 0, workers.length);
      const responses = await Promise.all(results);
      assert.equal(responses.filter((value) => value.status === "updated").length, 1);
      disk = new DatabaseSync(path);
      assert.equal(disk.prepare("SELECT COUNT(*) AS count FROM pmsig_r1_memberships WHERE workspace_id='ws-a' AND role='owner' AND active=1").get().count, 1);
    } finally {
      await Promise.all(workers.map((worker) => worker.terminate()));
      if (disk) disk.close();
      rmSync(directory, { recursive: true, force: true });
    }
  });
});
