import { createMembershipService } from "./membership-service.mjs";
import { fields, jsonBody, reply, validConfig, validPrincipal } from "./http-utils.mjs";

const ROUTE = /^\/api\/workspaces\/([A-Za-z0-9_-]{1,128})\/members(?:\/([A-Za-z0-9_-]{1,128}))?$/u;

export function createMembershipApi({ db, authenticate, appOrigin }) {
  if (!validConfig(db, authenticate, appOrigin)) throw new TypeError("A database, verified authenticator and HTTPS app origin are required.");
  return async function handle(request) {
    try {
      const url = new URL(request.url);
      if (url.origin !== appOrigin) return reply({ error: "not_found" }, 404);
      const route = ROUTE.exec(url.pathname);
      if (!route) return reply({ error: "not_found" }, 404);
      const principal = await authenticate(request);
      if (!validPrincipal(principal)) return reply({ error: "unauthorized" }, 401);
      const service = createMembershipService(db, principal);
      const [, workspaceId, targetId] = route;
      if (request.method === "GET" && !targetId) {
        const after = url.searchParams.getAll("after");
        if ([...url.searchParams.keys()].some((key) => key !== "after") || after.length > 1 || (after.length === 1 && !/^[A-Za-z0-9_-]{1,128}$/u.test(after[0]))) return reply({ error: "invalid" }, 400);
        return reply(await service.list(workspaceId, after[0] ?? ""), 200);
      }
      if (request.method !== "POST" && request.method !== "PATCH") return reply({ error: "method_not_allowed" }, 405);
      if (url.search || request.headers.get("Origin") !== appOrigin) return reply({ error: "forbidden" }, 403);
      const input = await jsonBody(request);
      let result;
      if (request.method === "POST" && !targetId && fields(input, ["userId", "role"])) result = await service.add(workspaceId, input.userId, input.role);
      else if (request.method === "PATCH" && targetId && fields(input, ["role", "active", "revision"])) result = await service.change(workspaceId, targetId, input.role, input.active, input.revision);
      else return reply({ error: "invalid" }, 400);
      if (result.status === "added") return reply({ member: result.member }, 201);
      if (result.status === "updated") return reply({ member: result.member }, 200);
      if (result.status === "invalid") return reply({ error: "invalid" }, 400);
      return reply({ error: "not_changed" }, 409);
    } catch { return reply({ error: "unavailable" }, 503); }
  };
}
