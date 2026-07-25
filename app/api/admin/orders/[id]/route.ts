import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { ORDER_STATUS } from "@/lib/categories";
import { updateOrderStatus } from "@/lib/store";

// PATCH /api/admin/orders/:id — 주문 상태 변경
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "인증이 필요합니다." }, { status: 401 });
  }
  const { id } = await params;
  let body: { status?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "잘못된 요청입니다." }, { status: 400 });
  }

  const status = String(body.status ?? "");
  if (!Object.keys(ORDER_STATUS).includes(status)) {
    return NextResponse.json({ ok: false, error: "상태값이 올바르지 않습니다." }, { status: 400 });
  }

  await updateOrderStatus(Number(id), status);
  return NextResponse.json({ ok: true });
}
export const runtime = "edge";
