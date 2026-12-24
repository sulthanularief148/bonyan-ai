"use client";
import { Languages } from "lucide-react";
import { useEffect } from "react";
import { href, SITE, type Locale } from "@/content";
import { campaign } from "@/lib/waitlist";
import { BonatechLogo } from "./BonatechLogo";

export function Header({ locale, slug = "" }: { locale: Locale; slug?: string }) {
  const { ui, nav } = SITE[locale];
  const other: Locale = locale === "ar" ? "en" : "ar";
  // Every page has the header, so the campaign is noted on whichever page the visitor lands first.
  useEffect(() => { campaign(); }, []);
  return (
    <header className="on-navy sticky top-0 z-40 bg-navy/98 text-ivory backdrop-blur-sm">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:start-3 focus:top-2 focus:z-50 focus:rounded-control focus:bg-gold focus:px-4 focus:py-3 focus:text-navy">{ui.skip}</a>
      <div className="wrap wrap-wide flex h-16 items-center gap-1 sm:gap-2 xl:h-[4.5rem]">
        <a href={href(locale)} aria-label={ui.home} className="me-auto shrink-0 py-2"><BonatechLogo variant={locale === "ar" ? "full-ar" : "full"} tone="dark" height={34} /></a>
        <nav aria-label={ui.menu} className="hidden lg:block"><ul className="flex">{(Object.keys(nav) as (keyof typeof nav)[]).map((id) => <li key={id}><a href={`${href(locale)}#${id}`} className="inline-flex min-h-11 items-center rounded-control px-3 text-[0.9375rem] hover:bg-navy-soft">{nav[id]}</a></li>)}</ul></nav>
        <a href={href(other, slug)} hrefLang={other} lang={other} className="inline-flex min-h-11 items-center gap-2 rounded-control px-1.5 text-[0.9375rem] hover:bg-navy-soft sm:px-3"><Languages size={18} aria-hidden />{ui.other}</a>
        <a href={`${href(locale)}#waitlist`} className="btn btn-gold !min-h-11 !px-3.5 !py-2 sm:!px-5"><span className="sm:hidden">{ui.joinShort}</span><span className="hidden sm:inline">{ui.join}</span></a>
      </div>
    </header>
  );
}
