import { NextRequest, NextResponse } from "next/server";
import { findOrderByOidPhone, getOrderItems } from "@/lib/store";

// POST /api/order-lookup { oid, phone } — 주문번호 + 연락처로 주문 조회
export async function POST(req: NextRequest) {
  let body: { oid?: string; phone?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "잘못된 요청입니다." }, { status: 400 });
  }

  const oid = String(body.oid ?? "").trim();
  const phone = String(body.phone ?? "").replace(/\D/g, "");
  if (!oid || !phone) {
    return NextResponse.json({ ok: false, error: "주문번호와 연락처를 입력해 주세요." }, { status: 400 });
  }

  const order = await findOrderByOidPhone(oid, phone);
  if (!order) {
    return NextResponse.json({ ok: false, error: "일치하는 주문을 찾을 수 없습니다." }, { status: 404 });
  }

  const items = await getOrderItems(Number(order.id));
  return NextResponse.json({ ok: true, order, items });
}
export const runtime = "edge";
