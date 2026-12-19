import { parentPort, workerData } from "node:worker_threads";
import { DatabaseSync } from "node:sqlite";
import { createSyntheticJobService, createSyntheticJobWorker } from "../src/synthetic-jobs.mjs";

const database = new DatabaseSync(workerData.path);
database.exec("PRAGMA busy_timeout = 10000");
const db = { prepare(sql) { return { bind(...params) { return {
  async first() { return database.prepare(sql).get(...params) ?? null; },
}; } }; } };
const gate = new Int32Array(workerData.gate);
parentPort.postMessage({ ready: true });
Atomics.wait(gate, 0, 0, 10000);
try {
  const worker = createSyntheticJobWorker(db);
  let result;
  if (workerData.mode === "submit") result = await createSyntheticJobService(db, { userId: "alice" }).submit("ws-a", "p1", "same-key");
  else if (workerData.mode === "cancel") result = await createSyntheticJobService(db, { userId: "alice" }).requestRunningCancellation("ws-a", workerData.jobId);
  else if (workerData.mode === "finish") result = await worker.finish(workerData.jobId, workerData.token, workerData.attempt, "succeeded");
  else if (workerData.mode === "recover") result = await worker.recoverExpired(workerData.jobId);
  else if (workerData.mode === "heartbeat") result = await worker.heartbeat(workerData.jobId, workerData.token, workerData.attempt);
  else result = await worker.claim(workerData.jobId);
  parentPort.postMessage({ result });
} catch (error) {
  parentPort.postMessage({ error: String(error) });
} finally {
  database.close();
}
