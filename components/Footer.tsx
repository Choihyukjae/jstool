import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <strong>제이에스툴(JSTOOL)</strong>
            <br />
            대표 강연희 · 대구광역시 달서구 성서서로36안길 17 1층
            <br />
            사업자등록번호 504-29-45757 · Contact bk8481@naver.com
          </div>
          <div style={{ textAlign: "right" }}>
            <div className="footer-tel">053-382-0994</div>
            FAX 053-382-0995
            <br />
            평일 09:00 ~ 18:00 (주말·공휴일 휴무)
          </div>
        </div>
        <nav className="footer-links">
          <Link href="/company">회사소개</Link>
          <Link href="/terms">이용약관</Link>
          <Link href="/privacy">
            <strong>개인정보처리방침</strong>
          </Link>
          <Link href="/guide">이용안내</Link>
          <Link href="/inquiry">대량구매·견적문의</Link>
          <span style={{ marginLeft: "auto", opacity: 0.7 }}>© JSTOOL. All rights reserved.</span>
        </nav>
      </div>
    </footer>
  );
}
