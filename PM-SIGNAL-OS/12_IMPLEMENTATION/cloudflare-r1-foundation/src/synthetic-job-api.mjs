import { createSyntheticJobService } from "./synthetic-jobs.mjs";
import { fields, jsonBody, reply, validConfig, validPrincipal } from "./http-utils.mjs";

const ROUTE = /^\/api\/workspaces\/([A-Za-z0-9_-]{1,128})\/synthetic-jobs(?:\/([A-Za-z0-9_-]{1,128})(?:\/(cancel))?)?$/u;

/** Client API intentionally has no claim, finish or recovery capability. */
export function createSyntheticJobApi({ db, authenticate, appOrigin }) {
  if (!validConfig(db, authenticate, appOrigin)) throw new TypeError("A database, verified authenticator and HTTPS app origin are required.");
  return async function handle(request) {
    try {
      const url = new URL(request.url);
      if (url.origin !== appOrigin || url.search !== "") return reply({ error: "not_found" }, 404);
      const route = ROUTE.exec(url.pathname);
      if (!route) return reply({ error: "not_found" }, 404);
      const principal = await authenticate(request);
      if (!validPrincipal(principal)) return reply({ error: "unauthorized" }, 401);
      const service = createSyntheticJobService(db, principal);
      const [, workspaceId, jobId, action] = route;
      if (request.method === "GET" && jobId && !action) {
        const job = await service.get(workspaceId, jobId);
        return job ? reply({ job }, 200) : reply({ error: "not_found" }, 404);
      }
      if (request.method !== "POST") return reply({ error: "method_not_allowed" }, 405);
      if (request.headers.get("Origin") !== appOrigin) return reply({ error: "forbidden" }, 403);
      const input = await jsonBody(request);
      if (!jobId && fields(input, ["projectId", "idempotencyKey"])) {
        const result = await service.submit(workspaceId, input.projectId, input.idempotencyKey);
        if (result.status === "created" || result.status === "existing") return reply({ job: result.job, repeated: result.status === "existing" }, result.status === "created" ? 201 : 200);
        if (result.status === "conflict") return reply({ error: "conflict" }, 409);
        if (result.status === "invalid") return reply({ error: "invalid" }, 400);
        return reply({ error: "not_accepted" }, 409);
      }
      if (jobId && action === "cancel" && fields(input, [])) {
        const queued = await service.cancelQueued(workspaceId, jobId);
        if (queued.status === "cancelled") return reply({ job: queued.job }, 200);
        const running = await service.requestRunningCancellation(workspaceId, jobId);
        if (running.status === "cancellation_requested") return reply({ job: running.job }, 202);
        return reply({ error: "not_cancelled" }, 404);
      }
      return reply({ error: "invalid" }, 400);
    } catch {
      return reply({ error: "unavailable" }, 503);
    }
  };
}
