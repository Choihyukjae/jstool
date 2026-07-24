"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { CartItem, Product } from "@/lib/types";
import { readCart, setCartQty, removeFromCart, onCartChange } from "@/lib/cart";
import { won } from "@/lib/format";
import { FREE_SHIPPING_MIN, SHIPPING_FEE } from "@/lib/categories";
import Thumb from "@/components/Thumb";

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [products, setProducts] = useState<Record<string, Product>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = () => setItems(readCart());
    load();
    return onCartChange(load);
  }, []);

  useEffect(() => {
    const ids = items.map((it) => it.id);
    if (ids.length === 0) {
      setLoading(false);
      return;
    }
    fetch(`/api/products?ids=${ids.join(",")}`)
      .then((r) => r.json() as Promise<{ products: Product[] }>)
      .then((data) => {
        const map: Record<string, Product> = {};
        for (const p of data.products) map[p.id] = p;
        setProducts(map);
      })
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items.map((i) => i.id).join(",")]);

  const rows = items
    .map((it) => ({ ...it, p: products[it.id] }))
    .filter((it) => it.p);
  const subtotal = rows.reduce((s, it) => s + it.p.price * it.qty, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_MIN ? 0 : SHIPPING_FEE;

  return (
    <div className="container">
      <div className="page-head">
        <h1>장바구니</h1>
      </div>

      {items.length === 0 ? (
        <div className="empty-state">
          <strong>장바구니가 비어 있습니다</strong>
          원하시는 상품을 담아보세요.
          <br />
          <br />
          <Link href="/products?cat=all" className="btn btn-navy">
            쇼핑 계속하기
          </Link>
        </div>
      ) : loading ? (
        <div className="empty-state">불러오는 중...</div>
      ) : (
        <>
          <table className="cart-table">
            <thead>
              <tr>
                <th>상품정보</th>
                <th style={{ width: 130 }}>수량</th>
                <th style={{ width: 120 }}>금액</th>
                <th style={{ width: 90 }}>삭제</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((it) => (
                <tr key={it.id}>
                  <td>
                    <Link className="cart-prod" href={`/product/${it.p.id}`}>
                      <Thumb brand={it.p.brand} name={it.p.name} image={it.p.image} />
                      <div>
                        <div className="card-brand">{it.p.brand}</div>
                        <div style={{ fontWeight: 600 }}>{it.p.name}</div>
                        <div style={{ fontSize: 13, color: "var(--text-sub)" }}>
                          {won(it.p.price)}
                        </div>
                      </div>
                    </Link>
                  </td>
                  <td>
                    <div className="qty-box" style={{ margin: "0 auto", width: "fit-content" }}>
                      <button onClick={() => setCartQty(it.id, it.qty - 1)}>−</button>
                      <input
                        type="number"
                        value={it.qty}
                        min={1}
                        onChange={(e) =>
                          setCartQty(it.id, Math.max(1, parseInt(e.target.value) || 1))
                        }
                      />
                      <button onClick={() => setCartQty(it.id, it.qty + 1)}>+</button>
                    </div>
                  </td>
                  <td style={{ fontWeight: 700 }}>{won(it.p.price * it.qty)}</td>
                  <td>
                    <button className="cart-remove" onClick={() => removeFromCart(it.id)}>
                      삭제
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="cart-summary">
            <div>
              <span>상품금액</span>
              <span>{won(subtotal)}</span>
            </div>
            <div>
              <span>배송비</span>
              <span>{shipping ? won(shipping) : "무료"}</span>
            </div>
            {shipping > 0 && (
              <div style={{ fontSize: 13, color: "var(--text-sub)" }}>
                <span>※ {won(FREE_SHIPPING_MIN - subtotal)} 추가 구매 시 무료배송</span>
              </div>
            )}
            <div className="total">
              <span>결제예정금액</span>
              <strong>{won(subtotal + shipping)}</strong>
            </div>
            <Link
              href="/checkout"
              className="btn btn-primary btn-block"
              style={{ marginTop: 16 }}
            >
              주문하기
            </Link>
            <Link href="/products?cat=all" className="btn btn-block" style={{ marginTop: 8 }}>
              쇼핑 계속하기
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
