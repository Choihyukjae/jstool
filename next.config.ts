import type { NextConfig } from "next";
import { setupDevPlatform } from "@cloudflare/next-on-pages/next-dev";

// `next dev`에서 Cloudflare 바인딩/환경변수(.dev.vars)를 사용할 수 있게 함
if (process.env.NODE_ENV === "development") {
  void setupDevPlatform();
}

const nextConfig: NextConfig = {};

export default nextConfig;
