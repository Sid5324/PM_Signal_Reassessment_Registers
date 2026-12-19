import { createProjectService } from "./project-service.mjs";
import { fields, jsonBody, reply, validConfig, validPrincipal } from "./http-utils.mjs";

const ROUTE = /^\/api\/workspaces\/([A-Za-z0-9_-]{1,128})\/projects(?:\/([A-Za-z0-9_-]{1,128})(?:\/(archive|restore))?)?$/u;

/** Internal route handler: trusted bootstrap supplies a verified authenticator and DB. */
export function createProjectApi({ db, authenticate, appOrigin }) {
  if (!validConfig(db, authenticate, appOrigin)) {
    throw new TypeError("A database, verified authenticator and HTTPS app origin are required.");
  }
  return async function handle(request) {
    try {
      const url = new URL(request.url);
      if (url.origin !== appOrigin) return reply({ error: "not_found" }, 404);
      const route = ROUTE.exec(url.pathname);
      if (!route) return reply({ error: "not_found" }, 404);
      const principal = await authenticate(request);
      if (!validPrincipal(principal)) return reply({ error: "unauthorized" }, 401);
      const service = createProjectService(db, principal);
      const [, workspaceId, projectId, action] = route;
      if (request.method === "GET" && !action) {
        if (projectId) {
          const found = await service.get(workspaceId, projectId);
          return found ? reply({ project: found }, 200) : reply({ error: "not_found" }, 404);
        }
        const values = url.searchParams.getAll("after");
        if ([...url.searchParams.keys()].some((key) => key !== "after") || values.length > 1 || (values.length === 1 && !/^[A-Za-z0-9_-]{1,128}$/u.test(values[0]))) return reply({ error: "invalid" }, 400);
        return reply(await service.list(workspaceId, values[0] ?? ""), 200);
      }
      if (request.method !== "POST" && request.method !== "PATCH") return reply({ error: "method_not_allowed" }, 405);
      // Access authenticates the request; same-origin JSON is also required to
      // defend state-changing browser requests from cross-site form submission.
      if (request.headers.get("Origin") !== appOrigin) return reply({ error: "forbidden" }, 403);
      const input = await jsonBody(request);
      let result;
      if (!projectId && !action && request.method === "POST" && fields(input, ["name", "researchQuestion"])) {
        result = await service.create(workspaceId, input);
      } else if (projectId && !action && request.method === "PATCH" && fields(input, ["name", "researchQuestion", "revision"])) {
        result = await service.change(workspaceId, projectId, input.revision, "edit", input);
      } else if (projectId && action && request.method === "POST" && fields(input, ["revision"])) {
        result = await service.change(workspaceId, projectId, input.revision, action);
      } else return reply({ error: "invalid" }, 400);
      if (result.status === "created") return reply({ project: result.project }, 201);
      if (result.status === "updated") return reply({ project: result.project }, 200);
      if (result.status === "conflict") return reply({ error: "conflict" }, 409);
      if (result.status === "not_found") return reply({ error: "not_found" }, 404);
      return reply({ error: "invalid" }, 400);
    } catch {
      return reply({ error: "unavailable" }, 503);
    }
  };
}
