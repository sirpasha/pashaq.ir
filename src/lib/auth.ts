export const ADMIN_COOKIE = "pashaq_admin";

const encoder = new TextEncoder();

/** Deterministic, non-reversible token derived from the admin password. */
export async function adminToken(): Promise<string | null> {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return null;

  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(`pashaq:${password}`));
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function agentToken(): string | null {
  return process.env.AGENT_TOKEN ?? null;
}

export function bearerToken(req: Request): string | null {
  const header = req.headers.get("authorization") ?? "";
  const match = /^Bearer\s+(.+)$/i.exec(header);
  return match ? match[1].trim() : null;
}

export function isAgentRequest(req: Request): boolean {
  const expected = agentToken();
  if (!expected) return false;
  return bearerToken(req) === expected;
}
