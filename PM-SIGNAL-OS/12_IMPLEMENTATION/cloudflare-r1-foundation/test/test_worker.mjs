import { afterEach, before, beforeEach, describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { exportJWK, generateKeyPair, SignJWT } from "jose";
import { createAccessAuthenticator } from "../src/access-identity.mjs";
import defaultWorker, { createWorker } from "../src/worker.mjs";

const origin = "https://app.example.test";
const config = { teamHost: "example-team.cloudflareaccess.com", audience: "a".repeat(64) };
const owner = "7335d417-61da-459d-899c-0a01c76a2f94";
const viewer = "13c28a70-53d0-4fc7-963e-ac4735b37e56";
const newcomer = "9716a7c7-a5b0-4f87-b444-b31f74a66e90";
let tokens;
let authenticator;
let sqlite;
let db;
let worker;
let env;

before(async () => {
  const pair = await generateKeyPair("RS256", { extractable: true });
  const jwks = { keys: [{ ...await exportJWK(pair.publicKey), kid: "fixture", alg: "RS256", use: "sig" }] };
  authenticator = createAccessAuthenticator(config, { fetcher: async () => Response.json(jwks) });
  const time = Math.floor(Date.now() / 1000);
  tokens = {};
  for (const [label, sub] of Object.entries({ owner, viewer, newcomer })) tokens[label] = await new SignJWT({
    iss: `https://${config.teamHost}`, aud: [config.audience], sub, type: "app", iat: time, nbf: time - 1, exp: time + 300,
  }).setProtectedHeader({ alg: "RS256", kid: "fixture" }).sign(pair.privateKey);
});

beforeEach(() => {
  sqlite = new DatabaseSync(":memory:");
  sqlite.exec("PRAGMA foreign_keys = ON");
  for (const migration of ["0001_project_context.sql", "0002_synthetic_jobs.sql", "0003_workspace_creation.sql", "0004_product_revisions.sql", "0005_product_receipts.sql"]) sqlite.exec(readFileSync(new URL(`../migrations/${migration}`, import.meta.url), "utf8"));
  sqlite.prepare("INSERT INTO pmsig_r1_workspaces (workspace_id,name,created_at) VALUES (?,?,?)").run("ws-a", "A", "2026-12-19T00:00:00.000Z");
  const member = sqlite.prepare("INSERT INTO pmsig_r1_memberships (workspace_id,user_id,role,active) VALUES (?,?,?,?)");
  member.run("ws-a", `cf_example-team_${owner}`, "owner", 1);
  member.run("ws-a", `cf_example-team_${viewer}`, "viewer", 1);
  db = { prepare(sql) { return { bind(...params) { return { sql, params,
    async first() { return sqlite.prepare(sql).get(...params) ?? null; },
    async all() { return { results: sqlite.prepare(sql).all(...params) }; },
  }; } }; }, async batch(statements) {
    sqlite.exec("BEGIN");
    try {
      const result = statements.map(({ sql, params }) => ({ success: true, meta: { changes: sqlite.prepare(sql).run(...params).changes } }));
      sqlite.exec("COMMIT"); return result;
    } catch (error) { sqlite.exec("ROLLBACK"); throw error; }
  } };
  worker = createWorker(() => authenticator);
  env = { DB: db, ACCESS_TEAM_HOST: config.teamHost, ACCESS_AUDIENCE: config.audience, APP_ORIGIN: origin };
});

afterEach(() => sqlite.close());

function request(path, { method = "GET", token = tokens.owner, body, requestOrigin = origin } = {}) {
  const headers = new Headers();
  if (token !== null) headers.set("Cf-Access-Jwt-Assertion", token);
  if (method !== "GET") { headers.set("Origin", requestOrigin); headers.set("Content-Type", "application/json"); }
  return new Request(`${origin}${path}`, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
}

describe("Cloudflare Worker composition", () => {
  it("fails closed with missing production configuration", async () => {
    assert.equal((await defaultWorker.fetch(request("/api/workspaces/ws-a/projects"), {})).status, 503);
    assert.equal((await worker.fetch(request("/api/workspaces/ws-a/projects"), { ...env, APP_ORIGIN: "http://invalid.test" })).status, 503);
    assert.equal((await worker.fetch(request("/api/me"), { ...env, DB: undefined })).status, 503);
  });

  it("handles a signed project and synthetic job workflow without exposing claim tokens", async () => {
    const projects = "/api/workspaces/ws-a/projects";
    const jobs = "/api/workspaces/ws-a/synthetic-jobs";
    const createdProject = await worker.fetch(request(projects, { method: "POST", body: { name: "Research", researchQuestion: "Why?" } }), env);
    assert.equal(createdProject.status, 201);
    const project = (await createdProject.json()).project;
    const create = () => worker.fetch(request(jobs, { method: "POST", body: { projectId: project.id, idempotencyKey: "once" } }), env);
    const created = await create();
    assert.equal(created.status, 201);
    const job = (await created.json()).job;
    assert.equal(job.state, "queued");
    assert.equal(Object.hasOwn(job, "token"), false);
    const repeated = await create();
    assert.equal(repeated.status, 200);
    assert.equal((await repeated.json()).repeated, true);
    assert.equal((await worker.fetch(request(`${jobs}/${job.id}`, { token: tokens.viewer }), env)).status, 200);
    assert.equal((await worker.fetch(request(`${jobs}/${job.id}/cancel`, { method: "POST", token: tokens.viewer, body: {} }), env)).status, 404);
    assert.equal((await worker.fetch(request(`${jobs}/${job.id}/claim`, { method: "POST", body: {} }), env)).status, 404);
    assert.equal((await worker.fetch(request(`${jobs}/${job.id}/cancel`, { method: "POST", body: {} }), env)).status, 200);
  });

  it("denies unverified or cross-origin requests and unsupported job payloads", async () => {
    const path = "/api/workspaces/ws-a/synthetic-jobs";
    assert.equal((await worker.fetch(request(path, { token: null }), env)).status, 401);
    assert.equal((await worker.fetch(request(path, { method: "POST", requestOrigin: "https://attacker.test", body: {} }), env)).status, 403);
    assert.equal((await worker.fetch(request(path, { method: "POST", body: { projectId: "p", idempotencyKey: "x", kind: "external" } }), env)).status, 400);
    assert.equal((await worker.fetch(request("/api/workspaces/ws-a/synthetic-jobs?other=1"), env)).status, 404);
  });

  it("creates a workspace with an owner atomically through the signed API", async () => {
    const response = await worker.fetch(request("/api/workspaces", { method: "POST", body: { name: "New", idempotencyKey: "once" } }), env);
    assert.equal(response.status, 201);
    const workspace = (await response.json()).workspace;
    assert.equal(workspace.role, "owner");
    const repeated = await worker.fetch(request("/api/workspaces", { method: "POST", body: { name: "New", idempotencyKey: "once" } }), env);
    assert.equal((await repeated.json()).workspace.id, workspace.id);
    const listed = await worker.fetch(request("/api/workspaces"), env);
    assert.ok((await listed.json()).items.some((item) => item.id === workspace.id));
    assert.equal((await worker.fetch(request("/api/workspaces", { method: "POST", body: { name: "Other", idempotencyKey: "x" }, requestOrigin: "https://attacker.test" }), env)).status, 403);
  });

  it("lets an owner add a verified identity and protects the final owner", async () => {
    const me = await worker.fetch(request("/api/me", { token: tokens.newcomer }), env);
    const userId = (await me.json()).userId;
    const members = "/api/workspaces/ws-a/members";
    assert.equal((await worker.fetch(request(members, { method: "POST", token: tokens.viewer, body: { userId, role: "editor" } }), env)).status, 409);
    assert.equal((await worker.fetch(request(members, { method: "POST", body: { userId, role: "editor" } }), env)).status, 201);
    assert.equal((await worker.fetch(request("/api/workspaces/ws-a/projects", { method: "POST", token: tokens.newcomer, body: { name: "Team", researchQuestion: "Why?" } }), env)).status, 201);
    assert.equal((await worker.fetch(request(`${members}/cf_example-team_${owner}`, { method: "PATCH", body: { role: "viewer", active: false, revision: 0 } }), env)).status, 409);
    assert.equal((await worker.fetch(request(`${members}/${userId}`, { method: "PATCH", body: { role: "editor", active: false, revision: 0 } }), env)).status, 200);
    assert.equal((await worker.fetch(request("/api/workspaces/ws-a/projects", { method: "POST", token: tokens.newcomer, body: { name: "Denied", researchQuestion: "Why?" } }), env)).status, 404);
  });

  it("protects signed product setup and detects stale project revisions", async () => {
    const projects = "/api/workspaces/ws-a/projects";
    const response = await worker.fetch(request(projects, { method: "POST", body: { name: "Research", researchQuestion: "Why?" } }), env);
    const project = (await response.json()).project;
    const path = `${projects}/${project.id}/products`;
    assert.equal((await worker.fetch(request(path, { method: "POST", token: tokens.viewer, body: { name: "Atlas", revision: 0, idempotencyKey: "viewer" } }), env)).status, 404);
    const added = await worker.fetch(request(path, { method: "POST", body: { name: "Atlas", revision: 0, idempotencyKey: "one" } }), env);
    assert.equal(added.status, 201);
    assert.equal((await added.json()).revision, 1);
    assert.equal((await worker.fetch(request(path, { method: "POST", body: { name: "Nova", revision: 0, idempotencyKey: "two" } }), env)).status, 409);
    assert.equal((await worker.fetch(request(path, { method: "POST", body: { name: "Atlas", revision: 0, idempotencyKey: "one" } }), env)).status, 200);
    const listed = await worker.fetch(request(path, { token: tokens.viewer }), env);
    assert.equal((await listed.json()).products[0].name, "Atlas");
    assert.equal((await worker.fetch(request(`${path}/1`, { method: "DELETE", body: { revision: 1, idempotencyKey: "three" } }), env)).status, 200);
  });

  it("rejects unauthorized and cross-origin product removal", async () => {
    const projects = "/api/workspaces/ws-a/projects";
    const created = await worker.fetch(request(projects, { method: "POST", body: { name: "Research", researchQuestion: "Why?" } }), env);
    const project = (await created.json()).project;
    const path = `${projects}/${project.id}/products`;
    await worker.fetch(request(path, { method: "POST", body: { name: "Atlas", revision: 0, idempotencyKey: "one" } }), env);
    assert.equal((await worker.fetch(request(path, { token: tokens.newcomer }), env)).status, 404);
    assert.equal((await worker.fetch(request(`${path}/1`, { method: "DELETE", token: tokens.viewer, body: { revision: 1, idempotencyKey: "two" } }), env)).status, 404);
    assert.equal((await worker.fetch(request(`${path}/1`, { method: "DELETE", body: { revision: 1, idempotencyKey: "two" }, requestOrigin: "https://attacker.test" }), env)).status, 403);
    assert.equal((await worker.fetch(request(`${path}/1`, { method: "DELETE", body: { revision: 1, idempotencyKey: "two", extra: true } }), env)).status, 400);
    assert.equal((await worker.fetch(request(`${path}/4`, { method: "DELETE", body: { revision: 1, idempotencyKey: "two" } }), env)).status, 404);
  });
});
