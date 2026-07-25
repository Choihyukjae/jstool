import Link from "next/link";
import { won, formatDate } from "@/lib/format";
import { ORDER_STATUS } from "@/lib/categories";
import { getDashboardCounts, getRecentOrders, isMockMode } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [c, recentOrders] = await Promise.all([getDashboardCounts(), getRecentOrders(8)]);

  return (
    <>
      <h1>대시보드</h1>
      {isMockMode() && (
        <div className="notice-box">
          <strong>가데이터 모드로 동작 중입니다.</strong> PlanetScale 접속 정보(.dev.vars 또는
          시크릿)를 설정하면 실DB로 전환됩니다. 이 모드의 주문/문의/상품 변경은 서버 재시작
          시 초기화됩니다.
        </div>
      )}
      <div className="admin-cards">
        <div className="admin-card">
          <div className="label">등록 상품</div>
          <div className="value">{Number(c?.products ?? 0)}</div>
        </div>
        <div className="admin-card">
          <div className="label">전체 주문</div>
          <div className="value">{Number(c?.orders ?? 0)}</div>
        </div>
        <div className="admin-card">
          <div className="label">결제완료 (처리 대기)</div>
          <div className="value">{Number(c?.paid ?? 0)}</div>
        </div>
        <div className="admin-card">
          <div className="label">신규 문의</div>
          <div className="value">{Number(c?.inquiries ?? 0)}</div>
        </div>
      </div>

      <div className="admin-toolbar">
        <h2 style={{ fontSize: 17, fontWeight: 800 }}>최근 주문</h2>
        <Link href="/admin/orders" className="btn btn-sm">
          전체 보기
        </Link>
      </div>
      <table className="admin-table">
        <thead>
          <tr>
            <th>주문번호</th>
            <th>주문자</th>
            <th>금액</th>
            <th>상태</th>
            <th>일시</th>
          </tr>
        </thead>
        <tbody>
          {recentOrders.length === 0 && (
            <tr>
              <td colSpan={5} style={{ textAlign: "center", color: "var(--text-sub)" }}>
                아직 주문이 없습니다.
              </td>
            </tr>
          )}
          {recentOrders.map((o) => (
            <tr key={o.id}>
              <td>{o.oid}</td>
              <td>{o.name}</td>
              <td>{won(o.total)}</td>
              <td>
                <span className={`status-chip status-${o.status}`}>
                  {ORDER_STATUS[o.status] ?? o.status}
                </span>
              </td>
              <td>{formatDate(o.created_at)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
export const runtime = "edge";
