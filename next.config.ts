import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Project covers and galleries are Contentful assets.
    remotePatterns: [{ protocol: "https", hostname: "images.ctfassets.net" }],
  },
  experimental: {
    optimizePackageImports: [],
  },
};

export default nextConfig;
