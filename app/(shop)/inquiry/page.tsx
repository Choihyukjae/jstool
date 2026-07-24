"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";

function InquiryForm() {
  const searchParams = useSearchParams();
  const initType = searchParams.get("type") ?? "bulk";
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
        body: JSON.stringify(Object.fromEntries(form.entries())),
      });
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (!data.ok) throw new Error(data.error);
      alert("문의가 접수되었습니다.\n담당자가 확인 후 연락드리겠습니다.");
      formEl.reset();
    } catch (err) {
      alert(
        (err instanceof Error && err.message) ||
          "문의 접수에 실패했습니다.\n전화(053-382-0994)로 문의해 주세요.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <div className="form-field">
        <label>
          문의 유형 <span className="req">*</span>
        </label>
        <select name="type" defaultValue={initType} required>
          <option value="bulk">대량구매 문의</option>
          <option value="quote">사업자 견적 신청</option>
          <option value="partner">제휴 문의</option>
          <option value="etc">기타 문의</option>
        </select>
      </div>
      <div className="form-row">
        <div className="form-field">
          <label>
            업체명 / 성함 <span className="req">*</span>
          </label>
          <input name="name" required maxLength={100} placeholder="예) 제이에스산업 / 홍길동" />
        </div>
        <div className="form-field">
          <label>
            연락처 <span className="req">*</span>
          </label>
          <input name="phone" type="tel" required maxLength={30} placeholder="010-1234-5678" />
        </div>
      </div>
      <div className="form-field">
        <label>이메일</label>
        <input name="email" type="email" maxLength={200} />
      </div>
      <div className="form-field">
        <label>
          문의 내용 <span className="req">*</span>
        </label>
        <textarea
          name="message"
          required
          maxLength={5000}
          placeholder="필요하신 품목, 수량, 납기 등을 적어주시면 견적 산출이 빠릅니다."
        />
      </div>
      <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
        {submitting ? "접수 중..." : "문의 접수하기"}
      </button>
    </form>
  );
}

export default function InquiryPage() {
  return (
    <div className="static-page">
      <h1>대량구매·견적 문의</h1>
      <p style={{ marginBottom: 24, color: "var(--text-sub)" }}>
        사업자 대량구매, 제휴, 견적 문의를 남겨주시면 담당자가 확인 후 연락드립니다.
        <br />
        급하신 경우 <strong style={{ color: "var(--text)" }}>053-382-0994</strong>로 전화
        주세요. (평일 09:00~18:00)
      </p>
      <Suspense>
        <InquiryForm />
      </Suspense>
    </div>
  );
}
