import Link from "next/link";
import type { OrderItem } from "@/lib/types";
import { won, formatDate } from "@/lib/format";
import { ORDER_STATUS } from "@/lib/categories";
import { listOrders, getOrderItemsForOrders } from "@/lib/store";
import OrderStatusSelect from "@/components/OrderStatusSelect";

export const dynamic = "force-dynamic";

const PER_PAGE = 20;

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; page?: string }>;
}) {
  const sp = await searchParams;
  const statusFilter =
    sp.status && Object.keys(ORDER_STATUS).includes(sp.status) ? sp.status : "";
  const page = Math.max(1, parseInt(sp.page ?? "1") || 1);

  const { orders, total } = await listOrders(statusFilter || null, page, PER_PAGE);
  const pages = Math.max(1, Math.ceil(total / PER_PAGE));

  // 주문 상품 요약
  const itemsByOrder = new Map<number, OrderItem[]>();
  const items = await getOrderItemsForOrders(orders.map((o) => Number(o.id)));
  for (const it of items) {
    const list = itemsByOrder.get(Number(it.order_id)) ?? [];
    list.push(it);
    itemsByOrder.set(Number(it.order_id), list);
  }

  return (
    <>
      <div className="admin-toolbar">
        <h1 style={{ margin: 0 }}>주문 관리 ({total})</h1>
        <div style={{ display: "flex", gap: 6 }}>
          <Link href="/admin/orders" className={`btn btn-sm${statusFilter === "" ? " btn-navy" : ""}`}>
            전체
          </Link>
          {Object.entries(ORDER_STATUS).map(([k, label]) => (
            <Link
              key={k}
              href={`/admin/orders?status=${k}`}
              className={`btn btn-sm${statusFilter === k ? " btn-navy" : ""}`}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>

      <table className="admin-table">
        <thead>
          <tr>
            <th>주문번호 / 일시</th>
            <th>주문자</th>
            <th>상품</th>
            <th>결제</th>
            <th style={{ width: 130 }}>상태</th>
          </tr>
        </thead>
        <tbody>
          {orders.length === 0 && (
            <tr>
              <td colSpan={5} style={{ textAlign: "center", color: "var(--text-sub)" }}>
                주문이 없습니다.
              </td>
            </tr>
          )}
          {orders.map((o) => {
            const items = itemsByOrder.get(Number(o.id)) ?? [];
            return (
              <tr key={o.id}>
                <td>
                  <div style={{ fontFamily: "monospace", fontSize: 13 }}>{o.oid}</div>
                  <div style={{ fontSize: 12, color: "var(--text-sub)" }}>
                    {formatDate(o.created_at)}
                  </div>
                </td>
                <td>
                  {o.name}
                  <div style={{ fontSize: 12, color: "var(--text-sub)" }}>{o.phone}</div>
                  <div style={{ fontSize: 12, color: "var(--text-sub)" }}>
                    {o.addr1} {o.addr2 ?? ""}
                  </div>
                  {o.memo && (
                    <div style={{ fontSize: 12, color: "var(--accent-dark)" }}>메모: {o.memo}</div>
                  )}
                </td>
                <td style={{ fontSize: 13 }}>
                  {items.map((it, i) => (
                    <div key={i}>
                      {it.product_name} × {it.qty}
                    </div>
                  ))}
                </td>
                <td>
                  <strong>{won(o.total)}</strong>
                  <div style={{ fontSize: 12, color: "var(--text-sub)" }}>
                    {o.pay_method === "card" ? "카드(이니시스)" : "무통장입금"}
                  </div>
                  {o.pg_tid && (
                    <div style={{ fontSize: 11, color: "var(--text-sub)", fontFamily: "monospace" }}>
                      TID {o.pg_tid}
                    </div>
                  )}
                </td>
                <td>
                  <OrderStatusSelect orderId={Number(o.id)} status={o.status} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {pages > 1 && (
        <nav className="pagination">
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <Link
              key={n}
              href={`/admin/orders?${statusFilter ? `status=${statusFilter}&` : ""}page=${n}`}
              className={n === page ? "active" : ""}
            >
              {n}
            </Link>
          ))}
        </nav>
      )}
    </>
  );
}
export const runtime = "edge";
