"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { addToCart } from "@/lib/cart";
import { won } from "@/lib/format";

export default function BuyBox({
  productId,
  price,
  inStock,
}: {
  productId: string;
  price: number;
  inStock: boolean;
}) {
  const router = useRouter();
  const [qty, setQty] = useState(1);

  const clamp = (n: number) => Math.min(999, Math.max(1, n || 1));

  if (!inStock) {
    return (
      <div className="detail-actions">
        <button className="btn btn-block" disabled>
          일시품절
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="qty-row">
        <span style={{ fontWeight: 700, fontSize: 14 }}>수량</span>
        <div className="qty-box">
          <button type="button" aria-label="수량 감소" onClick={() => setQty((v) => clamp(v - 1))}>
            −
          </button>
          <input
            type="number"
            value={qty}
            min={1}
            max={999}
            onChange={(e) => setQty(clamp(parseInt(e.target.value)))}
          />
          <button type="button" aria-label="수량 증가" onClick={() => setQty((v) => clamp(v + 1))}>
            +
          </button>
        </div>
      </div>
      <div className="detail-total">
        <span>총 상품금액</span>
        <strong>{won(price * qty)}</strong>
      </div>
      <div className="detail-actions">
        <button
          className="btn btn-primary btn-block"
          onClick={() => {
            addToCart(productId, qty);
            if (confirm("장바구니에 담았습니다.\n장바구니로 이동할까요?")) router.push("/cart");
          }}
        >
          장바구니 담기
        </button>
        <button
          className="btn btn-navy btn-block"
          onClick={() => {
            addToCart(productId, qty);
            router.push("/checkout");
          }}
        >
          바로구매
        </button>
      </div>
    </>
  );
}
