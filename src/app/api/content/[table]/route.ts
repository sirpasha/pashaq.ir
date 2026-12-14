import { NextResponse } from "next/server";
import { isAgentRequest } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase";
import { isTable, sanitize, slugify } from "@/lib/tables";

type Ctx = { params: Promise<{ table: string }> };

const unauthorized = () => NextResponse.json({ error: "unauthorized" }, { status: 401 });

export async function GET(req: Request, ctx: Ctx) {
  if (!isAgentRequest(req)) return unauthorized();

  const { table } = await ctx.params;
  if (!isTable(table)) return NextResponse.json({ error: "جدول ناشناخته" }, { status: 404 });

  const db = supabaseAdmin();
  if (!db) return NextResponse.json({ error: "supabase not configured" }, { status: 503 });

  const { data, error } = await db.from(table).select("*").order("sort_order", { ascending: true });
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data });
}

/**
 * Agent-facing create endpoint.
 * For posts, an existing slug is updated instead of duplicated, so an agent can
 * publish the same article repeatedly without creating copies.
 */
export async function POST(req: Request, ctx: Ctx) {
  if (!isAgentRequest(req)) return unauthorized();

  const { table } = await ctx.params;
  if (!isTable(table)) return NextResponse.json({ error: "جدول ناشناخته" }, { status: 404 });

  const db = supabaseAdmin();
  if (!db) return NextResponse.json({ error: "supabase not configured" }, { status: 503 });

  const row = sanitize(table, await req.json().catch(() => ({})));

  if (table === "posts") {
    row.slug = slugify(String(row.slug ?? row.title ?? ""));
    const { data: existing } = await db
      .from("posts")
      .select("id")
      .eq("slug", row.slug)
      .maybeSingle();

    if (existing?.id) {
      const { data, error } = await db
        .from("posts")
        .update(row)
        .eq("id", existing.id)
        .select()
        .single();
      if (error) return NextResponse.json({ error: error.message }, { status: 400 });
      return NextResponse.json({ data, updated: true });
    }
  }

  const { data, error } = await db.from(table).insert(row).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data, updated: false });
}
