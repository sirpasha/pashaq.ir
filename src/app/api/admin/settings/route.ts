import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

const ALLOWED = new Set(["profile", "hero", "stack"]);

export async function GET() {
  const db = supabaseAdmin();
  if (!db) return NextResponse.json({ error: "supabase not configured" }, { status: 503 });

  const { data, error } = await db.from("site_settings").select("key,value");
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data });
}

export async function PUT(req: Request) {
  const db = supabaseAdmin();
  if (!db) return NextResponse.json({ error: "supabase not configured" }, { status: 503 });

  const body = (await req.json().catch(() => ({}))) as {
    key?: string;
    value?: unknown;
  };

  if (!body.key || !ALLOWED.has(body.key)) {
    return NextResponse.json({ error: "کلید نامعتبر" }, { status: 400 });
  }

  const { error } = await db
    .from("site_settings")
    .upsert({ key: body.key, value: body.value ?? {}, updated_at: new Date().toISOString() });

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
