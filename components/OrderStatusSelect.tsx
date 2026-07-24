"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ORDER_STATUS } from "@/lib/categories";

export default function OrderStatusSelect({
  orderId,
  status,
}: {
  orderId: number;
  status: string;
}) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);

  return (
    <select
      defaultValue={status}
      disabled={saving}
      style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--line)", fontSize: 13 }}
      onChange={async (e) => {
        setSaving(true);
        const res = await fetch(`/api/admin/orders/${orderId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: e.target.value }),
        });
        const data = (await res.json()) as { ok: boolean; error?: string };
        if (!data.ok) alert(data.error ?? "상태 변경에 실패했습니다.");
        setSaving(false);
        router.refresh();
      }}
    >
      {Object.entries(ORDER_STATUS).map(([k, label]) => (
        <option key={k} value={k}>
          {label}
        </option>
      ))}
    </select>
  );
}
