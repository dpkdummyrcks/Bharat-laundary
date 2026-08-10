/**
 * HMAC-signed session tokens. Uses Web Crypto only, so it runs both in the
 * Edge runtime (proxy.ts) and in Node (server actions).
 */

export const SESSION_COOKIE = "bl_session";
export const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export type SessionPayload = { u: string; exp: number };

const encoder = new TextEncoder();

async function hmacKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

function toHex(buf: ArrayBuffer): string {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function signSession(payload: SessionPayload, secret: string): Promise<string> {
  const data = btoa(JSON.stringify(payload));
  const sig = await crypto.subtle.sign("HMAC", await hmacKey(secret), encoder.encode(data));
  return `${data}.${toHex(sig)}`;
}

export async function verifySession(
  token: string,
  secret: string
): Promise<SessionPayload | null> {
  const dot = token.lastIndexOf(".");
  if (dot < 0) return null;
  const data = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const expected = await crypto.subtle.sign("HMAC", await hmacKey(secret), encoder.encode(data));
  if (toHex(expected) !== sig) return null;
  try {
    const payload = JSON.parse(atob(data)) as SessionPayload;
    if (typeof payload.exp !== "number" || payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}
