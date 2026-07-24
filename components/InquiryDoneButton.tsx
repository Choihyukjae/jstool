"use client";

import { useRouter } from "next/navigation";

export default function InquiryDoneButton({ id, status }: { id: number; status: string }) {
  const router = useRouter();
  const done = status === "DONE";
  return (
    <button
      className={`btn btn-sm${done ? "" : " btn-primary"}`}
      onClick={async () => {
        const res = await fetch(`/api/admin/inquiries/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: done ? "NEW" : "DONE" }),
        });
        const data = (await res.json()) as { ok: boolean; error?: string };
        if (!data.ok) alert(data.error ?? "변경에 실패했습니다.");
        router.refresh();
      }}
    >
      {done ? "미처리로 변경" : "처리 완료"}
    </button>
  );
}
