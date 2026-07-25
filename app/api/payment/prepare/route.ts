import { NextRequest, NextResponse } from "next/server";
import { getEnv } from "@/lib/db";
import { getProductsByIds, createOrder, type NewOrderItem } from "@/lib/store";
import { FREE_SHIPPING_MIN, SHIPPING_FEE } from "@/lib/categories";
import { buildPayParams } from "@/lib/inicis";

interface PrepareBody {
  items: { id: string; qty: number }[];
  payMethod: "card" | "bank";
  customer: {
    name?: string;
    phone?: string;
    email?: string;
    postcode?: string;
    addr1?: string;
    addr2?: string;
    memo?: string;
  };
}

function makeOid(): string {
  const d = new Date();
  const pad = (n: number, l = 2) => String(n).padStart(l, "0");
  const stamp = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
  const rand = crypto.getRandomValues(new Uint32Array(1))[0] % 10000;
  return `JS${stamp}${String(rand).padStart(4, "0")}`;
}

export async function POST(req: NextRequest) {
  let body: PrepareBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "잘못된 요청입니다." }, { status: 400 });
  }

  const { items, payMethod, customer } = body;
  if (!Array.isArray(items) || items.length === 0 || items.length > 100) {
    return NextResponse.json({ ok: false, error: "주문 상품이 없습니다." }, { status: 400 });
  }
  if (payMethod !== "card" && payMethod !== "bank") {
    return NextResponse.json({ ok: false, error: "결제 수단이 올바르지 않습니다." }, { status: 400 });
  }
  const name = String(customer?.name ?? "").trim();
  const phone = String(customer?.phone ?? "").trim();
  const addr1 = String(customer?.addr1 ?? "").trim();
  if (!name || !phone || !addr1) {
    return NextResponse.json({ ok: false, error: "필수 항목을 입력해 주세요." }, { status: 400 });
  }

  // 서버에서 가격 재검증 (클라이언트 금액 신뢰 안 함)
  const products = await getProductsByIds(items.map((it) => it.id));
  const productMap = new Map(products.map((p) => [p.id, p]));

  let subtotal = 0;
  const orderItems: NewOrderItem[] = [];
  for (const it of items) {
    const p = productMap.get(it.id);
    const qty = Math.floor(Number(it.qty));
    if (!p) return NextResponse.json({ ok: false, error: "존재하지 않는 상품이 있습니다." }, { status: 400 });
    if (!p.stock) return NextResponse.json({ ok: false, error: `품절 상품이 포함되어 있습니다: ${p.name}` }, { status: 400 });
    if (!qty || qty < 1 || qty > 999) {
      return NextResponse.json({ ok: false, error: "수량이 올바르지 않습니다." }, { status: 400 });
    }
    subtotal += p.price * qty;
    orderItems.push({ product_id: p.id, product_name: p.name, price: p.price, qty });
  }
  const shipping = subtotal >= FREE_SHIPPING_MIN ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  const oid = makeOid();

  await createOrder(
    {
      oid,
      status: payMethod === "bank" ? "AWAITING_DEPOSIT" : "PENDING",
      pay_method: payMethod,
      name,
      phone,
      email: String(customer?.email ?? "").trim() || null,
      postcode: String(customer?.postcode ?? "").trim() || null,
      addr1,
      addr2: String(customer?.addr2 ?? "").trim() || null,
      memo: String(customer?.memo ?? "").trim() || null,
      subtotal,
      shipping,
      total,
    },
    orderItems,
  );

  if (payMethod === "bank") {
    return NextResponse.json({ ok: true, redirect: `/order/complete?oid=${oid}` });
  }

  // 이니시스 결제창 파라미터
  const env = getEnv();
  const goodname =
    orderItems.length === 1
      ? orderItems[0].product_name
      : `${orderItems[0].product_name} 외 ${orderItems.length - 1}건`;
  const payParams = await buildPayParams({
    mid: env.INICIS_MID,
    signKey: env.INICIS_SIGN_KEY,
    oid,
    price: total,
    goodname: goodname.slice(0, 40),
    buyername: name,
    buyertel: phone,
    buyeremail: String(customer?.email ?? "").trim(),
    siteUrl: env.SITE_URL,
  });

  return NextResponse.json({ ok: true, payParams });
}
export const runtime = "edge";
