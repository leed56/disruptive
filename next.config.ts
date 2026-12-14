import type { NextConfig } from "next";

const LAKBIZ_TARGET =
  process.env.LAKBIZ_URL ??
  "https://subjects-git-codex-mobile-pos-scan-cart-20261127-nexuserp.vercel.app";

const BRAINCOINS_TARGET =
  process.env.BRAINCOINS_URL ?? "https://braincoins5th-ten.vercel.app";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/braincoins",
        destination: "/Braincoins",
        permanent: false,
      },
      {
        source: "/braincoins/:path*",
        destination: "/Braincoins/:path*",
        permanent: false,
      },
    ];
  },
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
      {
        source: "/Braincoins",
        destination: `${BRAINCOINS_TARGET}/Braincoins`,
      },
      {
        source: "/Braincoins/:path*",
        destination: `${BRAINCOINS_TARGET}/Braincoins/:path*`,
      },
    ];
  },
};

export default nextConfig;
