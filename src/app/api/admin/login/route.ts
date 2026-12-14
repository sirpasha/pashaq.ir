import { NextResponse } from "next/server";
import { ADMIN_COOKIE, adminToken } from "@/lib/auth";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as { password?: string };
  const expected = process.env.ADMIN_PASSWORD;
  const token = await adminToken();

  if (!expected || !token) {
    return NextResponse.json(
      { error: "رمز مدیر تنظیم نشده است. متغیر ADMIN_PASSWORD را در کلادفلر بگذارید." },
      { status: 500 },
    );
  }

  if (body.password !== expected) {
    return NextResponse.json({ error: "رمز اشتباه است" }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
    secure: process.env.NODE_ENV === "production",
  });
  return res;
}
