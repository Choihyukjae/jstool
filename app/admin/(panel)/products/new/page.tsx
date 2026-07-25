import ProductForm from "@/components/ProductForm";

export const dynamic = "force-dynamic";

export default function AdminProductNewPage() {
  return (
    <>
      <h1>상품 등록</h1>
      <ProductForm />
    </>
  );
}
export const runtime = "edge";
