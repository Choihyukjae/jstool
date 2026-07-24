import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-info">
          <div className="footer-logo">JSTOOL 제이에스툴</div>
          <p>
            상호 제이에스툴 &nbsp;|&nbsp; 대표 강연희 &nbsp;|&nbsp; 사업자등록번호 504-29-45757
            <br />
            대구광역시 달서구 성서서로36안길 17 1층
            <br />
            이메일 bk8481@naver.com
          </p>
          <p className="footer-copy">© JSTOOL. All rights reserved.</p>
        </div>
        <div className="footer-cs">
          <div className="footer-title">고객센터</div>
          <div className="footer-tel">053-382-0994</div>
          <p>
            FAX 053-382-0995
            <br />
            평일 09:00 ~ 18:00 (주말·공휴일 휴무)
          </p>
        </div>
        <nav className="footer-links">
          <Link href="/company">회사소개</Link>
          <Link href="/terms">이용약관</Link>
          <Link href="/privacy">
            <strong>개인정보처리방침</strong>
          </Link>
          <Link href="/guide">이용안내</Link>
          <Link href="/inquiry">대량구매·견적문의</Link>
        </nav>
      </div>
    </footer>
  );
}
