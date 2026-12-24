"use client";
import { Languages } from "lucide-react";
import { useEffect } from "react";
import { href, SITE, type Locale } from "@/content";
import { campaign } from "@/lib/waitlist";
import { BonatechLogo } from "./BonatechLogo";

export function Header({ locale, slug = "" }: { locale: Locale; slug?: string }) {
  const { ui } = SITE[locale];
  const other: Locale = locale === "ar" ? "en" : "ar";
  // Every page has the header, so the campaign is noted on whichever page the visitor lands first.
  useEffect(() => { campaign(); }, []);
  return (
    <header className="on-navy sticky top-0 z-40 bg-navy/98 text-ivory backdrop-blur-sm">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:start-3 focus:top-2 focus:z-50 focus:rounded-control focus:bg-gold focus:px-4 focus:py-3 focus:text-navy">{ui.skip}</a>
      <div className="wrap wrap-wide flex h-16 items-center gap-2 xl:h-[4.5rem]">
        <a href={href(locale)} aria-label={ui.home} className="me-auto shrink-0 py-2"><BonatechLogo variant={locale === "ar" ? "full-ar" : "full"} tone="dark" height={34} /></a>
        <a href={href(other, slug)} hrefLang={other} lang={other} className="inline-flex min-h-11 items-center gap-2 rounded-control px-3 text-[0.9375rem] hover:bg-navy-soft"><Languages size={18} aria-hidden />{ui.other}</a>
        <a href={`${href(locale)}#waitlist`} className="btn btn-gold !hidden !min-h-11 !py-2 sm:!inline-flex">{ui.join}</a>
      </div>
    </header>
  );
}
