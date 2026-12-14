import type { NextConfig } from "next";

const LAKBIZ_TARGET =
  process.env.LAKBIZ_URL ??
  "https://subjects-git-codex-mobile-pos-scan-cart-20261127-nexuserp.vercel.app";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: "/lakbiz",
        destination: `${LAKBIZ_TARGET}/lakbiz`,
      },
      {
        source: "/lakbiz/:path*",
        destination: `${LAKBIZ_TARGET}/lakbiz/:path*`,
      },
    ];
  },
};

export default nextConfig;
