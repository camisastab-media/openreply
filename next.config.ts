import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  turbopack: {
    root: process.cwd(),
  },
  async rewrites() {
    return [{ source: "/media-kit", destination: "/media-kit/index.html" }];
  },
};

export default nextConfig;
