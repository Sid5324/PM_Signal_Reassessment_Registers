import { afterEach, beforeEach, describe, it } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, isAbsolute, join, relative, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { Worker } from "node:worker_threads";
import { createProductService } from "../src/product-service.mjs";
import { createProjectService } from "../src/project-service.mjs";

let sqlite;
let db;
function seed(database) {
  database.exec("PRAGMA foreign_keys = ON");
  for (const migration of ["0001_project_context.sql", "0004_product_revisions.sql"]) database.exec(readFileSync(new URL(`../migrations/${migration}`, import.meta.url), "utf8"));
  const now = "2026-12-19T00:00:00.000Z";
  database.prepare("INSERT INTO pmsig_r1_workspaces (workspace_id,name,created_at) VALUES (?,?,?)").run("ws-a", "A", now);
  const member = database.prepare("INSERT INTO pmsig_r1_memberships (workspace_id,user_id,role,active) VALUES (?,?,?,?)");
  member.run("ws-a", "alice", "owner", 1); member.run("ws-a", "bob", "editor", 1);
  member.run("ws-a", "viewer", "viewer", 1); member.run("ws-a", "revoked", "editor", 0);
  database.prepare("INSERT INTO pmsig_r1_projects (project_id,workspace_id,name,research_question,created_at,updated_at) VALUES (?,?,?,?,?,?)").run("p1", "ws-a", "Research", "Why?", now, now);
}
function adapter(database) { return { prepare(sql) { return { bind(...params) { return {
  async first() { return database.prepare(sql).get(...params) ?? null; },
  async all() { return { results: database.prepare(sql).all(...params) }; },
}; } }; } }; }
beforeEach(() => { sqlite = new DatabaseSync(":memory:"); seed(sqlite); db = adapter(sqlite); });
afterEach(() => sqlite.close());
const service = (actor) => createProductService(db, { userId: actor });

describe("workspace-scoped product comparison setup", () => {
  it("adds up to three products, rejects duplicates, and reuses a removed slot", async () => {
    assert.deepEqual((await service("viewer").list("ws-a", "p1")).products, []);
    assert.equal((await service("alice").add("ws-a", "p1", 0, { name: " Atlas " })).revision, 1);
    assert.equal((await service("bob").add("ws-a", "p1", 1, { name: "ＡＴＬＡＳ" })).status, "duplicate");
    assert.equal((await service("bob").add("ws-a", "p1", 1, { name: "Nova" })).product.slot, 2);
    assert.equal((await service("alice").add("ws-a", "p1", 2, { name: "Orbit" })).product.slot, 3);
    assert.equal((await service("alice").add("ws-a", "p1", 3, { name: "Fourth" })).status, "full");
    assert.equal((await service("bob").remove("ws-a", "p1", 3, 2)).revision, 4);
    assert.equal((await service("bob").add("ws-a", "p1", 4, { name: "Fourth" })).product.slot, 2);
    const listed = await service("alice").list("ws-a", "p1");
    assert.equal(listed.revision, 5);
    assert.deepEqual(listed.products.map((item) => item.name), ["Atlas", "Fourth", "Orbit"]);
  });

  it("denies unauthorized changes, cross-workspace reads and archived projects", async () => {
    for (const actor of ["viewer", "revoked", "outsider"]) assert.equal((await service(actor).add("ws-a", "p1", 0, { name: "Atlas" })).status, "not_found");
    assert.equal(await service("outsider").list("ws-a", "p1"), null);
    assert.equal(await service("alice").list("ws-b", "p1"), null);
    sqlite.prepare("UPDATE pmsig_r1_projects SET archived=1 WHERE project_id=?").run("p1");
    assert.equal((await service("alice").add("ws-a", "p1", 0, { name: "Atlas" })).status, "conflict");
  });

  it("uses the same revision for project edits and product changes", async () => {
    assert.equal((await service("alice").add("ws-a", "p1", 0, { name: "Atlas" })).status, "added");
    const projects = createProjectService(db, { userId: "bob" });
    assert.equal((await projects.change("ws-a", "p1", 0, "edit", { name: "Stale", researchQuestion: "Why?" })).status, "conflict");
    assert.equal((await projects.change("ws-a", "p1", 1, "edit", { name: "Current", researchQuestion: "Why?" })).status, "updated");
    assert.equal((await service("alice").remove("ws-a", "p1", 1, 1)).status, "conflict");
    assert.equal((await service("alice").remove("ws-a", "p1", 2, 1)).revision, 3);
  });

  it("validates labels, revisions and slots", async () => {
    assert.equal((await service("alice").add("ws-a", "p1", 0, { name: " " })).status, "invalid");
    assert.equal((await service("alice").add("ws-a", "p1", -1, { name: "x" })).status, "invalid");
    assert.equal((await service("alice").remove("ws-a", "p1", 0, 4)).status, "invalid");
    assert.throws(() => createProductService(db, null), TypeError);
  });

  it("blocks direct product updates that could bypass the project revision", async () => {
    await service("alice").add("ws-a", "p1", 0, { name: "Atlas" });
    assert.throws(() => sqlite.prepare("UPDATE pmsig_r1_project_products SET name=? WHERE workspace_id=? AND project_id=? AND slot=?").run("Bypass", "ws-a", "p1", 1));
    assert.equal((await service("alice").list("ws-a", "p1")).revision, 1);
  });

  it("refuses mutations if a required revision trigger is missing", async () => {
    sqlite.exec("DROP TRIGGER pmsig_r1_product_insert_revision");
    assert.equal((await service("alice").add("ws-a", "p1", 0, { name: "Atlas" })).status, "unavailable");
    assert.equal(sqlite.prepare("SELECT COUNT(*) AS count FROM pmsig_r1_project_products").get().count, 0);
    assert.equal(sqlite.prepare("SELECT revision FROM pmsig_r1_projects WHERE project_id='p1'").get().revision, 0);
  });

  it("refuses removal if a required revision trigger is missing", async () => {
    await service("alice").add("ws-a", "p1", 0, { name: "Atlas" });
    sqlite.exec("DROP TRIGGER pmsig_r1_product_delete_revision");
    assert.equal((await service("alice").remove("ws-a", "p1", 1, 1)).status, "unavailable");
    assert.equal((await service("alice").list("ws-a", "p1")).products.length, 1);
  });

  it("allows only one simultaneous change using the same revision", async () => {
    const parent = resolve(tmpdir());
    const directory = resolve(mkdtempSync(join(parent, "pmsig-products-")));
    const rel = relative(parent, directory);
    assert.ok(rel && !rel.startsWith("..") && !isAbsolute(rel) && basename(directory).startsWith("pmsig-products-"));
    const path = join(directory, "synthetic.sqlite");
    let disk;
    const workers = [];
    try {
      disk = new DatabaseSync(path); seed(disk); disk.close(); disk = null;
      const gate = new SharedArrayBuffer(4);
      const ready = [];
      const results = [];
      for (const [actor, name] of [["alice", "Atlas"], ["bob", "Nova"]]) {
        const worker = new Worker(new URL("./workspace_worker.mjs", import.meta.url), { workerData: { path, gate, mode: "product", actor, name } });
        workers.push(worker);
        ready.push(new Promise((resolveReady, reject) => { worker.once("error", reject); worker.once("message", (message) => message.ready ? resolveReady() : reject(new Error("Worker failed before ready"))); }));
        results.push(new Promise((done, reject) => { worker.on("error", reject); worker.on("message", (message) => { if (message.error) reject(new Error(message.error)); else if (message.result) done(message.result); }); }));
      }
      await Promise.all(ready);
      Atomics.store(new Int32Array(gate), 0, 1); Atomics.notify(new Int32Array(gate), 0, workers.length);
      const responses = await Promise.all(results);
      assert.equal(responses.filter((value) => value.status === "added").length, 1);
      assert.equal(responses.filter((value) => value.status === "conflict").length, 1);
      disk = new DatabaseSync(path);
      assert.equal(disk.prepare("SELECT COUNT(*) AS count FROM pmsig_r1_project_products").get().count, 1);
      assert.equal(disk.prepare("SELECT revision FROM pmsig_r1_projects WHERE project_id='p1'").get().revision, 1);
    } finally {
      await Promise.all(workers.map((worker) => worker.terminate()));
      if (disk) disk.close();
      rmSync(directory, { recursive: true, force: true });
    }
  });
});
