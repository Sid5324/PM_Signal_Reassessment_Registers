// Covers a 10,000-code-unit question even if JSON escapes each unit.
const MAX_BODY_BYTES = 64 * 1024;

export function reply(body, status) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "no-referrer" } });
}

export async function jsonBody(request) {
  if (!/^application\/json(?:\s*;\s*charset=utf-8)?$/iu.test(request.headers.get("Content-Type") ?? "")) return null;
  const length = request.headers.get("Content-Length");
  if (length !== null && (!/^\d+$/u.test(length) || Number(length) > MAX_BODY_BYTES)) return null;
  if (!request.body) return null;
  const reader = request.body.getReader();
  const chunks = [];
  let size = 0;
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BODY_BYTES) { await reader.cancel(); return null; }
      chunks.push(value);
    }
    const bytes = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
    const value = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
    return value && typeof value === "object" && !Array.isArray(value) ? value : null;
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

export function fields(value, allowed) {
  return value !== null && Object.keys(value).every((key) => allowed.includes(key));
}

export function validConfig(db, authenticate, appOrigin) {
  try {
    const origin = new URL(appOrigin);
    return origin.protocol === "https:" && origin.origin === appOrigin && !origin.username && !origin.password
      && typeof authenticate === "function" && db && typeof db.prepare === "function";
  } catch { return false; }
}

export function validPrincipal(principal) {
  return !!principal && typeof principal.userId === "string" && /^[A-Za-z0-9_-]{1,128}$/u.test(principal.userId);
}
