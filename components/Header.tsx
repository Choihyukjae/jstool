"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { CATEGORIES, RECOMMENDED_KEYWORDS } from "@/lib/categories";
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
    pathname === "/products" ? (searchParams.get("cat") ?? "all") : "";
  const q = pathname === "/products" ? (searchParams.get("q") ?? "") : "";

  return (
    <header>
      <div className="topbar">
        <div className="container topbar-inner">
          <span className="topbar-text">
            대구 산업공구 전문 유통 <strong>제이에스툴</strong>
          </span>
          <nav className="util-nav">
            <Link href="/order">주문조회</Link>
            <Link href="/support">고객센터</Link>
            <Link href="/inquiry">견적문의</Link>
          </nav>
        </div>
      </div>

      <div className="container header-main">
        <Link className="logo" href="/">
          JS<span>TOOL</span>
          <em>제이에스툴</em>
        </Link>
        <form className="search-box" action="/products" method="get" role="search">
          <input
            type="search"
            name="q"
            placeholder="상품명 또는 브랜드 검색"
            aria-label="상품 검색"
            defaultValue={q}
            key={q}
          />
          <button type="submit" aria-label="검색">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </button>
        </form>
        <Link className="cart-link" href="/cart" aria-label="장바구니">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M3 4h2l2.5 12.5a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.2L21 8H6" />
            <circle cx="10" cy="21" r="1.4" />
            <circle cx="18" cy="21" r="1.4" />
          </svg>
          <span className={`cart-count${count > 0 ? " show" : ""}`}>{count}</span>
        </Link>
      </div>

      <div className="keyword-row container">
        추천 검색어
        {RECOMMENDED_KEYWORDS.map((k) => (
          <Link key={k} href={`/products?q=${encodeURIComponent(k)}`}>
            #{k}
          </Link>
        ))}
      </div>

      <nav className="cat-nav">
        <div className="container cat-nav-inner">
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
      </nav>
    </header>
  );
}
