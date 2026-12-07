import type { MetadataRoute } from "next";
import { BRAND } from "@/lib/brand";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: BRAND.name,
    short_name: BRAND.name,
    description: "Build to code. Price to market. Pay on proof.",
    start_url: "/",
    display: "standalone",
    background_color: BRAND.colors.ivory,
    theme_color: BRAND.colors.navy,
    icons: [
      { src: "/img/favicon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/img/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/img/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
