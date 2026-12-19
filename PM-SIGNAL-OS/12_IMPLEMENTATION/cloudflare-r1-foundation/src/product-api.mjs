import { createProductService } from "./product-service.mjs";
import { fields, jsonBody, reply, validConfig, validPrincipal } from "./http-utils.mjs";

const ROUTE = /^\/api\/workspaces\/([A-Za-z0-9_-]{1,128})\/projects\/([A-Za-z0-9_-]{1,128})\/products(?:\/([123]))?$/u;

export function createProductApi({ db, authenticate, appOrigin }) {
  if (!validConfig(db, authenticate, appOrigin)) throw new TypeError("A database, verified authenticator and HTTPS app origin are required.");
  return async function handle(request) {
    try {
      const url = new URL(request.url);
      if (url.origin !== appOrigin || url.search) return reply({ error: "not_found" }, 404);
      const route = ROUTE.exec(url.pathname);
      if (!route) return reply({ error: "not_found" }, 404);
      const principal = await authenticate(request);
      if (!validPrincipal(principal)) return reply({ error: "unauthorized" }, 401);
      const service = createProductService(db, principal);
      const [, workspaceId, projectId, slot] = route;
      if (request.method === "GET" && !slot) {
        const result = await service.list(workspaceId, projectId);
        return result ? reply(result, 200) : reply({ error: "not_found" }, 404);
      }
      if (request.method !== "POST" && request.method !== "DELETE") return reply({ error: "method_not_allowed" }, 405);
      if (request.headers.get("Origin") !== appOrigin) return reply({ error: "forbidden" }, 403);
      const input = await jsonBody(request);
      let result;
      if (request.method === "POST" && !slot && fields(input, ["name", "revision", "idempotencyKey"])) result = await service.add(workspaceId, projectId, input.revision, input);
      else if (request.method === "DELETE" && slot && fields(input, ["revision", "idempotencyKey"])) result = await service.remove(workspaceId, projectId, input.revision, Number(slot), input.idempotencyKey);
      else return reply({ error: "invalid" }, 400);
      if (result.status === "added") return reply(result, result.repeated ? 200 : 201);
      if (result.status === "removed") return reply(result, 200);
      if (["conflict", "duplicate", "full", "receipt_limit"].includes(result.status)) return reply({ error: result.status }, 409);
      if (result.status === "not_found") return reply({ error: "not_found" }, 404);
      if (result.status === "unavailable") return reply({ error: "unavailable" }, 503);
      return reply({ error: "invalid" }, 400);
    } catch { return reply({ error: "unavailable" }, 503); }
  };
}
