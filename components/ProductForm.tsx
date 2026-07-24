"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Product } from "@/lib/types";
import { CATEGORIES } from "@/lib/categories";

export default function ProductForm({ product }: { product?: Product }) {
  const router = useRouter();
  const isEdit = !!product;
  const [submitting, setSubmitting] = useState(false);
  const [badges, setBadges] = useState<string[]>(
    product?.badges ? product.badges.split(",").filter(Boolean) : [],
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    const form = new FormData(e.currentTarget);
    const payload = {
      id: form.get("id"),
      cat: form.get("cat"),
      brand: form.get("brand"),
      name: form.get("name"),
      price: form.get("price"),
      description: form.get("description"),
      image: form.get("image"),
      stock: form.get("stock") === "on",
      sort: form.get("sort"),
      badges,
    };
    try {
      const res = await fetch(
        isEdit ? `/api/admin/products/${product.id}` : "/api/admin/products",
        {
          method: isEdit ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (!data.ok) throw new Error(data.error);
      router.push("/admin/products");
      router.refresh();
    } catch (err) {
      alert((err instanceof Error && err.message) || "저장에 실패했습니다.");
      setSubmitting(false);
    }
  }

  return (
    <form
      className="form-grid"
      onSubmit={handleSubmit}
      style={{ maxWidth: 640, background: "#fff", padding: 24, borderRadius: 12, border: "1px solid var(--line)" }}
    >
      <div className="form-row">
        <div className="form-field">
          <label>
            상품 ID <span className="req">*</span>
          </label>
          <input
            name="id"
            required
            defaultValue={product?.id}
            readOnly={isEdit}
            pattern="[a-z0-9-]{2,64}"
            placeholder="예) dck-grinder-125 (영문/숫자/하이픈)"
            style={isEdit ? { background: "var(--bg-soft)" } : undefined}
          />
        </div>
        <div className="form-field">
          <label>
            카테고리 <span className="req">*</span>
          </label>
          <select name="cat" required defaultValue={product?.cat ?? "hand"}>
            {CATEGORIES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="form-row">
        <div className="form-field">
          <label>
            브랜드 <span className="req">*</span>
          </label>
          <input name="brand" required defaultValue={product?.brand} placeholder="예) DCK 또는 JOPLAX/조플락스" />
        </div>
        <div className="form-field">
          <label>
            판매가(원) <span className="req">*</span>
          </label>
          <input name="price" type="number" required min={0} defaultValue={product?.price} />
        </div>
      </div>
      <div className="form-field">
        <label>
          상품명 <span className="req">*</span>
        </label>
        <input name="name" required defaultValue={product?.name} maxLength={200} />
      </div>
      <div className="form-field">
        <label>상품 설명</label>
        <textarea name="description" defaultValue={product?.description} maxLength={5000} />
      </div>
      <div className="form-field">
        <label>이미지 URL</label>
        <input
          name="image"
          type="url"
          defaultValue={product?.image ?? ""}
          placeholder="https://... (비우면 브랜드 이니셜 표시)"
        />
      </div>
      <div className="form-row">
        <div className="form-field">
          <label>배지</label>
          <div style={{ display: "flex", gap: 14, paddingTop: 8 }}>
            {["BEST", "NEW", "SALE"].map((b) => (
              <label key={b} style={{ display: "flex", gap: 6, fontWeight: 600, fontSize: 14 }}>
                <input
                  type="checkbox"
                  checked={badges.includes(b)}
                  onChange={(e) =>
                    setBadges((prev) =>
                      e.target.checked ? [...prev, b] : prev.filter((x) => x !== b),
                    )
                  }
                />
                {b}
              </label>
            ))}
          </div>
        </div>
        <div className="form-field">
          <label>정렬 우선순위 (낮을수록 앞)</label>
          <input name="sort" type="number" defaultValue={product?.sort ?? 0} />
        </div>
      </div>
      <div className="form-field">
        <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <input type="checkbox" name="stock" defaultChecked={product ? !!product.stock : true} />
          판매중 (해제 시 품절 표시)
        </label>
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <button className="btn btn-primary" disabled={submitting}>
          {submitting ? "저장 중..." : isEdit ? "수정 저장" : "상품 등록"}
        </button>
        <button type="button" className="btn" onClick={() => router.back()}>
          취소
        </button>
      </div>
    </form>
  );
}
