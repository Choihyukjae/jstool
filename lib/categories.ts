export const CATEGORIES = [
  { slug: "hand", name: "작업공구" },
  { slug: "power", name: "전동·엔진" },
  { slug: "cutting", name: "절삭공구" },
  { slug: "measure", name: "측정공구" },
  { slug: "air", name: "에어·유압" },
  { slug: "welding", name: "용접자재" },
  { slug: "safety", name: "산업·안전용품" },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];

export function categoryName(slug: string): string {
  return CATEGORIES.find((c) => c.slug === slug)?.name ?? "전체상품";
}

export const RECOMMENDED_KEYWORDS = ["블랙불", "조플락스", "쿠로킨", "로보스터"];

export const BRAND_COLORS: Record<string, string> = {
  "JOPLAX/조플락스": "#2563eb",
  DCK: "#dc2626",
  "SOLO/솔로": "#7c3aed",
  "MARVEL/마벨": "#0891b2",
  "BLACKBULL/블랙불": "#1e293b",
  "TONE/토네": "#b45309",
  "KUROKIN/쿠로킨": "#166534",
  "ROBOSTAR/로보스터": "#be123c",
  "ZEST/제스트": "#4338ca",
  "DSY/동서양": "#0f766e",
  JSTOOL: "#475569",
};

export const SHIPPING_FEE = 3000;
export const FREE_SHIPPING_MIN = 50000;

export const ORDER_STATUS: Record<string, string> = {
  PENDING: "결제대기",
  AWAITING_DEPOSIT: "입금대기",
  PAID: "결제완료",
  SHIPPING: "배송중",
  DONE: "배송완료",
  CANCELED: "취소",
};
