"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { CATEGORIES } from "@/lib/categories";
import { cartCount, onCartChange } from "@/lib/cart";

export default function Header() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(cartCount());
    return onCartChange(() => setCount(cartCount()));
  }, []);

  const activeCat =
    pathname === "/products" && !searchParams.get("q")
      ? (searchParams.get("cat") ?? "all")
      : "";
  const q = pathname === "/products" ? (searchParams.get("q") ?? "") : "";

  return (
    <header>
      <div className="topbar">
        <div className="container topbar-inner">
          <div>
            <strong>전국 택배 출고</strong> · 대구 성서산업단지 공구 전문 공급
          </div>
          <nav className="util-nav">
            <Link href="/order">주문조회</Link>
            <Link href="/support">고객센터</Link>
            <Link href="/guide">이용안내</Link>
          </nav>
        </div>
      </div>

      <div className="head">
        <div className="container head-inner">
          <Link className="brand" href="/">
            <span className="mark">JS</span>
            <span>
              <b>JSTOOL</b>
              <span className="sub">INDUSTRIAL TOOL SUPPLY</span>
            </span>
          </Link>
          <form className="search" action="/products" method="get" role="search">
            <input
              type="search"
              name="q"
              placeholder="상품명, 브랜드, 모델명으로 빠르게 검색"
              aria-label="상품 검색"
              defaultValue={q}
              key={q}
            />
            <button type="submit" aria-label="검색">
              <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2.4" style={{ margin: "0 auto" }}>
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </button>
          </form>
          <div className="head-actions">
            <Link className="icon-btn" href="/cart" aria-label="장바구니">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M3 4h2l2.5 12.5a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.2L21 8H6" />
                <circle cx="10" cy="21" r="1.4" />
                <circle cx="18" cy="21" r="1.4" />
              </svg>
              <span className={`cart-count${count > 0 ? " show" : ""}`}>{count}</span>
            </Link>
            <Link className="btn btn-primary" style={{ minHeight: 40 }} href="/inquiry">
              견적문의
            </Link>
          </div>
        </div>
      </div>

      <nav className="nav">
        <div className="container nav-inner">
          <div className="menu">
            <Link href="/products?cat=all" className={activeCat === "all" ? "active" : ""}>
              전체상품
            </Link>
            {CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                href={`/products?cat=${c.slug}`}
                className={activeCat === c.slug ? "active" : ""}
              >
                {c.name}
              </Link>
            ))}
          </div>
          <div className="nav-badge">
            <span className="dot" />
            오늘 주문 16:00 이전 출고 상담
          </div>
        </div>
      </nav>
    </header>
  );
}
