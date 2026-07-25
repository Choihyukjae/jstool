import Link from "next/link";
import type { Metadata } from "next";
import { CATEGORIES, categoryName } from "@/lib/categories";
import { listProducts, type ProductSort } from "@/lib/store";
import ProductCard from "@/components/ProductCard";

export const dynamic = "force-dynamic";

const PER_PAGE = 12;

const SORT_LABELS: Record<ProductSort, string> = {
  popular: "인기순",
  new: "신상품순",
  low: "낮은가격순",
  high: "높은가격순",
  name: "상품명순",
};

interface Params {
  cat?: string;
  q?: string;
  sort?: string;
  page?: string;
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Params>;
}): Promise<Metadata> {
  const sp = await searchParams;
  return { title: sp.q ? `'${sp.q}' 검색결과` : categoryName(sp.cat ?? "all") };
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<Params>;
}) {
  const sp = await searchParams;
  const cat = sp.cat && CATEGORIES.some((c) => c.slug === sp.cat) ? sp.cat : "all";
  const q = (sp.q ?? "").trim();
  const sortKey: ProductSort =
    sp.sort && sp.sort in SORT_LABELS ? (sp.sort as ProductSort) : "popular";
  const page = Math.max(1, parseInt(sp.page ?? "1") || 1);

  const { items, total } = await listProducts({
    cat,
    q,
    sort: sortKey,
    page,
    perPage: PER_PAGE,
  });
  const pages = Math.max(1, Math.ceil(total / PER_PAGE));

  const link = (over: { sort?: string; page?: number }) => {
    const p = new URLSearchParams();
    if (q) p.set("q", q);
    else p.set("cat", cat);
    const s = over.sort ?? sortKey;
    if (s !== "popular") p.set("sort", s);
    const pg = over.page ?? 1;
    if (pg > 1) p.set("page", String(pg));
    return `/products?${p.toString()}`;
  };

  return (
    <div className="container">
      <div className="page-head">
        <h1>{q ? `'${q}' 검색결과` : categoryName(cat)}</h1>
        <div className="result-count">총 {total}개 상품</div>
      </div>

      <div className="list-toolbar">
        <nav className="sort-nav" aria-label="정렬">
          {(Object.entries(SORT_LABELS) as [ProductSort, string][]).map(([key, label]) => (
            <Link
              key={key}
              href={link({ sort: key, page: 1 })}
              className={key === sortKey ? "active" : ""}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>

      {items.length === 0 ? (
        <div className="empty-state">
          <strong>검색 결과가 없습니다</strong>
          다른 검색어나 카테고리를 선택해 보세요.
        </div>
      ) : (
        <div className="product-grid">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}

      {pages > 1 && (
        <nav className="pagination" aria-label="페이지">
          {page > 1 ? (
            <Link href={link({ page: page - 1 })}>‹</Link>
          ) : (
            <span className="disabled">‹</span>
          )}
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) =>
            n === page ? (
              <span key={n} className="active">
                {n}
              </span>
            ) : (
              <Link key={n} href={link({ page: n })}>
                {n}
              </Link>
            ),
          )}
          {page < pages ? (
            <Link href={link({ page: page + 1 })}>›</Link>
          ) : (
            <span className="disabled">›</span>
          )}
        </nav>
      )}
    </div>
  );
}
export const runtime = "edge";
