import { ar } from "./ar";
import { en } from "./en";
import { pagesAr } from "./pages.ar";
import { pagesEn } from "./pages.en";
import type { Locale, Page, Site } from "./types";

export const SITE: Record<Locale, Site> = { en, ar };
export const PAGES: Record<Locale, Page[]> = { en: pagesEn, ar: pagesAr };
/** The day privacy and terms last changed. */
export const UPDATED_ON = "2026-12-24";

export const href = (locale: Locale, slug = "") => `${locale === "ar" ? "/ar" : ""}/${slug}`.replace(/\/$/, "") || "/";
export const findPage = (locale: Locale, slug: string) => PAGES[locale].find((p) => p.slug === slug);
export const formatDate = (locale: Locale, iso: string) => new Intl.DateTimeFormat(locale === "ar" ? "ar-u-nu-latn-ca-gregory" : "en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));
export type { Locale, Page, Site } from "./types";
