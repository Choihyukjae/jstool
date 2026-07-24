import { CATEGORIES } from "./categories";

export interface ProductInput {
  id: string;
  cat: string;
  brand: string;
  name: string;
  price: number;
  description: string;
  image: string | null;
  badges: string;
  stock: number;
  sort: number;
}

/** 관리자 상품 입력 검증. 성공 시 정규화된 입력, 실패 시 오류 메시지 반환 */
export function validateProduct(body: Record<string, unknown>): ProductInput | string {
  const id = String(body.id ?? "").trim().toLowerCase();
  const cat = String(body.cat ?? "");
  const brand = String(body.brand ?? "").trim();
  const name = String(body.name ?? "").trim();
  const price = Math.floor(Number(body.price));
  const description = String(body.description ?? "").trim();
  const image = String(body.image ?? "").trim() || null;
  const stock = body.stock ? 1 : 0;
  const sort = Math.floor(Number(body.sort)) || 0;
  const badges = Array.isArray(body.badges)
    ? (body.badges as string[]).filter((b) => ["BEST", "NEW", "SALE"].includes(b)).join(",")
    : "";

  if (!/^[a-z0-9-]{2,64}$/.test(id)) return "상품 ID는 영문 소문자/숫자/하이픈 2~64자여야 합니다.";
  if (!CATEGORIES.some((c) => c.slug === cat)) return "카테고리가 올바르지 않습니다.";
  if (!brand || brand.length > 100) return "브랜드를 입력해 주세요.";
  if (!name || name.length > 200) return "상품명을 입력해 주세요.";
  if (!Number.isFinite(price) || price < 0 || price > 100_000_000) return "가격이 올바르지 않습니다.";

  return { id, cat, brand, name, price, description, image, badges, stock, sort };
}
