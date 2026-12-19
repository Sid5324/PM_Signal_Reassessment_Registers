import { parentPort, workerData } from "node:worker_threads";
import { DatabaseSync } from "node:sqlite";
import { createWorkspaceService } from "../src/workspace-service.mjs";
import { createMembershipService } from "../src/membership-service.mjs";
import { createProductService } from "../src/product-service.mjs";

const sqlite = new DatabaseSync(workerData.path);
sqlite.exec("PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 10000");
const db = {
  prepare(sql) { return { bind(...params) { return { sql, params,
    async first() { return sqlite.prepare(sql).get(...params) ?? null; },
    async all() { return { results: sqlite.prepare(sql).all(...params) }; },
  }; } }; },
  async batch(statements) {
    sqlite.exec("BEGIN");
    try {
      const result = statements.map(({ sql, params }) => ({ success: true, meta: { changes: sqlite.prepare(sql).run(...params).changes } }));
      sqlite.exec("COMMIT");
      return result;
    } catch (error) { sqlite.exec("ROLLBACK"); throw error; }
  },
};
const gate = new Int32Array(workerData.gate);
parentPort.postMessage({ ready: true });
Atomics.wait(gate, 0, 0, 10000);
try {
  let result;
  if (workerData.mode === "demote") result = await createMembershipService(db, { userId: workerData.actor }).change("ws-a", workerData.actor, "editor", true, 0);
  else if (workerData.mode === "product") result = await createProductService(db, { userId: workerData.actor }).add("ws-a", "p1", 0, { name: workerData.name, idempotencyKey: `add-${workerData.actor}` });
  else result = await createWorkspaceService(db, { userId: "alice" }).create({ name: "Research", idempotencyKey: workerData.key });
  parentPort.postMessage({ result });
} catch (error) {
  parentPort.postMessage({ error: String(error) });
} finally { sqlite.close(); }
