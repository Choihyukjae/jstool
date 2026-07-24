"use client";

import { useState } from "react";
import type { Order, OrderItem } from "@/lib/types";
import { won, formatDate } from "@/lib/format";
import { ORDER_STATUS } from "@/lib/categories";

export default function OrderLookupPage() {
  const [result, setResult] = useState<{ order: Order; items: OrderItem[] } | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);
    const form = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/order-lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ oid: form.get("oid"), phone: form.get("phone") }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        error?: string;
        order?: Order;
        items?: OrderItem[];
      };
      if (!data.ok || !data.order) throw new Error(data.error ?? "조회에 실패했습니다.");
      setResult({ order: data.order, items: data.items ?? [] });
    } catch (err) {
      setError(err instanceof Error ? err.message : "조회에 실패했습니다.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="static-page">
      <h1>주문·배송조회</h1>
      <p style={{ marginBottom: 24, color: "var(--text-sub)" }}>
        주문 시 발급된 주문번호와 주문자 연락처를 입력해 주세요.
      </p>

      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-field">
            <label>
              주문번호 <span className="req">*</span>
            </label>
            <input name="oid" required placeholder="예) JS202607241234560001" />
          </div>
          <div className="form-field">
            <label>
              연락처 <span className="req">*</span>
            </label>
            <input name="phone" type="tel" required placeholder="010-0000-0000" />
          </div>
        </div>
        <button className="btn btn-navy btn-block" disabled={loading}>
          {loading ? "조회 중..." : "주문 조회"}
        </button>
      </form>

      {error && (
        <p style={{ marginTop: 20, color: "#dc2626", fontWeight: 600 }}>{error}</p>
      )}

      {result && (
        <div style={{ marginTop: 32 }}>
          <h2>
            주문번호 {result.order.oid}{" "}
            <span className={`status-chip status-${result.order.status}`}>
              {ORDER_STATUS[result.order.status] ?? result.order.status}
            </span>
          </h2>
          <p style={{ color: "var(--text-sub)", fontSize: 14 }}>
            주문일시 {formatDate(result.order.created_at)}
          </p>
          <table className="cart-table" style={{ marginTop: 16 }}>
            <thead>
              <tr>
                <th style={{ textAlign: "left", paddingLeft: 14 }}>상품</th>
                <th style={{ width: 80 }}>수량</th>
                <th style={{ width: 120 }}>금액</th>
              </tr>
            </thead>
            <tbody>
              {result.items.map((it, i) => (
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
              <span>{won(result.order.subtotal)}</span>
            </div>
            <div>
              <span>배송비</span>
              <span>{result.order.shipping ? won(result.order.shipping) : "무료"}</span>
            </div>
            <div className="total">
              <span>결제금액</span>
              <strong>{won(result.order.total)}</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
