// /admin 하위 전체(로그인 포함)를 Edge 런타임으로 통일 — next-on-pages 빌드 요건
export const runtime = "edge";

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
