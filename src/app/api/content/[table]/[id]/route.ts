import { NextResponse } from "next/server";
import { isAgentRequest } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase";
import { isTable, sanitize, slugify } from "@/lib/tables";

type Ctx = { params: Promise<{ table: string; id: string }> };

const unauthorized = () => NextResponse.json({ error: "unauthorized" }, { status: 401 });

export async function PATCH(req: Request, ctx: Ctx) {
  if (!isAgentRequest(req)) return unauthorized();

  const { table, id } = await ctx.params;
  if (!isTable(table)) return NextResponse.json({ error: "جدول ناشناخته" }, { status: 404 });

  const db = supabaseAdmin();
  if (!db) return NextResponse.json({ error: "supabase not configured" }, { status: 503 });

  const row = sanitize(table, await req.json().catch(() => ({})));
  if (table === "posts" && row.slug !== undefined) {
    row.slug = slugify(String(row.slug));
  }

  const { data, error } = await db.from(table).update(row).eq("id", id).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data });
}

export async function DELETE(req: Request, ctx: Ctx) {
  if (!isAgentRequest(req)) return unauthorized();

  const { table, id } = await ctx.params;
  if (!isTable(table)) return NextResponse.json({ error: "جدول ناشناخته" }, { status: 404 });

  const db = supabaseAdmin();
  if (!db) return NextResponse.json({ error: "supabase not configured" }, { status: 503 });

  const { error } = await db.from(table).delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
