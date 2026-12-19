import { createRemoteJWKSet, customFetch, jwtVerify } from "jose";

const TEAM = /^([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)\.cloudflareaccess\.com$/u;
const AUDIENCE = /^[0-9a-f]{64}$/u;
const SUBJECT = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/iu;

/**
 * Private-pilot adapter. `config` and optional fetcher are trusted server-side
 * configuration, never request input. Workspace membership remains separate.
 */
export function createAccessAuthenticator(config, { fetcher } = {}) {
  const match = typeof config?.teamHost === "string" ? TEAM.exec(config.teamHost) : null;
  if (!match || typeof config?.audience !== "string" || !AUDIENCE.test(config.audience)) {
    throw new TypeError("A valid Access team host and application audience are required.");
  }
  if (fetcher !== undefined && typeof fetcher !== "function") throw new TypeError("Invalid trusted fetcher.");
  const issuer = `https://${config.teamHost}`;
  const audience = config.audience;
  const options = { timeoutDuration: 3000, cooldownDuration: 30000, cacheMaxAge: 600000 };
  if (fetcher) options[customFetch] = fetcher;
  const keys = createRemoteJWKSet(new URL("/cdn-cgi/access/certs", issuer), options);

  return async function authenticate(request) {
    if (!request || typeof request.headers?.get !== "function") return null;
    const token = request.headers.get("Cf-Access-Jwt-Assertion");
    if (typeof token !== "string" || token.length < 1 || token.length > 8192) return null;
    try {
      const { payload } = await jwtVerify(token, keys, {
        issuer, audience, algorithms: ["RS256"], maxTokenAge: "24h",
        requiredClaims: ["iss", "aud", "sub", "iat", "nbf", "exp"],
      });
      if (payload.type !== "app" || typeof payload.sub !== "string" || !SUBJECT.test(payload.sub)) return null;
      return { userId: `cf_${match[1]}_${payload.sub.toLowerCase()}` };
    } catch {
      return null;
    }
  };
}
