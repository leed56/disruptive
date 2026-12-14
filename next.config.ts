import type { NextConfig } from "next";

const LAKBIZ_TARGET =
  process.env.LAKBIZ_URL ??
  "https://subjects-git-codex-mobile-pos-scan-cart-20261127-nexuserp.vercel.app";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/lakbiz",
        destination: `${LAKBIZ_TARGET}/`,
        permanent: false,
      },
      {
        source: "/lakbiz/:path*",
        destination: `${LAKBIZ_TARGET}/:path*`,
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
