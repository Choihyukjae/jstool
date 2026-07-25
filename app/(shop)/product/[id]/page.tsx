import Link from "next/link";
import type { Metadata } from "next";
import { getProduct, getRelatedProducts } from "@/lib/store";
import { categoryName } from "@/lib/categories";
import { won } from "@/lib/format";
import Thumb from "@/components/Thumb";
import ProductCard from "@/components/ProductCard";
import BuyBox from "@/components/BuyBox";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const p = await getProduct(id);
  return { title: p?.name ?? "상품상세" };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const p = await getProduct(id);

  if (!p) {
    return (
      <div className="container">
        <div className="empty-state">
          <strong>상품을 찾을 수 없습니다</strong>
          <br />
          <Link href="/products?cat=all" className="btn" style={{ marginTop: 16 }}>
            전체상품 보기
          </Link>
        </div>
      </div>
    );
  }

  const related = await getRelatedProducts(p.cat, p.id, 4);
  const badges = p.badges ? p.badges.split(",").filter(Boolean) : [];

  return (
    <div className="container">
      <div className="detail-wrap">
        <div className="detail-thumb">
          <Thumb brand={p.brand} name={p.name} image={p.image} soldout={!p.stock} />
        </div>
        <div className="detail-info">
          <div className="brand-line">
            {p.brand}{" "}
            {badges.map((b) => (
              <span key={b} className={`badge badge-${b.toLowerCase()}`}>
                {b}
              </span>
            ))}
          </div>
          <h1>{p.name}</h1>
          <div className="detail-price">{won(p.price)}</div>
          <dl className="detail-meta">
            <div>
              <dt>카테고리</dt>
              <dd>
                <Link href={`/products?cat=${p.cat}`}>{categoryName(p.cat)}</Link>
              </dd>
            </div>
            <div>
              <dt>배송비</dt>
              <dd>3,000원 (50,000원 이상 무료배송)</dd>
            </div>
            <div>
              <dt>재고</dt>
              <dd>{p.stock ? "재고 보유 (당일/익일 출고)" : "일시품절"}</dd>
            </div>
          </dl>
          <BuyBox productId={p.id} price={p.price} inStock={!!p.stock} />
        </div>
      </div>

      <section className="detail-desc">
        <h2>상품 설명</h2>
        <p>{p.description}</p>
        <p style={{ marginTop: 12, color: "var(--text-sub)", fontSize: 14 }}>
          ※ 대량 구매 시{" "}
          <Link href="/inquiry" style={{ color: "var(--accent-dark)", fontWeight: 700 }}>
            견적 문의
          </Link>
          를 이용하시면 수량별 할인 혜택을 받으실 수 있습니다.
        </p>
      </section>

      {related.length > 0 && (
        <section className="section" style={{ paddingTop: 0, paddingBottom: 40 }}>
          <div className="section-head">
            <h2>같은 카테고리 상품</h2>
          </div>
          <div className="product-grid">
            {related.map((r) => (
              <ProductCard key={r.id} product={r} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
export const runtime = "edge";
