import { afterEach, beforeEach, describe, it } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, isAbsolute, join, relative, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { Worker } from "node:worker_threads";
import { createWorkspaceService } from "../src/workspace-service.mjs";

let sqlite;
let db;

function seed(database) {
  database.exec("PRAGMA foreign_keys = ON");
  for (const migration of ["0001_project_context.sql", "0003_workspace_creation.sql"]) database.exec(readFileSync(new URL(`../migrations/${migration}`, import.meta.url), "utf8"));
}

function adapter(database, failAt = -1) {
  return {
    prepare(sql) { return { bind(...params) { return { sql, params,
      async first() { return database.prepare(sql).get(...params) ?? null; },
      async all() { return { results: database.prepare(sql).all(...params) }; },
    }; } }; },
    async batch(statements) {
      database.exec("BEGIN");
      try {
        const results = statements.map(({ sql, params }, index) => {
          if (index === failAt) throw new Error("synthetic batch failure");
          return { success: true, meta: { changes: database.prepare(sql).run(...params).changes } };
        });
        database.exec("COMMIT");
        return results;
      } catch (error) { database.exec("ROLLBACK"); throw error; }
    },
  };
}

beforeEach(() => { sqlite = new DatabaseSync(":memory:"); seed(sqlite); db = adapter(sqlite); });
afterEach(() => sqlite.close());
const service = (user) => createWorkspaceService(db, { userId: user });

describe("workspace creation service", () => {
  it("fails closed without a principal or transactional batch", () => {
    assert.throws(() => createWorkspaceService(db, null), TypeError);
    assert.throws(() => createWorkspaceService({ prepare() {} }, { userId: "alice" }), TypeError);
  });

  it("atomically creates a workspace and owner, and deduplicates retries", async () => {
    const first = await service("alice").create({ name: "Research", idempotencyKey: "once" });
    assert.equal(first.status, "created");
    assert.equal(first.workspace.role, "owner");
    assert.equal((await service("alice").create({ name: "Research", idempotencyKey: "once" })).workspace.id, first.workspace.id);
    assert.equal((await service("alice").create({ name: "Other", idempotencyKey: "once" })).status, "conflict");
    assert.equal((await service("alice").list()).items.length, 1);
    assert.equal((await service("bob").list()).items.length, 0);
    assert.equal(sqlite.prepare("SELECT COUNT(*) AS count FROM pmsig_r1_memberships WHERE role='owner'").get().count, 1);
  });

  it("enforces the five-owner-workspace development limit and accepts old retries", async () => {
    let first;
    for (let i = 0; i < 5; i += 1) {
      const result = await service("alice").create({ name: "Research", idempotencyKey: `key-${i}` });
      assert.equal(result.status, "created");
      if (i === 0) first = result.workspace.id;
    }
    assert.equal((await service("alice").create({ name: "Overflow", idempotencyKey: "overflow" })).status, "not_accepted");
    assert.equal((await service("alice").create({ name: "Research", idempotencyKey: "key-0" })).workspace.id, first);
    assert.equal((await service("bob").create({ name: "Independent", idempotencyKey: "first" })).status, "created");
  });

  it("rolls back a workspace if owner creation fails", async () => {
    const faulty = createWorkspaceService(adapter(sqlite, 1), { userId: "alice" });
    await assert.rejects(faulty.create({ name: "Research", idempotencyKey: "once" }));
    assert.equal(sqlite.prepare("SELECT COUNT(*) AS count FROM pmsig_r1_workspaces").get().count, 0);
    assert.equal(sqlite.prepare("SELECT COUNT(*) AS count FROM pmsig_r1_memberships").get().count, 0);
  });

  it("rejects invalid input and does not expose a workspace after revocation", async () => {
    assert.equal((await service("alice").create({ name: " ", idempotencyKey: "a" })).status, "invalid");
    assert.equal((await service("alice").create({ name: "Research", idempotencyKey: "bad key" })).status, "invalid");
    const first = await service("alice").create({ name: "Research", idempotencyKey: "once" });
    sqlite.prepare("UPDATE pmsig_r1_memberships SET active=0 WHERE workspace_id=? AND user_id=?").run(first.workspace.id, "alice");
    assert.equal((await service("alice").list()).items.length, 0);
    assert.equal((await service("alice").create({ name: "Research", idempotencyKey: "once" })).status, "not_accepted");
  });

  it("does not add an owner to an existing workspace when a skipped creation reuses its ID", async () => {
    let existing;
    for (let i = 0; i < 5; i += 1) {
      const result = await service("alice").create({ name: "Research", idempotencyKey: `cap-${i}` });
      if (i === 0) existing = result.workspace.id;
    }
    const generated = [existing, "different-nonce"];
    const fixed = createWorkspaceService(db, { userId: "alice" }, { idFactory: () => generated.shift() });
    assert.equal((await fixed.create({ name: "Skipped", idempotencyKey: "skipped" })).status, "not_accepted");
    assert.equal(sqlite.prepare("SELECT COUNT(*) AS count FROM pmsig_r1_memberships WHERE workspace_id=?").get(existing).count, 1);
    assert.equal(sqlite.prepare("SELECT COUNT(*) AS count FROM pmsig_r1_workspace_creations").get().count, 5);
  });

  it("deduplicates simultaneous workspace creation using separate connections", async () => {
    const parent = resolve(tmpdir());
    const directory = resolve(mkdtempSync(join(parent, "pmsig-workspaces-")));
    const rel = relative(parent, directory);
    assert.ok(rel && !rel.startsWith("..") && !isAbsolute(rel) && basename(directory).startsWith("pmsig-workspaces-"));
    const path = join(directory, "synthetic.sqlite");
    let disk;
    const workers = [];
    try {
      disk = new DatabaseSync(path); seed(disk); disk.close(); disk = null;
      const gate = new SharedArrayBuffer(4);
      const readiness = [];
      const results = [];
      for (let i = 0; i < 5; i += 1) {
        const worker = new Worker(new URL("./workspace_worker.mjs", import.meta.url), { workerData: { path, gate, key: "same" } });
        workers.push(worker);
        readiness.push(new Promise((ready, reject) => { worker.once("error", reject); worker.once("message", (message) => message.ready ? ready() : reject(new Error("Worker failed before ready"))); }));
        results.push(new Promise((done, reject) => { worker.on("error", reject); worker.on("message", (message) => { if (message.error) reject(new Error(message.error)); else if (message.result) done(message.result); }); }));
      }
      await Promise.all(readiness);
      Atomics.store(new Int32Array(gate), 0, 1); Atomics.notify(new Int32Array(gate), 0, workers.length);
      const responses = await Promise.all(results);
      assert.equal(responses.filter((value) => value.status === "created").length, 1);
      assert.equal(responses.filter((value) => value.status === "existing").length, 4);
      assert.equal(new Set(responses.map((value) => value.workspace.id)).size, 1);
      disk = new DatabaseSync(path);
      assert.equal(disk.prepare("SELECT COUNT(*) AS count FROM pmsig_r1_workspaces").get().count, 1);
      assert.equal(disk.prepare("SELECT COUNT(*) AS count FROM pmsig_r1_memberships").get().count, 1);
    } finally {
      await Promise.all(workers.map((worker) => worker.terminate()));
      if (disk) disk.close();
      rmSync(directory, { recursive: true, force: true });
    }
  });

  it("enforces the workspace limit across simultaneous different requests", async () => {
    const parent = resolve(tmpdir());
    const directory = resolve(mkdtempSync(join(parent, "pmsig-workspaces-")));
    const rel = relative(parent, directory);
    assert.ok(rel && !rel.startsWith("..") && !isAbsolute(rel) && basename(directory).startsWith("pmsig-workspaces-"));
    const path = join(directory, "synthetic.sqlite");
    let disk;
    const workers = [];
    try {
      disk = new DatabaseSync(path); seed(disk); disk.close(); disk = null;
      const gate = new SharedArrayBuffer(4);
      const readiness = [];
      const results = [];
      for (let i = 0; i < 10; i += 1) {
        const worker = new Worker(new URL("./workspace_worker.mjs", import.meta.url), { workerData: { path, gate, key: `different-${i}` } });
        workers.push(worker);
        readiness.push(new Promise((ready, reject) => { worker.once("error", reject); worker.once("message", (message) => message.ready ? ready() : reject(new Error("Worker failed before ready"))); }));
        results.push(new Promise((done, reject) => { worker.on("error", reject); worker.on("message", (message) => { if (message.error) reject(new Error(message.error)); else if (message.result) done(message.result); }); }));
      }
      await Promise.all(readiness);
      Atomics.store(new Int32Array(gate), 0, 1); Atomics.notify(new Int32Array(gate), 0, workers.length);
      const responses = await Promise.all(results);
      assert.equal(responses.filter((value) => value.status === "created").length, 5);
      assert.equal(responses.filter((value) => value.status === "not_accepted").length, 5);
      disk = new DatabaseSync(path);
      for (const table of ["pmsig_r1_workspaces", "pmsig_r1_memberships", "pmsig_r1_workspace_creations"]) {
        // Table names are controlled by this test, not user input.
        assert.equal(disk.prepare(`SELECT COUNT(*) AS count FROM ${table}`).get().count, 5);
      }
    } finally {
      await Promise.all(workers.map((worker) => worker.terminate()));
      if (disk) disk.close();
      rmSync(directory, { recursive: true, force: true });
    }
  });
});
