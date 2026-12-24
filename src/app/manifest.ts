import type { MetadataRoute } from "next";
import { BRAND } from "@/lib/brand";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return { name: BRAND.name, short_name: "Bonatech", start_url: "/", display: "browser", background_color: "#0f1b2d", theme_color: "#0f1b2d", icons: [{ src: "/img/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/img/icon-512.png", sizes: "512x512", type: "image/png" }] };
}
