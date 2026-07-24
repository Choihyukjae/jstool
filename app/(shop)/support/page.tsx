import Link from "next/link";

export const metadata = { title: "고객센터" };

export default function SupportPage() {
  return (
    <div className="static-page">
      <h1>고객센터</h1>

      <div
        style={{
          padding: 28,
          background: "var(--bg-soft)",
          borderRadius: 12,
          marginBottom: 32,
        }}
      >
        <div style={{ fontSize: 14, fontWeight: 700, color: "var(--text-sub)" }}>전화 문의</div>
        <div style={{ fontSize: 34, fontWeight: 900, color: "var(--navy)" }}>053-382-0994</div>
        <div style={{ marginTop: 6, fontSize: 14, color: "var(--text-sub)" }}>
          평일 09:00 ~ 18:00 (주말·공휴일 휴무) | FAX 053-382-0995 | bk8481@naver.com
        </div>
      </div>

      <h2>자주 묻는 질문</h2>

      <h2 style={{ fontSize: 16 }}>Q. 배송은 얼마나 걸리나요?</h2>
      <p>
        재고 보유 상품은 당일 또는 익일 출고되며, 출고 후 1~2일 내 수령 가능합니다. 주문
        제작 상품은 별도 안내드립니다.
      </p>

      <h2 style={{ fontSize: 16 }}>Q. 세금계산서 발행이 가능한가요?</h2>
      <p>네, 사업자 고객은 발행 가능합니다. 사업자등록증 사본을 이메일로 보내주시면 처리해 드립니다.</p>

      <h2 style={{ fontSize: 16 }}>Q. 대량구매 할인이 있나요?</h2>
      <p>
        수량에 따라 할인 견적을 드립니다.{" "}
        <Link href="/inquiry" className="text-link">
          견적 문의
        </Link>
        를 남겨주시거나 전화 주세요.
      </p>

      <h2 style={{ fontSize: 16 }}>Q. 교환/반품은 어떻게 하나요?</h2>
      <p>
        수령 후 7일 이내 고객센터로 연락 주시면 안내해 드립니다. 자세한 내용은{" "}
        <Link href="/guide" className="text-link">
          이용안내
        </Link>
        를 참고해 주세요.
      </p>
    </div>
  );
}
