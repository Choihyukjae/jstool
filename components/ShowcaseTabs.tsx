"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Product } from "@/lib/types";
import { won } from "@/lib/format";
import { addToCart } from "@/lib/cart";
import Thumb from "./Thumb";

type View = "best" | "new" | "quote";

const TABS: { key: View; label: string }[] = [
  { key: "best", label: "BEST ITEM" },
  { key: "new", label: "NEW ITEM" },
  { key: "quote", label: "견적 추천" },
];

export default function ShowcaseTabs({
  best,
  news,
  quote,
}: {
  best: Product[];
  news: Product[];
  quote: Product[];
}) {
  const router = useRouter();
  const [view, setView] = useState<View>("best");
  const items = view === "best" ? best : view === "new" ? news : quote;

  function tagOf(p: Product): { label: string; cls: string } {
    if (view === "quote") return { label: "B2B", cls: "" };
    const badges = p.badges.split(",");
    if (badges.includes("NEW")) return { label: "NEW", cls: "new" };
    if (badges.includes("SALE")) return { label: "SALE", cls: "hot" };
    return { label: "BEST", cls: "" };
  }

  return (
    <div className="panel">
      <div className="tabs" role="tablist">
        {TABS.map((t) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={view === t.key}
            className={`tab${view === t.key ? " active" : ""}`}
            onClick={() => setView(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="showcase-grid">
        {items.map((p) => {
          const tag = tagOf(p);
          return (
            <article key={p.id} className="sc-product">
              <Link href={`/product/${p.id}`} className="sc-visual">
                <Thumb brand={p.brand} name={p.name} image={p.image} soldout={!p.stock} />
              </Link>
              <span className={`tag ${tag.cls}`}>{tag.label}</span>
              <Link href={`/product/${p.id}`}>
                <h3>{p.name}</h3>
              </Link>
              <div className="sc-meta">
                <span className="sc-price">{view === "quote" ? "견적문의" : won(p.price)}</span>
                <span className="sc-maker">{p.brand.split("/")[0]}</span>
              </div>
              {view === "quote" ? (
                <Link className="btn btn-primary" href={`/inquiry?type=bulk`}>
                  견적 문의
                </Link>
              ) : (
                <button
                  className="btn btn-primary"
                  disabled={!p.stock}
                  onClick={() => {
                    addToCart(p.id, 1);
                    if (confirm("장바구니에 담았습니다.\n장바구니로 이동할까요?"))
                      router.push("/cart");
                  }}
                >
                  {p.stock ? "장바구니" : "일시품절"}
                </button>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
