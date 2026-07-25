import { NextRequest, NextResponse } from "next/server";
import { getEnv } from "@/lib/db";
import { createSessionValue, ADMIN_COOKIE } from "@/lib/auth";

export async function POST(req: NextRequest) {
  let body: { password?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "잘못된 요청입니다." }, { status: 400 });
  }

  const env = getEnv();
  if (!body.password || body.password !== env.ADMIN_PASSWORD) {
    return NextResponse.json({ ok: false, error: "비밀번호가 올바르지 않습니다." }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, await createSessionValue(), {
    httpOnly: true,
    secure: env.SITE_URL.startsWith("https"),
    sameSite: "lax",
    path: "/",
    maxAge: 12 * 3600,
  });
  return res;
}
export const runtime = "edge";
