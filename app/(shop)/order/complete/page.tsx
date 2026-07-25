import Link from "next/link";
import { getOrderByOid, getOrderItems } from "@/lib/store";
import { won, formatDate } from "@/lib/format";
import { ORDER_STATUS } from "@/lib/categories";
import ClearCart from "@/components/ClearCart";

export const dynamic = "force-dynamic";

export default async function OrderCompletePage({
  searchParams,
}: {
  searchParams: Promise<{ oid?: string; clear?: string }>;
}) {
  const sp = await searchParams;
  const oid = sp.oid ?? "";
  const order = oid ? await getOrderByOid(oid) : null;

  if (!order) {
    return (
      <div className="static-page">
        <div className="empty-state">
          <strong>주문 정보를 찾을 수 없습니다</strong>
          <br />
          <Link href="/" className="btn btn-navy" style={{ marginTop: 16 }}>
            홈으로
          </Link>
        </div>
      </div>
    );
  }

  const items = await getOrderItems(Number(order.id));

  return (
    <div className="static-page">
      {/* 결제 완료 후 진입 시 장바구니 비우기 */}
      <ClearCart />
      <h1>주문이 접수되었습니다</h1>
      <div className="notice-box" style={{ background: "#ecfdf5", borderColor: "#a7f3d0", color: "#047857" }}>
        주문번호 <strong>{order.oid}</strong> &nbsp;|&nbsp; 상태:{" "}
        <strong>{ORDER_STATUS[order.status] ?? order.status}</strong>
        <br />
        주문번호를 꼭 보관해 주세요. 주문·배송조회에서 진행 상황을 확인할 수 있습니다.
      </div>

      {order.status === "AWAITING_DEPOSIT" && (
        <div className="notice-box">
          무통장입금 주문입니다. 고객센터(053-382-0994)에서 입금 계좌를 안내드리며,
          입금 확인 후 출고됩니다.
        </div>
      )}

      <h2>주문 내역</h2>
      <table className="cart-table">
        <thead>
          <tr>
            <th style={{ textAlign: "left", paddingLeft: 14 }}>상품</th>
            <th style={{ width: 80 }}>수량</th>
            <th style={{ width: 120 }}>금액</th>
          </tr>
        </thead>
        <tbody>
          {items.map((it, i) => (
            <tr key={i}>
              <td style={{ textAlign: "left", paddingLeft: 14 }}>{it.product_name}</td>
              <td>{it.qty}</td>
              <td>{won(it.price * it.qty)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="cart-summary">
        <div>
          <span>상품금액</span>
          <span>{won(order.subtotal)}</span>
        </div>
        <div>
          <span>배송비</span>
          <span>{order.shipping ? won(order.shipping) : "무료"}</span>
        </div>
        <div className="total">
          <span>결제금액</span>
          <strong>{won(order.total)}</strong>
        </div>
      </div>

      <p style={{ marginTop: 20, fontSize: 14, color: "var(--text-sub)" }}>
        주문일시 {formatDate(order.created_at)} · 받는분 {order.name}
      </p>

      <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
        <Link href="/order" className="btn">
          주문조회
        </Link>
        <Link href="/" className="btn btn-navy">
          홈으로
        </Link>
      </div>
    </div>
  );
}
export const runtime = "edge";
