import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { isTable, sanitize, slugify } from "@/lib/tables";

type Ctx = { params: Promise<{ table: string }> };

export async function GET(_req: Request, ctx: Ctx) {
  const { table } = await ctx.params;
  if (!isTable(table)) return NextResponse.json({ error: "جدول ناشناخته" }, { status: 404 });

  const db = supabaseAdmin();
  if (!db) return NextResponse.json({ error: "supabase not configured" }, { status: 503 });

  const { data, error } = await db.from(table).select("*").order("sort_order", { ascending: true });
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data });
}

export async function POST(req: Request, ctx: Ctx) {
  const { table } = await ctx.params;
  if (!isTable(table)) return NextResponse.json({ error: "جدول ناشناخته" }, { status: 404 });

  const db = supabaseAdmin();
  if (!db) return NextResponse.json({ error: "supabase not configured" }, { status: 503 });

  const row = sanitize(table, await req.json().catch(() => ({})));

  if (table === "posts") {
    row.slug = slugify(String(row.slug ?? row.title ?? ""));
  }

  const { data, error } = await db.from(table).insert(row).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data });
}
