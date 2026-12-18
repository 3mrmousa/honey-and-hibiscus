import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Local files in /public are optimised by Next on demand.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
