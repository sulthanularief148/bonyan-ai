import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Each language has its own root layout (app/(en) and app/(ar)), so the 404 page is app/global-not-found.tsx
  experimental: { globalNotFound: true },
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
