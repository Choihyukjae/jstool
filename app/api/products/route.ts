import { NextRequest, NextResponse } from "next/server";
import { getProductsByIds } from "@/lib/store";

// GET /api/products?ids=a,b,c — 장바구니/체크아웃에서 상품 정보 조회
export async function GET(req: NextRequest) {
  const idsParam = req.nextUrl.searchParams.get("ids") ?? "";
  const ids = idsParam.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 100);
  const products = await getProductsByIds(ids);
  return NextResponse.json({ products });
}
export const runtime = "edge";
