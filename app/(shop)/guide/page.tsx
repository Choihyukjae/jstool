import Link from "next/link";

export const metadata = { title: "이용안내" };

export default function GuidePage() {
  return (
    <div className="static-page">
      <h1>이용안내</h1>

      <h2>주문 방법</h2>
      <ul>
        <li>원하시는 상품을 장바구니에 담은 후 카드결제 또는 무통장입금으로 주문해 주세요.</li>
        <li>전화 주문: 053-382-0994 (평일 09:00~18:00)</li>
        <li>
          대량구매·사업자 견적은{" "}
          <Link href="/inquiry" className="text-link">
            견적 문의
          </Link>
          를 이용해 주세요.
        </li>
      </ul>

      <h2>배송 안내</h2>
      <ul>
        <li>배송비: 3,000원 (50,000원 이상 구매 시 무료배송)</li>
        <li>재고 보유 상품은 당일 또는 익일 출고됩니다.</li>
        <li>도서·산간 지역은 추가 배송비가 발생할 수 있습니다.</li>
        <li>대형·중량 화물은 화물 착불 배송으로 진행될 수 있습니다.</li>
      </ul>

      <h2>교환 및 반품</h2>
      <ul>
        <li>상품 수령 후 7일 이내 교환·반품 신청이 가능합니다.</li>
        <li>단순 변심의 경우 왕복 배송비는 고객 부담입니다.</li>
        <li>상품 불량·오배송의 경우 배송비는 판매자가 부담합니다.</li>
        <li>포장 개봉 후 사용 흔적이 있는 상품은 교환·반품이 어려울 수 있습니다.</li>
      </ul>

      <h2>세금계산서 발행</h2>
      <ul>
        <li>사업자 고객은 세금계산서 발행이 가능합니다.</li>
        <li>주문 시 사업자등록증 사본을 이메일(bk8481@naver.com)로 보내주세요.</li>
      </ul>
    </div>
  );
}
