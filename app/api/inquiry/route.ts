import { NextRequest, NextResponse } from "next/server";
import { createInquiry } from "@/lib/store";

const TYPES = ["bulk", "quote", "partner", "etc"];

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "잘못된 요청입니다." }, { status: 400 });
  }

  const type = String(body.type ?? "");
  const name = String(body.name ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (!TYPES.includes(type) || !name || !phone || !message) {
    return NextResponse.json({ ok: false, error: "필수 항목을 입력해 주세요." }, { status: 400 });
  }
  if (name.length > 100 || phone.length > 30 || message.length > 5000) {
    return NextResponse.json({ ok: false, error: "입력 길이가 초과되었습니다." }, { status: 400 });
  }

  await createInquiry({ type, name, phone, email: email || null, message });

  return NextResponse.json({ ok: true });
}
export const runtime = "edge";
