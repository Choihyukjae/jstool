import { Suspense } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Suspense fallback={<header style={{ height: 180 }} />}>
        <Header />
      </Suspense>
      <main>{children}</main>
      <Footer />
    </>
  );
}
