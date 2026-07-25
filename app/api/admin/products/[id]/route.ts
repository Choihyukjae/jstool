import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { validateProduct } from "@/lib/product-validate";
import { productExists, updateProduct, deleteProduct } from "@/lib/store";

// PUT /api/admin/products/:id — 상품 수정
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "인증이 필요합니다." }, { status: 401 });
  }
  const { id } = await params;
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "잘못된 요청입니다." }, { status: 400 });
  }

  const p = validateProduct({ ...body, id });
  if (typeof p === "string") return NextResponse.json({ ok: false, error: p }, { status: 400 });

  if (!(await productExists(id))) {
    return NextResponse.json({ ok: false, error: "상품을 찾을 수 없습니다." }, { status: 404 });
  }

  await updateProduct(id, p);
  return NextResponse.json({ ok: true });
}

// DELETE /api/admin/products/:id — 상품 삭제
export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "인증이 필요합니다." }, { status: 401 });
  }
  const { id } = await params;
  await deleteProduct(id);
  return NextResponse.json({ ok: true });
}
export const runtime = "edge";
