"use client";

import { useState } from "react";

export default function QuickQuote() {
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: form.get("type"),
          name: form.get("name"),
          phone: form.get("phone"),
          message: form.get("message"),
        }),
      });
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (!data.ok) throw new Error(data.error);
      alert("견적 요청이 접수되었습니다.\n담당자가 확인 후 연락드리겠습니다.");
      formEl.reset();
    } catch (err) {
      alert(
        (err instanceof Error && err.message) ||
          "접수에 실패했습니다. 전화(053-382-0994)로 문의해 주세요.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <aside className="quote" id="quote">
      <h2>빠른 견적 요청</h2>
      <p>모델명이나 필요한 수량만 남기면 담당자가 확인 후 연락드립니다.</p>
      <form className="quote-form" onSubmit={handleSubmit}>
        <label>
          구매 유형
          <select name="type" defaultValue="bulk">
            <option value="bulk">사업자 대량구매</option>
            <option value="quote">일반 구매 상담</option>
            <option value="partner">납품 단가 문의</option>
            <option value="etc">기타 문의</option>
          </select>
        </label>
        <label>
          업체명 / 성함
          <input name="name" required maxLength={100} placeholder="예: 제이에스산업 / 홍길동" />
        </label>
        <label>
          찾는 상품
          <input name="message" required maxLength={500} placeholder="예: 에어건 TG-25 10개" />
        </label>
        <label>
          연락처
          <input name="phone" type="tel" required maxLength={30} placeholder="010-0000-0000" />
        </label>
        <button className="btn btn-primary btn-block" disabled={submitting}>
          {submitting ? "접수 중..." : "견적 접수"}
        </button>
      </form>
      <div className="support">
        <div>
          <strong>전화</strong>053-382-0994
        </div>
        <div>
          <strong>팩스</strong>053-382-0995
        </div>
      </div>
    </aside>
  );
}
