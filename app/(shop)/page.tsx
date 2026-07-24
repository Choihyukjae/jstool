import Link from "next/link";
import { CATEGORIES } from "@/lib/categories";
import { getBestProducts, getNewProducts } from "@/lib/store";
import ProductCard from "@/components/ProductCard";
import HeroSlider from "@/components/HeroSlider";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [best, news] = await Promise.all([getBestProducts(12), getNewProducts(8)]);

  return (
    <>
      <HeroSlider />

      <section className="section container">
        <div className="quick-cats">
          {CATEGORIES.map((c) => (
            <Link key={c.slug} className="quick-cat" href={`/products?cat=${c.slug}`}>
              {c.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="section container">
        <div className="section-head">
          <h2>BEST ITEM</h2>
          <p>가장 많이 찾는 인기 상품</p>
          <Link className="more" href="/products?cat=all">
            전체보기 →
          </Link>
        </div>
        <div className="product-grid">
          {best.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {news.length > 0 && (
        <section className="section container">
          <div className="section-head">
            <h2>NEW ITEM</h2>
            <p>새로 입고된 신상품</p>
          </div>
          <div className="product-grid">
            {news.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      <section className="cs-strip">
        <div className="container cs-strip-inner">
          <div className="cs-item">
            <div className="cs-title">고객센터</div>
            <div className="cs-big">053-382-0994</div>
            <div className="cs-desc">평일 09:00 ~ 18:00</div>
          </div>
          <Link className="cs-item" href="/order">
            <div className="cs-title">주문·배송조회</div>
            <div className="cs-desc">주문 내역과 배송 현황을 확인하세요</div>
          </Link>
          <Link className="cs-item" href="/inquiry">
            <div className="cs-title">대량구매 문의</div>
            <div className="cs-desc">수량별 할인 견적을 받아보세요</div>
          </Link>
          <Link className="cs-item" href="/inquiry?type=partner">
            <div className="cs-title">제휴·사업자 견적</div>
            <div className="cs-desc">기업 고객 전용 상담 창구</div>
          </Link>
        </div>
      </section>
    </>
  );
}
