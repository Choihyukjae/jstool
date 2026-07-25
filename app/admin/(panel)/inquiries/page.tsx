import { formatDate } from "@/lib/format";
import { listInquiries } from "@/lib/store";
import InquiryDoneButton from "@/components/InquiryDoneButton";

export const dynamic = "force-dynamic";

const TYPE_LABEL: Record<string, string> = {
  bulk: "대량구매",
  quote: "사업자 견적",
  partner: "제휴",
  etc: "기타",
};

export default async function AdminInquiriesPage() {
  const inquiries = await listInquiries(200);

  return (
    <>
      <h1>문의 관리 ({inquiries.filter((i) => i.status === "NEW").length}건 미처리)</h1>
      <table className="admin-table">
        <thead>
          <tr>
            <th style={{ width: 110 }}>유형</th>
            <th>문의자</th>
            <th>내용</th>
            <th style={{ width: 150 }}>일시</th>
            <th style={{ width: 140 }}>처리</th>
          </tr>
        </thead>
        <tbody>
          {inquiries.length === 0 && (
            <tr>
              <td colSpan={5} style={{ textAlign: "center", color: "var(--text-sub)" }}>
                접수된 문의가 없습니다.
              </td>
            </tr>
          )}
          {inquiries.map((q) => (
            <tr key={q.id} style={q.status === "DONE" ? { opacity: 0.55 } : undefined}>
              <td>
                <span className={`status-chip ${q.status === "NEW" ? "status-PAID" : "status-PENDING"}`}>
                  {TYPE_LABEL[q.type] ?? q.type}
                </span>
              </td>
              <td>
                {q.name}
                <div style={{ fontSize: 12, color: "var(--text-sub)" }}>{q.phone}</div>
                {q.email && (
                  <div style={{ fontSize: 12, color: "var(--text-sub)" }}>{q.email}</div>
                )}
              </td>
              <td style={{ fontSize: 13, whiteSpace: "pre-line", maxWidth: 420 }}>{q.message}</td>
              <td style={{ fontSize: 13 }}>{formatDate(q.created_at)}</td>
              <td>
                <InquiryDoneButton id={Number(q.id)} status={q.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
export const runtime = "edge";
