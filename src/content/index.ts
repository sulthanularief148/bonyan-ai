import { ar } from "./ar";
import { en } from "./en";
import { pagesAr } from "./pages.ar";
import { pagesEn } from "./pages.en";
import type { Locale, Page, Site } from "./types";

export const SITE: Record<Locale, Site> = { en, ar };
export const PAGES: Record<Locale, Page[]> = { en: pagesEn, ar: pagesAr };
/** The day the guides were last checked against their sources. Change it only after a real check. */
export const CHECKED_ON = "2026-12-24";

export const href = (locale: Locale, slug = "") => `${locale === "ar" ? "/ar" : ""}/${slug}`.replace(/\/$/, "") || "/";
export const findPage = (locale: Locale, slug: string) => PAGES[locale].find((p) => p.slug === slug);
export const byKind = (locale: Locale, kind: Page["kind"]) => PAGES[locale].filter((p) => p.kind === kind);
export const formatDate = (locale: Locale, iso: string) => new Intl.DateTimeFormat(locale === "ar" ? "ar-u-nu-latn-ca-gregory" : "en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso));
export type { Locale, Page, Site } from "./types";
