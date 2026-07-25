import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function OrderFailPage({
  searchParams,
}: {
  searchParams: Promise<{ msg?: string; oid?: string }>;
}) {
  const sp = await searchParams;
  return (
    <div className="static-page">
      <h1>결제에 실패했습니다</h1>
      <div className="notice-box" style={{ background: "#fef2f2", borderColor: "#fecaca", color: "#b91c1c" }}>
        {sp.msg ?? "결제 처리 중 오류가 발생했습니다."}
        {sp.oid && (
          <>
            <br />
            주문번호: {sp.oid}
          </>
        )}
      </div>
      <p>
        장바구니 상품은 그대로 보관되어 있습니다. 다시 시도하시거나, 문제가 계속되면
        고객센터(053-382-0994)로 연락해 주세요.
      </p>
      <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
        <Link href="/checkout" className="btn btn-primary">
          다시 결제하기
        </Link>
        <Link href="/cart" className="btn">
          장바구니로
        </Link>
      </div>
    </div>
  );
}
export const runtime = "edge";
