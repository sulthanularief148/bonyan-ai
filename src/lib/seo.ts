import type { Metadata } from "next";
import { findPage, href, PAGES, SITE, type Locale } from "@/content";
import { BRAND } from "./brand";

const at = (path: string) => `${BRAND.url}${path === "/" ? "" : path}`;

/** Every address of the site in one language. "" is the home page. */
export const slugs = (locale: Locale) => ["", ...PAGES[locale].map((p) => p.slug)];

export function describe(locale: Locale, slug = "") {
  const site = SITE[locale];
  const page = findPage(locale, slug);
  if (page) return { title: page.metaTitle, description: page.description };
  return site.meta;
}

export function metadata(locale: Locale, slug = ""): Metadata {
  const { title, description } = describe(locale, slug);
  const image = { url: `/img/og-${locale}.jpg`, width: 1200, height: 630 };
  return {
    metadataBase: new URL(BRAND.url), title, description,
    alternates: { canonical: href(locale, slug), languages: { en: href("en", slug), ar: href("ar", slug), "x-default": href("en", slug) } },
    openGraph: { type: "website", title, description, url: href(locale, slug), siteName: BRAND.name, locale: locale === "ar" ? "ar_SA" : "en_US", alternateLocale: locale === "ar" ? "en_US" : "ar_SA", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
    icons: { icon: [{ url: "/img/favicon.svg", type: "image/svg+xml" }], apple: "/img/apple-touch-icon.png" },
  };
}

/** Structured data that repeats only what a visitor can read on the page. */
export function structuredData(locale: Locale, slug = "") {
  const site = SITE[locale];
  const page = findPage(locale, slug);
  const url = at(href(locale, slug));
  const { title, description } = describe(locale, slug);
  const organization = { "@type": "Organization", "@id": `${BRAND.url}/#organization`, name: BRAND.name, alternateName: BRAND.nameAr, url: BRAND.url, logo: `${BRAND.url}/img/icon-512.png`, areaServed: "SA", ...(BRAND.email ? { email: BRAND.email } : {}) };
  const website = { "@type": "WebSite", "@id": `${BRAND.url}/#website`, url: BRAND.url, name: BRAND.name, publisher: { "@id": organization["@id"] }, inLanguage: ["en", "ar"] };
  const graph: object[] = [organization, website, { "@type": "WebPage", name: title, description, url, inLanguage: locale, isPartOf: { "@id": website["@id"] } }];
  const faq = site.faq.groups.flatMap((g) => g.items);
  if (!slug) graph.push({ "@type": "FAQPage", url, inLanguage: locale, mainEntity: faq.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })) });
  if (page) {
    const trail = [{ name: site.ui.home, slug: "" }, { name: page.label, slug }];
    graph.push({ "@type": "BreadcrumbList", itemListElement: trail.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, item: at(href(locale, x.slug)) })) });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
