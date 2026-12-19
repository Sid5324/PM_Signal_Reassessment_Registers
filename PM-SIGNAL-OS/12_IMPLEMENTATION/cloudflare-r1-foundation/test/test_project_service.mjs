import { afterEach, beforeEach, describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { createProjectService } from "../src/project-service.mjs";

let sqlite;
let db;

// Executes the actual service SQL against SQLite; this adapter is not D1.
function adapter(database) {
  return { prepare(sql) { return { bind(...params) { return {
    async first() { return database.prepare(sql).get(...params) ?? null; },
    async all() { return { results: database.prepare(sql).all(...params) }; },
  }; } }; } };
}

beforeEach(() => {
  sqlite = new DatabaseSync(":memory:");
  sqlite.exec("PRAGMA foreign_keys = ON");
  sqlite.exec(readFileSync(new URL("../migrations/0001_project_context.sql", import.meta.url), "utf8"));
  const now = "2026-12-19T00:00:00.000Z";
  for (const workspace of ["ws-a", "ws-b"]) sqlite.prepare("INSERT INTO pmsig_r1_workspaces (workspace_id,name,created_at) VALUES (?,?,?)").run(workspace, workspace, now);
  const member = sqlite.prepare("INSERT INTO pmsig_r1_memberships (workspace_id,user_id,role,active) VALUES (?,?,?,?)");
  member.run("ws-a", "alice", "owner", 1);
  member.run("ws-a", "bob", "editor", 1);
  member.run("ws-a", "viewer", "viewer", 1);
  member.run("ws-a", "revoked", "editor", 0);
  member.run("ws-b", "outsider", "owner", 1);
  db = adapter(sqlite);
});

afterEach(() => sqlite.close());

const service = (id) => createProjectService(db, { userId: id });
const valid = { name: "Product research", researchQuestion: "What should we improve?" };

describe("workspace-scoped project service", () => {
  it("fails closed when the trusted adapter supplies no usable principal", () => {
    assert.throws(() => createProjectService(db, null), TypeError);
    assert.throws(() => createProjectService(db, { userId: "" }), TypeError);
    assert.throws(() => createProjectService(null, { userId: "alice" }), TypeError);
  });

  it("creates, reads, edits, archives and restores for authorized members", async () => {
    const created = await service("alice").create("ws-a", valid);
    assert.equal(created.status, "created");
    const id = created.project.id;
    assert.equal((await service("viewer").get("ws-a", id)).name, valid.name);
    assert.equal((await service("bob").list("ws-a")).items.length, 1);
    const edited = await service("bob").change("ws-a", id, 0, "edit", { name: "Edited", researchQuestion: "Why?" });
    assert.equal(edited.status, "updated");
    assert.equal(edited.project.revision, 1);
    const archived = await service("alice").change("ws-a", id, 1, "archive");
    assert.equal(archived.project.archived, true);
    assert.equal((await service("bob").change("ws-a", id, 2, "edit", valid)).status, "conflict");
    const restored = await service("bob").change("ws-a", id, 2, "restore");
    assert.equal(restored.project.archived, false);
    assert.equal(restored.project.revision, 3);
  });

  it("denies absent, revoked, viewer and cross-workspace writes without leaking a project", async () => {
    const created = await service("alice").create("ws-a", valid);
    for (const user of ["viewer", "revoked", "outsider", "nobody"]) {
      assert.equal((await service(user).create("ws-a", valid)).status, "not_found");
      assert.equal((await service(user).change("ws-a", created.project.id, 0, "edit", valid)).status, "not_found");
    }
    for (const user of ["revoked", "outsider", "nobody"]) {
      assert.equal(await service(user).get("ws-a", created.project.id), null);
      assert.deepEqual((await service(user).list("ws-a")).items, []);
    }
    assert.equal(await service("outsider").get("ws-b", created.project.id), null);
  });

  it("rejects stale edits and does not overwrite the newer result", async () => {
    const { project } = await service("alice").create("ws-a", valid);
    assert.equal((await service("alice").change("ws-a", project.id, 0, "edit", { ...valid, name: "First" })).status, "updated");
    assert.equal((await service("bob").change("ws-a", project.id, 0, "edit", { ...valid, name: "Stale" })).status, "conflict");
    assert.equal((await service("alice").get("ws-a", project.id)).name, "First");
  });

  it("rechecks membership in the update itself when access is revoked before execution", async () => {
    const { project } = await service("alice").create("ws-a", valid);
    let revoked = false;
    const intercept = { prepare(sql) {
      const statement = db.prepare(sql);
      return { bind(...params) {
        const bound = statement.bind(...params);
        return { async first() {
          if (!revoked && sql.startsWith("UPDATE pmsig_r1_projects")) {
            sqlite.prepare("UPDATE pmsig_r1_memberships SET active=0 WHERE workspace_id=? AND user_id=?").run("ws-a", "bob");
            revoked = true;
          }
          return bound.first();
        } };
      } };
    } };
    const editor = createProjectService(intercept, { userId: "bob" });
    assert.equal((await editor.change("ws-a", project.id, 0, "edit", valid)).status, "not_found");
    assert.equal((await service("alice").get("ws-a", project.id)).revision, 0);
  });

  it("validates inputs and binds hostile strings as data", async () => {
    assert.equal((await service("alice").create("ws-a", { name: " ", researchQuestion: "x" })).status, "invalid");
    assert.equal((await service("alice").create("ws-a", { name: "x".repeat(121), researchQuestion: "x" })).status, "invalid");
    assert.equal((await service("alice").create("ws-a' OR 1=1--", valid)).status, "invalid");
    const hostile = "Research'); DROP TABLE pmsig_r1_projects; --";
    const created = await service("alice").create("ws-a", { name: hostile, researchQuestion: "x" });
    assert.equal(created.project.name, hostile);
    assert.equal((await service("alice").get("ws-a", created.project.id)).name, hostile);
    assert.equal((await service("alice").change("ws-a", created.project.id, -1, "archive")).status, "invalid");
    assert.equal((await service("alice").change("ws-a", created.project.id, 0, "delete")).status, "invalid");
  });

  it("paginates deterministically and bounds each response to fifty projects", async () => {
    for (let n = 0; n < 51; n += 1) assert.equal((await service("alice").create("ws-a", valid)).status, "created");
    const first = await service("alice").list("ws-a");
    const second = await service("alice").list("ws-a", first.next);
    assert.equal(first.items.length, 50);
    assert.equal(second.items.length, 1);
    assert.equal(second.next, null);
    assert.equal(new Set([...first.items, ...second.items].map((p) => p.id)).size, 51);
    const plan = sqlite.prepare("EXPLAIN QUERY PLAN SELECT project_id FROM pmsig_r1_projects WHERE workspace_id=? AND project_id>? ORDER BY project_id LIMIT 51").all("ws-a", "");
    assert.ok(plan.some((row) => row.detail.includes("pmsig_r1_projects_workspace_id")));
  });
});
