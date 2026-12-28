import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Tailwind CSS 4 con su loader para Turbopack.
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"] } },
  },
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    globalNotFound: true,
  },
};

export default nextConfig;
