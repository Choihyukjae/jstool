"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const SLIDES = [
  {
    bg: "linear-gradient(120deg,#16233a,#2b4a7a)",
    title: "조플락스 에어건 & 필터",
    desc: "도장·정비 현장의 필수품, 조플락스 정품을 합리적인 가격으로",
    href: "/products?q=조플락스",
    btn: "바로가기",
  },
  {
    bg: "linear-gradient(120deg,#7c2d12,#ea580c)",
    title: "쿠로킨 신제품 입고",
    desc: "날교체형 플렉시블 기어렌치 CWL-BG 출시",
    href: "/products?q=쿠로킨",
    btn: "바로가기",
  },
  {
    bg: "linear-gradient(120deg,#1e293b,#475569)",
    title: "블랙불 캐리툴 시리즈",
    desc: "현장 작업자를 위한 스마트한 공구 휴대 솔루션",
    href: "/products?q=블랙불",
    btn: "바로가기",
  },
  {
    bg: "linear-gradient(120deg,#134e4a,#0f766e)",
    title: "사업자 대량구매 특가",
    desc: "견적 문의 시 수량별 할인 혜택을 드립니다",
    href: "/inquiry",
    btn: "견적 문의하기",
  },
];

export default function HeroSlider() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIdx((i) => (i + 1) % SLIDES.length), 4500);
    return () => clearInterval(timer);
  }, [idx]);

  return (
    <section className="hero" aria-label="프로모션 배너">
      <div className="hero-track" style={{ transform: `translateX(-${idx * 100}%)` }}>
        {SLIDES.map((s) => (
          <div key={s.title} className="hero-slide" style={{ background: s.bg }}>
            <h2>{s.title}</h2>
            <p>{s.desc}</p>
            <Link className="hero-btn" href={s.href}>
              {s.btn}
            </Link>
          </div>
        ))}
      </div>
      <div className="hero-dots">
        {SLIDES.map((s, i) => (
          <button
            key={s.title}
            className={i === idx ? "active" : ""}
            aria-label={`배너 ${i + 1}`}
            onClick={() => setIdx(i)}
          />
        ))}
      </div>
    </section>
  );
}
