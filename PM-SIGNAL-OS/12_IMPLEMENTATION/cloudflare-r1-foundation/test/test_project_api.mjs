import { afterEach, before, beforeEach, describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { exportJWK, generateKeyPair, SignJWT } from "jose";
import { createAccessAuthenticator } from "../src/access-identity.mjs";
import { createProjectApi } from "../src/project-api.mjs";

const origin = "https://app.example.test";
const config = { teamHost: "example-team.cloudflareaccess.com", audience: "a".repeat(64) };
const ownerId = "7335d417-61da-459d-899c-0a01c76a2f94";
const viewerId = "13c28a70-53d0-4fc7-963e-ac4735b37e56";
const outsiderId = "9716a7c7-a5b0-4f87-b444-b31f74a66e90";
const workspacePath = "/api/workspaces/ws-a/projects";
let key;
let authenticate;
let tokens;
let sqlite;
let api;

before(async () => {
  const pair = await generateKeyPair("RS256", { extractable: true });
  key = pair.privateKey;
  const jwks = { keys: [{ ...await exportJWK(pair.publicKey), kid: "fixture", alg: "RS256", use: "sig" }] };
  authenticate = createAccessAuthenticator(config, { fetcher: async (url) => {
    assert.equal(String(url), `https://${config.teamHost}/cdn-cgi/access/certs`);
    return Response.json(jwks);
  } });
  const current = Math.floor(Date.now() / 1000);
  tokens = {};
  for (const [label, sub] of Object.entries({ owner: ownerId, viewer: viewerId, outsider: outsiderId })) {
    tokens[label] = await new SignJWT({ iss: `https://${config.teamHost}`, aud: [config.audience], sub, type: "app", iat: current, nbf: current - 1, exp: current + 300 })
      .setProtectedHeader({ alg: "RS256", kid: "fixture" }).sign(key);
  }
});

beforeEach(() => {
  sqlite = new DatabaseSync(":memory:");
  sqlite.exec("PRAGMA foreign_keys = ON");
  sqlite.exec(readFileSync(new URL("../migrations/0001_project_context.sql", import.meta.url), "utf8"));
  sqlite.prepare("INSERT INTO pmsig_r1_workspaces (workspace_id,name,created_at) VALUES (?,?,?)").run("ws-a", "Research", "2026-12-19T00:00:00.000Z");
  const insert = sqlite.prepare("INSERT INTO pmsig_r1_memberships (workspace_id,user_id,role,active) VALUES (?,?,?,?)");
  insert.run("ws-a", `cf_example-team_${ownerId}`, "owner", 1);
  insert.run("ws-a", `cf_example-team_${viewerId}`, "viewer", 1);
  const db = { prepare(sql) { return { bind(...params) { return {
    async first() { return sqlite.prepare(sql).get(...params) ?? null; },
    async all() { return { results: sqlite.prepare(sql).all(...params) }; },
  }; } }; } };
  api = createProjectApi({ db, authenticate, appOrigin: origin });
});

afterEach(() => sqlite.close());

function request(path, { method = "GET", token = tokens.owner, body, requestOrigin = origin, type = "application/json", extra = {} } = {}) {
  const headers = new Headers(extra);
  if (token !== null) headers.set("Cf-Access-Jwt-Assertion", token);
  if (method !== "GET") { if (requestOrigin !== null) headers.set("Origin", requestOrigin); if (type !== null) headers.set("Content-Type", type); }
  return new Request(`${origin}${path}`, { method, headers, body: body === undefined ? undefined : typeof body === "string" ? body : JSON.stringify(body) });
}

describe("protected project API", () => {
  it("creates, reads, edits, archives and restores using a verified identity", async () => {
    let response = await api(request(workspacePath, { method: "POST", body: { name: "Research", researchQuestion: "Why?" } }));
    assert.equal(response.status, 201);
    assert.equal(response.headers.get("Cache-Control"), "no-store");
    const project = (await response.json()).project;
    response = await api(request(`${workspacePath}/${project.id}`, { token: tokens.viewer }));
    assert.equal(response.status, 200);
    response = await api(request(`${workspacePath}/${project.id}`, { method: "PATCH", body: { name: "Edited", researchQuestion: "Why now?", revision: 0 } }));
    assert.equal((await response.json()).project.revision, 1);
    response = await api(request(`${workspacePath}/${project.id}/archive`, { method: "POST", body: { revision: 1 } }));
    assert.equal((await response.json()).project.archived, true);
    response = await api(request(`${workspacePath}/${project.id}/restore`, { method: "POST", body: { revision: 2 } }));
    assert.equal((await response.json()).project.archived, false);
  });

  it("denies unauthenticated, outsider, revoked and viewer writes", async () => {
    const created = await api(request(workspacePath, { method: "POST", body: { name: "Research", researchQuestion: "Why?" } }));
    const project = (await created.json()).project;
    assert.equal((await api(request(workspacePath, { token: null, extra: { "x-user-id": `cf_example-team_${ownerId}` } }))).status, 401);
    assert.equal((await api(request(`${workspacePath}/${project.id}`, { token: tokens.outsider }))).status, 404);
    assert.equal((await api(request(`${workspacePath}/${project.id}`, { method: "PATCH", token: tokens.viewer, body: { name: "x", researchQuestion: "y", revision: 0 } }))).status, 404);
    sqlite.prepare("UPDATE pmsig_r1_memberships SET active=0 WHERE user_id=?").run(`cf_example-team_${ownerId}`);
    assert.equal((await api(request(`${workspacePath}/${project.id}`))).status, 404);
  });

  it("rejects cross-origin mutations, unsupported media, malformed and oversized bodies", async () => {
    const valid = { name: "Research", researchQuestion: "Why?" };
    assert.equal((await api(request(workspacePath, { method: "POST", body: valid, requestOrigin: "https://attacker.test" }))).status, 403);
    assert.equal((await api(request(workspacePath, { method: "POST", body: valid, requestOrigin: null }))).status, 403);
    assert.equal((await api(request(workspacePath, { method: "POST", body: valid, type: "text/plain" }))).status, 400);
    assert.equal((await api(request(workspacePath, { method: "POST", body: "{" }))).status, 400);
    assert.equal((await api(request(workspacePath, { method: "POST", body: "x".repeat(66000), extra: { "Content-Length": "1" } }))).status, 400);
    assert.equal((await api(request(workspacePath, { method: "POST", body: '{"name":"x","researchQuestion":"y","__proto__":{}}' }))).status, 400);
    assert.equal(sqlite.prepare("SELECT COUNT(*) AS count FROM pmsig_r1_projects").get().count, 0);
  });

  it("accepts a maximum-length Unicode question within the bounded body", async () => {
    const response = await api(request(workspacePath, { method: "POST", body: { name: "Research", researchQuestion: "界".repeat(10000) } }));
    assert.equal(response.status, 201);
    assert.equal((await response.json()).project.researchQuestion.length, 10000);
  });

  it("reports stale revisions and rejects unsafe routes and pagination", async () => {
    const created = await api(request(workspacePath, { method: "POST", body: { name: "Research", researchQuestion: "Why?" } }));
    const id = (await created.json()).project.id;
    assert.equal((await api(request(`${workspacePath}/${id}`, { method: "PATCH", body: { name: "First", researchQuestion: "Why?", revision: 0 } }))).status, 200);
    assert.equal((await api(request(`${workspacePath}/${id}`, { method: "PATCH", body: { name: "Stale", researchQuestion: "Why?", revision: 0 } }))).status, 409);
    assert.equal((await api(request(`${workspacePath}?after=x&after=y`))).status, 400);
    assert.equal((await api(request(`${workspacePath}/../other`))).status, 404);
    assert.equal((await api(request(`${workspacePath}/${id}`, { method: "DELETE" }))).status, 405);
  });

  it("fails closed if an authenticator returns a malformed identity", async () => {
    const invalidApi = createProjectApi({ db: { prepare() {} }, authenticate: async () => ({ userId: "" }), appOrigin: origin });
    assert.equal((await invalidApi(request(workspacePath))).status, 401);
  });
});
