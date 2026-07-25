import Link from "next/link";
import { getProduct } from "@/lib/store";
import ProductForm from "@/components/ProductForm";

export const dynamic = "force-dynamic";

export default async function AdminProductEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    return (
      <>
        <h1>상품을 찾을 수 없습니다</h1>
        <Link href="/admin/products" className="btn">
          목록으로
        </Link>
      </>
    );
  }

  return (
    <>
      <h1>상품 수정</h1>
      <ProductForm product={product} />
    </>
  );
}
export const runtime = "edge";
