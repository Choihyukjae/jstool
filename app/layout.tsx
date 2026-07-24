import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "제이에스툴 JSTOOL — 산업공구 전문 쇼핑몰",
    template: "%s — 제이에스툴 JSTOOL",
  },
  description:
    "작업공구, 전동공구, 절삭·측정공구, 에어·유압, 용접자재, 산업안전용품 전문 유통 제이에스툴",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
