import { createWorkspaceService } from "./workspace-service.mjs";
import { fields, jsonBody, reply, validConfig, validPrincipal } from "./http-utils.mjs";

export function createWorkspaceApi({ db, authenticate, appOrigin }) {
  if (!validConfig(db, authenticate, appOrigin) || typeof db.batch !== "function") throw new TypeError("A transactional database, verified authenticator and HTTPS app origin are required.");
  return async function handle(request) {
    try {
      const url = new URL(request.url);
      if (url.origin !== appOrigin || url.pathname !== "/api/workspaces") return reply({ error: "not_found" }, 404);
      const principal = await authenticate(request);
      if (!validPrincipal(principal)) return reply({ error: "unauthorized" }, 401);
      const service = createWorkspaceService(db, principal);
      if (request.method === "GET") {
        const after = url.searchParams.getAll("after");
        if ([...url.searchParams.keys()].some((key) => key !== "after") || after.length > 1 || (after.length === 1 && !/^[A-Za-z0-9_-]{1,128}$/u.test(after[0]))) return reply({ error: "invalid" }, 400);
        return reply(await service.list(after[0] ?? ""), 200);
      }
      if (request.method !== "POST") return reply({ error: "method_not_allowed" }, 405);
      if (url.search || request.headers.get("Origin") !== appOrigin) return reply({ error: "forbidden" }, 403);
      const input = await jsonBody(request);
      if (!fields(input, ["name", "idempotencyKey"])) return reply({ error: "invalid" }, 400);
      const result = await service.create(input);
      if (result.status === "created" || result.status === "existing") return reply({ workspace: result.workspace, repeated: result.status === "existing" }, result.status === "created" ? 201 : 200);
      if (result.status === "invalid") return reply({ error: "invalid" }, 400);
      return reply({ error: result.status }, 409);
    } catch { return reply({ error: "unavailable" }, 503); }
  };
}
