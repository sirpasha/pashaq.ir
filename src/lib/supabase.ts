/**
 * Thin client for the `content` Edge Function in Supabase.
 *
 * The function holds the service role key on the Supabase side, so this app
 * needs no privileged secret at all — only SUPABASE_URL.
 */

const RAW = process.env.SUPABASE_URL ?? "";
const BASE = RAW ? `${RAW.replace(/\/+$/, "")}/functions/v1/content` : "";

export function contentEndpoint(path = ""): string | null {
  if (!BASE) return null;
  const clean = path.replace(/^\/+/, "");
  return clean ? `${BASE}/${clean}` : BASE;
}

export type ContentAuth = {
  /** Admin session token, sent as `x-session`. */
  session?: string | null;
  /** Agent API token, sent as `Authorization: Bearer`. */
  bearer?: string | null;
};

export type ContentInit = {
  method?: string;
  body?: unknown;
  auth?: ContentAuth;
};

const json = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });

export async function contentRequest(path: string, init: ContentInit = {}): Promise<Response> {
  const url = contentEndpoint(path);
  if (!url) return json({ error: "SUPABASE_URL تنظیم نشده است" }, 503);

  const headers: Record<string, string> = { "content-type": "application/json" };
  if (init.auth?.session) headers["x-session"] = init.auth.session;
  if (init.auth?.bearer) headers.authorization = `Bearer ${init.auth.bearer}`;

  try {
    return await fetch(url, {
      method: init.method ?? "GET",
      headers,
      body: init.body === undefined ? undefined : JSON.stringify(init.body),
      cache: "no-store",
    });
  } catch {
    return json({ error: "ارتباط با دیتابیس برقرار نشد" }, 502);
  }
}

/** Pass an upstream response through to the browser unchanged. */
export async function relay(res: Response): Promise<Response> {
  const text = await res.text();
  return new Response(text, {
    status: res.status,
    headers: { "content-type": "application/json" },
  });
}
