import Link from "next/link";
import { won } from "@/lib/format";
import { categoryName } from "@/lib/categories";
import { listAllProducts } from "@/lib/store";
import DeleteProductButton from "@/components/DeleteProductButton";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const products = await listAllProducts();

  return (
    <>
      <div className="admin-toolbar">
        <h1 style={{ margin: 0 }}>상품 관리 ({products.length})</h1>
        <Link href="/admin/products/new" className="btn btn-sm btn-primary">
          + 상품 등록
        </Link>
      </div>
      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>카테고리</th>
            <th>상품명</th>
            <th>가격</th>
            <th>배지</th>
            <th>상태</th>
            <th style={{ width: 140 }}>관리</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td style={{ fontFamily: "monospace", fontSize: 13 }}>{p.id}</td>
              <td>{categoryName(p.cat)}</td>
              <td>
                <div style={{ fontSize: 12, color: "var(--text-sub)" }}>{p.brand}</div>
                {p.name}
              </td>
              <td>{won(p.price)}</td>
              <td>
                {(p.badges ? p.badges.split(",").filter(Boolean) : []).map((b) => (
                  <span key={b} className={`badge badge-${b.toLowerCase()}`} style={{ marginRight: 4 }}>
                    {b}
                  </span>
                ))}
              </td>
              <td>{p.stock ? "판매중" : <span style={{ color: "#dc2626" }}>품절</span>}</td>
              <td>
                <div style={{ display: "flex", gap: 6 }}>
                  <Link href={`/admin/products/${p.id}`} className="btn btn-sm">
                    수정
                  </Link>
                  <DeleteProductButton id={p.id} name={p.name} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
export const runtime = "edge";
