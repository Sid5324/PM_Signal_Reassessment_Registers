import { createAccessAuthenticator } from "./access-identity.mjs";
import { createProjectApi } from "./project-api.mjs";
import { createSyntheticJobApi } from "./synthetic-job-api.mjs";
import { createWorkspaceApi } from "./workspace-api.mjs";
import { createMembershipApi } from "./membership-api.mjs";
import { createProductApi } from "./product-api.mjs";
import { reply, validConfig, validPrincipal } from "./http-utils.mjs";

/** Internal composition factory; production uses the default verified authenticator. */
export function createWorker(authFactory = createAccessAuthenticator) {
  if (typeof authFactory !== "function") throw new TypeError("A trusted identity factory is required.");
  const authenticators = new Map();
  return {
    async fetch(request, env) {
      try {
        const config = { teamHost: env?.ACCESS_TEAM_HOST, audience: env?.ACCESS_AUDIENCE };
        const origin = env?.APP_ORIGIN;
        const cacheKey = JSON.stringify([config.teamHost, config.audience]);
        let authenticate = authenticators.get(cacheKey);
        if (!authenticate) {
          if (authenticators.size >= 4) return reply({ error: "unavailable" }, 503);
          authenticate = authFactory(config);
          if (typeof authenticate !== "function") return reply({ error: "unavailable" }, 503);
          authenticators.set(cacheKey, authenticate);
        }
        if (!validConfig(env?.DB, authenticate, origin)) return reply({ error: "unavailable" }, 503);
        const pathname = new URL(request.url).pathname;
        if (pathname === "/api/me") {
          if (new URL(request.url).origin !== origin) return reply({ error: "not_found" }, 404);
          if (request.method !== "GET") return reply({ error: "method_not_allowed" }, 405);
          const principal = await authenticate(request);
          return validPrincipal(principal) ? reply({ userId: principal.userId }, 200) : reply({ error: "unauthorized" }, 401);
        }
        if (pathname === "/api/workspaces") return await createWorkspaceApi({ db: env.DB, authenticate, appOrigin: origin })(request);
        if (/^\/api\/workspaces\/[^/]+\/members(?:\/|$)/u.test(pathname)) return await createMembershipApi({ db: env.DB, authenticate, appOrigin: origin })(request);
        if (/^\/api\/workspaces\/[^/]+\/projects\/[^/]+\/products(?:\/|$)/u.test(pathname)) return await createProductApi({ db: env.DB, authenticate, appOrigin: origin })(request);
        if (/^\/api\/workspaces\/[^/]+\/projects(?:\/|$)/u.test(pathname)) return await createProjectApi({ db: env.DB, authenticate, appOrigin: origin })(request);
        if (/^\/api\/workspaces\/[^/]+\/synthetic-jobs(?:\/|$)/u.test(pathname)) return await createSyntheticJobApi({ db: env.DB, authenticate, appOrigin: origin })(request);
        return reply({ error: "not_found" }, 404);
      } catch {
        return reply({ error: "unavailable" }, 503);
      }
    },
  };
}

export default createWorker();
