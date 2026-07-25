import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { validateProduct } from "@/lib/product-validate";
import { productExists, createProduct } from "@/lib/store";

// POST /api/admin/products — 상품 등록
export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "인증이 필요합니다." }, { status: 401 });
  }
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "잘못된 요청입니다." }, { status: 400 });
  }

  const p = validateProduct(body);
  if (typeof p === "string") return NextResponse.json({ ok: false, error: p }, { status: 400 });

  if (await productExists(p.id)) {
    return NextResponse.json({ ok: false, error: "이미 존재하는 상품 ID입니다." }, { status: 409 });
  }

  await createProduct(p);
  return NextResponse.json({ ok: true, id: p.id });
}
export const runtime = "edge";
