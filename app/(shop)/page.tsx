import Link from "next/link";
import { CATEGORIES } from "@/lib/categories";
import { getBestProducts, getNewProducts, listProducts } from "@/lib/store";
import ShowcaseTabs from "@/components/ShowcaseTabs";
import QuickQuote from "@/components/QuickQuote";

export const dynamic = "force-dynamic";

const CAT_META: Record<string, { icon: string; desc: string }> = {
  hand: { icon: "H", desc: "렌치·플라이어·드라이버" },
  power: { icon: "P", desc: "드릴·임팩·배터리" },
  cutting: { icon: "C", desc: "비트·스텝드릴·날" },
  measure: { icon: "M", desc: "캘리퍼스·수평·계측" },
  air: { icon: "A", desc: "에어건·호스·커플러" },
  welding: { icon: "W", desc: "용접봉·와이어·용접면" },
  safety: { icon: "S", desc: "보호구·현장소모품" },
};

const BRAND_CHIPS = ["BLACKBULL", "JOPLAX", "KUROKIN", "ROBOSTAR", "DCK", "TONE"];

export default async function HomePage() {
  const [best, news, highPrice] = await Promise.all([
    getBestProducts(6),
    getNewProducts(6),
    listProducts({ cat: "all", q: "", sort: "high", page: 1, perPage: 6 }),
  ]);

  return (
    <>
      {/* 히어로 */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="copy">
            <span className="eyebrow">공구 구매부터 기업 견적까지</span>
            <h1>JSTOOL</h1>
            <p>
              작업공구, 절삭공구, 에어·유압, 안전용품을 한 번에 비교하고 빠르게 발주할 수
              있는 산업재 전문 쇼핑 경험입니다.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="#products">
                베스트 상품 보기
              </Link>
              <Link className="btn btn-ghost-light" href="/inquiry">
                대량구매 견적
              </Link>
            </div>
            <div className="metrics">
              <div className="metric">
                <strong>7+</strong>
                <span>전문 카테고리</span>
              </div>
              <div className="metric">
                <strong>1-3일</strong>
                <span>일반 배송 기간</span>
              </div>
              <div className="metric">
                <strong>053</strong>
                <span>지역 기반 상담</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 퀵링크 스트립 */}
      <section className="strip">
        <div className="container">
          <div className="strip-grid">
            <Link href="/inquiry?type=quote">
              <span>01</span>
              <strong>사업자 견적문의</strong>
            </Link>
            <Link href="/inquiry?type=bulk">
              <span>02</span>
              <strong>대량구매 상담</strong>
            </Link>
            <Link href="/order">
              <span>03</span>
              <strong>주문배송조회</strong>
            </Link>
            <Link href="/products?cat=all">
              <span>04</span>
              <strong>브랜드별 상품검색</strong>
            </Link>
          </div>
        </div>
      </section>

      <div className="main-body">
        {/* 카테고리 */}
        <section className="container">
          <div className="section-head">
            <div>
              <h2>전문 카테고리</h2>
              <p>현장에서 자주 찾는 공구군을 빠르게 좁혀보세요.</p>
            </div>
            <Link className="ghost" href="/products?cat=all">
              전체 카테고리 보기
            </Link>
          </div>
          <div className="cats">
            <Link className="cat cat-all" href="/products?cat=all">
              <i>ALL</i>
              <strong>전체상품</strong>
              <span>신상품·베스트 통합</span>
            </Link>
            {CATEGORIES.map((c) => (
              <Link key={c.slug} className="cat" href={`/products?cat=${c.slug}`}>
                <i>{CAT_META[c.slug]?.icon ?? "T"}</i>
                <strong>{c.name}</strong>
                <span>{CAT_META[c.slug]?.desc}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* 쇼케이스 + 빠른 견적 */}
        <section className="container showcase" id="products">
          <ShowcaseTabs best={best} news={news} quote={highPrice.items} />
          <QuickQuote />
        </section>

        {/* 브랜드 */}
        <section className="brands">
          <div className="container">
            <div className="brand-list">
              {BRAND_CHIPS.map((b) => (
                <Link key={b} className="brand-chip" href={`/products?q=${encodeURIComponent(b)}`}>
                  {b}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
export const runtime = "edge";
