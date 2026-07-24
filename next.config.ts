import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

// `next dev`에서 D1 등 Cloudflare 바인딩을 사용할 수 있게 함
initOpenNextCloudflareForDev();

const nextConfig: NextConfig = {};

export default nextConfig;
