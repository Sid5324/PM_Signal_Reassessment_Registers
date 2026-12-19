import { before, describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { exportJWK, generateKeyPair, SignJWT } from "jose";
import { createAccessAuthenticator } from "../src/access-identity.mjs";
import { createProjectService } from "../src/project-service.mjs";

const config = { teamHost: "example-team.cloudflareaccess.com", audience: "a".repeat(64) };
const issuer = `https://${config.teamHost}`;
const subject = "7335d417-61da-459d-899c-0a01c76a2f94";
let pair;
let otherPair;
let jwks;
let calls;
let authenticate;

before(async () => {
  pair = await generateKeyPair("RS256", { extractable: true });
  otherPair = await generateKeyPair("RS256", { extractable: true });
  jwks = { keys: [{ ...await exportJWK(pair.publicKey), kid: "fixture", alg: "RS256", use: "sig" }] };
  calls = [];
  authenticate = createAccessAuthenticator(config, { fetcher: async (url) => {
    calls.push(String(url));
    assert.equal(String(url), `${issuer}/cdn-cgi/access/certs`);
    return Response.json(jwks);
  } });
});

async function makeToken(overrides = {}, key = pair.privateKey, header = { alg: "RS256", kid: "fixture" }) {
  const current = Math.floor(Date.now() / 1000);
  return new SignJWT({ iss: issuer, aud: [config.audience], sub: subject, type: "app", iat: current, nbf: current - 1, exp: current + 300, ...overrides })
    .setProtectedHeader(header).sign(key);
}

function request(token, extra = {}) {
  const headers = new Headers(extra);
  if (token !== undefined) headers.set("Cf-Access-Jwt-Assertion", token);
  return new Request("https://app.example.test/", { headers });
}

describe("Cloudflare Access identity adapter", () => {
  it("fails closed on invalid server configuration", () => {
    for (const teamHost of ["http://example-team.cloudflareaccess.com", "evil.example.com", "example-team.cloudflareaccess.com.attacker.test", "-bad.cloudflareaccess.com"]) {
      assert.throws(() => createAccessAuthenticator({ ...config, teamHost }), TypeError);
    }
    assert.throws(() => createAccessAuthenticator({ ...config, audience: "bad" }), TypeError);
  });

  it("verifies a valid signed application assertion and uses only the configured key endpoint", async () => {
    const identity = await authenticate(request(await makeToken()));
    assert.deepEqual(identity, { userId: `cf_example-team_${subject}` });
    assert.deepEqual(calls, [`${issuer}/cdn-cgi/access/certs`]);
    assert.equal((await authenticate(request(await makeToken()))).userId, identity.userId);
    assert.equal(calls.length, 1);
  });

  it("rejects missing assertions and spoofed identity headers", async () => {
    assert.equal(await authenticate(request(undefined, { "x-user-id": subject, "cf-access-authenticated-user-email": "user@example.test" })), null);
    assert.equal(await authenticate(request("x".repeat(8193))), null);
    assert.equal(await authenticate(request("not-a-token")), null);
  });

  it("rejects invalid signature, issuer, audience, expiry and not-before claims", async () => {
    const current = Math.floor(Date.now() / 1000);
    const fixtures = [
      await makeToken({}, otherPair.privateKey),
      await makeToken({ iss: "https://other.cloudflareaccess.com" }),
      await makeToken({ aud: ["b".repeat(64)] }),
      await makeToken({ exp: current - 1 }),
      await makeToken({ nbf: current + 600 }),
      await makeToken({ iat: current - 90000 }),
      await makeToken({ iat: current + 600 }),
    ];
    for (const token of fixtures) assert.equal(await authenticate(request(token)), null);
  });

  it("verifies either configured rotation key and rejects an unknown key ID", async () => {
    const rotating = { keys: [jwks.keys[0], { ...await exportJWK(otherPair.publicKey), kid: "rotated", alg: "RS256", use: "sig" }] };
    const auth = createAccessAuthenticator(config, { fetcher: async () => Response.json(rotating) });
    assert.ok(await auth(request(await makeToken())));
    assert.ok(await auth(request(await makeToken({}, otherPair.privateKey, { alg: "RS256", kid: "rotated" }))));
    assert.equal(await auth(request(await makeToken({}, otherPair.privateKey, { alg: "RS256", kid: "unknown" }))), null);
  });

  it("rejects service tokens, missing claims, wrong token types and disallowed algorithms", async () => {
    const current = Math.floor(Date.now() / 1000);
    const missingNbf = await new SignJWT({ iss: issuer, aud: [config.audience], sub: subject, type: "app", iat: current, exp: current + 300 })
      .setProtectedHeader({ alg: "RS256", kid: "fixture" }).sign(pair.privateKey);
    const hs = await new SignJWT({ iss: issuer, aud: [config.audience], sub: subject, type: "app", iat: current, nbf: current - 1, exp: current + 300 })
      .setProtectedHeader({ alg: "HS256", kid: "fixture" }).sign(new Uint8Array(32).fill(7));
    for (const token of [await makeToken({ sub: "" }), await makeToken({ sub: "not-a-uuid" }), await makeToken({ type: "org" }), missingNbf, hs]) {
      assert.equal(await authenticate(request(token)), null);
    }
  });

  it("fails closed when the trusted key endpoint is unavailable", async () => {
    const unavailable = createAccessAuthenticator(config, { fetcher: async () => new Response("unavailable", { status: 503 }) });
    assert.equal(await unavailable(request(await makeToken())), null);
  });

  it("requires workspace membership after identity verification", async () => {
    const sqlite = new DatabaseSync(":memory:");
    try {
      sqlite.exec(readFileSync(new URL("../migrations/0001_project_context.sql", import.meta.url), "utf8"));
      const now = "2026-12-19T00:00:00.000Z";
      sqlite.prepare("INSERT INTO pmsig_r1_workspaces (workspace_id,name,created_at) VALUES (?,?,?)").run("ws-a", "Research", now);
      const identity = await authenticate(request(await makeToken()));
      sqlite.prepare("INSERT INTO pmsig_r1_memberships (workspace_id,user_id,role,active) VALUES (?,?,?,?)").run("ws-a", identity.userId, "owner", 1);
      const db = { prepare(sql) { return { bind(...params) { return {
        async first() { return sqlite.prepare(sql).get(...params) ?? null; },
        async all() { return { results: sqlite.prepare(sql).all(...params) }; },
      }; } }; } };
      assert.equal((await createProjectService(db, identity).create("ws-a", { name: "Test", researchQuestion: "Why?" })).status, "created");
      const other = await authenticate(request(await makeToken({ sub: "13c28a70-53d0-4fc7-963e-ac4735b37e56" })));
      assert.equal((await createProjectService(db, other).create("ws-a", { name: "Test", researchQuestion: "Why?" })).status, "not_found");
    } finally {
      sqlite.close();
    }
  });
});
