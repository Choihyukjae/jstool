"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import type { CartItem, Product } from "@/lib/types";
import { readCart } from "@/lib/cart";
import { won } from "@/lib/format";
import { FREE_SHIPPING_MIN, SHIPPING_FEE } from "@/lib/categories";

declare global {
  interface Window {
    INIStdPay?: { pay: (formId: string) => void };
  }
}

export default function CheckoutPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [products, setProducts] = useState<Record<string, Product>>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [payMethod, setPayMethod] = useState<"card" | "bank">("card");
  const payFormRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const cart = readCart();
    setItems(cart);
    if (cart.length === 0) {
      setLoading(false);
      return;
    }
    fetch(`/api/products?ids=${cart.map((i) => i.id).join(",")}`)
      .then((r) => r.json() as Promise<{ products: Product[] }>)
      .then((data) => {
        const map: Record<string, Product> = {};
        for (const p of data.products) map[p.id] = p;
        setProducts(map);
      })
      .finally(() => setLoading(false));
  }, []);

  const rows = items.map((it) => ({ ...it, p: products[it.id] })).filter((it) => it.p);
  const subtotal = rows.reduce((s, it) => s + it.p.price * it.qty, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_MIN ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting || rows.length === 0) return;
    setSubmitting(true);

    const form = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/payment/prepare", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: rows.map((it) => ({ id: it.id, qty: it.qty })),
          payMethod,
          customer: {
            name: form.get("name"),
            phone: form.get("phone"),
            email: form.get("email"),
            postcode: form.get("postcode"),
            addr1: form.get("addr1"),
            addr2: form.get("addr2"),
            memo: form.get("memo"),
          },
        }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        error?: string;
        redirect?: string;
        payParams?: Record<string, string>;
      };
      if (!data.ok) throw new Error(data.error ?? "주문 처리에 실패했습니다.");

      if (data.redirect) {
        // 무통장입금: 주문 생성 완료 → 완료 페이지로
        localStorage.removeItem("jstool_cart");
        location.href = data.redirect;
        return;
      }

      // 카드결제: 이니시스 표준결제창 호출
      if (data.payParams && payFormRef.current && window.INIStdPay) {
        const f = payFormRef.current;
        f.innerHTML = "";
        for (const [k, v] of Object.entries(data.payParams)) {
          const input = document.createElement("input");
          input.type = "hidden";
          input.name = k;
          input.value = v;
          f.appendChild(input);
        }
        window.INIStdPay.pay("inicis-pay-form");
      } else {
        throw new Error("결제 모듈을 불러오지 못했습니다. 새로고침 후 다시 시도해 주세요.");
      }
    } catch (err) {
      alert(err instanceof Error ? err.message : "오류가 발생했습니다.");
    } finally {
      setSubmitting(false);
    }
  }

  if (!loading && items.length === 0) {
    return (
      <div className="container">
        <div className="empty-state">
          <strong>주문할 상품이 없습니다</strong>
          <br />
          <Link href="/products?cat=all" className="btn btn-navy" style={{ marginTop: 16 }}>
            쇼핑하러 가기
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <Script src="https://stdpay.inicis.com/stdjs/INIStdPay.js" strategy="afterInteractive" />
      <div className="page-head">
        <h1>주문/결제</h1>
      </div>

      <form className="checkout-grid" onSubmit={handleSubmit}>
        <div>
          <section className="checkout-section">
            <h2>주문자 정보</h2>
            <div className="form-grid">
              <div className="form-row">
                <div className="form-field">
                  <label>
                    이름 <span className="req">*</span>
                  </label>
                  <input name="name" required maxLength={50} />
                </div>
                <div className="form-field">
                  <label>
                    연락처 <span className="req">*</span>
                  </label>
                  <input name="phone" type="tel" required maxLength={20} placeholder="010-0000-0000" />
                </div>
              </div>
              <div className="form-field">
                <label>이메일</label>
                <input name="email" type="email" maxLength={100} />
              </div>
            </div>
          </section>

          <section className="checkout-section">
            <h2>배송지 정보</h2>
            <div className="form-grid">
              <div className="form-row">
                <div className="form-field">
                  <label>우편번호</label>
                  <input name="postcode" maxLength={10} />
                </div>
                <div />
              </div>
              <div className="form-field">
                <label>
                  주소 <span className="req">*</span>
                </label>
                <input name="addr1" required maxLength={200} />
              </div>
              <div className="form-field">
                <label>상세주소</label>
                <input name="addr2" maxLength={200} />
              </div>
              <div className="form-field">
                <label>배송 메모</label>
                <input name="memo" maxLength={200} placeholder="예) 부재 시 경비실에 맡겨주세요" />
              </div>
            </div>
          </section>

          <section className="checkout-section">
            <h2>결제 수단</h2>
            <div className="pay-methods">
              <label>
                <input
                  type="radio"
                  name="payMethod"
                  checked={payMethod === "card"}
                  onChange={() => setPayMethod("card")}
                />
                카드/계좌이체 (이니시스)
              </label>
              <label>
                <input
                  type="radio"
                  name="payMethod"
                  checked={payMethod === "bank"}
                  onChange={() => setPayMethod("bank")}
                />
                무통장입금
              </label>
            </div>
            {payMethod === "bank" && (
              <p style={{ marginTop: 10, fontSize: 14, color: "var(--text-sub)" }}>
                주문 접수 후 고객센터(053-382-0994)에서 입금 계좌를 안내드립니다.
              </p>
            )}
          </section>
        </div>

        <aside className="cart-summary" style={{ margin: 0, position: "sticky", top: 70 }}>
          {rows.map((it) => (
            <div key={it.id} style={{ fontSize: 14 }}>
              <span style={{ flex: 1, marginRight: 10 }}>
                {it.p.name} × {it.qty}
              </span>
              <span>{won(it.p.price * it.qty)}</span>
            </div>
          ))}
          <div style={{ borderTop: "1px solid var(--line)", marginTop: 8, paddingTop: 8 }}>
            <span>상품금액</span>
            <span>{won(subtotal)}</span>
          </div>
          <div>
            <span>배송비</span>
            <span>{shipping ? won(shipping) : "무료"}</span>
          </div>
          <div className="total">
            <span>결제금액</span>
            <strong>{won(total)}</strong>
          </div>
          <button className="btn btn-primary btn-block" style={{ marginTop: 16 }} disabled={submitting || loading}>
            {submitting ? "처리 중..." : `${won(total)} 결제하기`}
          </button>
        </aside>
      </form>

      {/* 이니시스 결제창 호출용 히든 폼 */}
      <form id="inicis-pay-form" ref={payFormRef} method="post" style={{ display: "none" }} />
    </div>
  );
}
