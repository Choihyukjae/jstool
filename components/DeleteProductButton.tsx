"use client";

import { useRouter } from "next/navigation";

export default function DeleteProductButton({ id, name }: { id: string; name: string }) {
  const router = useRouter();
  return (
    <button
      className="btn btn-sm btn-danger"
      onClick={async () => {
        if (!confirm(`'${name}' 상품을 삭제할까요?\n삭제 후 되돌릴 수 없습니다.`)) return;
        const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
        const data = (await res.json()) as { ok: boolean; error?: string };
        if (!data.ok) {
          alert(data.error ?? "삭제에 실패했습니다.");
          return;
        }
        router.refresh();
      }}
    >
      삭제
    </button>
  );
}
