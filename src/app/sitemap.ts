import type { MetadataRoute } from "next";
import { CHECKED_ON, href } from "@/content";
import { BRAND } from "@/lib/brand";
import { slugs } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (locale: "en" | "ar", slug: string) => `${BRAND.url}${href(locale, slug)}`.replace(/\/$/, "");
  return (["en", "ar"] as const).flatMap((locale) =>
    slugs(locale).map((slug) => ({ url: url(locale, slug), lastModified: CHECKED_ON, alternates: { languages: { en: url("en", slug), ar: url("ar", slug), "x-default": url("en", slug) } } })),
  );
}
