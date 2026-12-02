import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static site: `npm run build` writes the whole website into the out/ folder,
  // ready to upload to any web hosting (no Node server needed).
  output: "export",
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
