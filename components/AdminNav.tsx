"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const MENUS = [
  { href: "/admin", label: "대시보드", exact: true },
  { href: "/admin/products", label: "상품 관리" },
  { href: "/admin/orders", label: "주문 관리" },
  { href: "/admin/inquiries", label: "문의 관리" },
];

export default function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <aside className="admin-side">
      <div className="admin-logo">
        JS<span>TOOL</span> 관리자
      </div>
      <nav>
        {MENUS.map((m) => (
          <Link
            key={m.href}
            href={m.href}
            className={
              (m.exact ? pathname === m.href : pathname.startsWith(m.href)) ? "active" : ""
            }
          >
            {m.label}
          </Link>
        ))}
      </nav>
      <div className="admin-bottom">
        <Link href="/" style={{ display: "block", fontSize: 13, marginBottom: 10 }}>
          쇼핑몰 바로가기 →
        </Link>
        <button className="btn btn-sm" onClick={logout}>
          로그아웃
        </button>
      </div>
    </aside>
  );
}
