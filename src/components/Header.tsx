"use client";
import { Languages, Menu, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { byKind, href, SITE, type Locale } from "@/content";
import { campaign } from "@/lib/waitlist";
import { BonatechLogo } from "./BonatechLogo";

export function Header({ locale, slug = "" }: { locale: Locale; slug?: string }) {
  const { ui } = SITE[locale];
  const other: Locale = locale === "ar" ? "en" : "ar";
  const menu = useRef<HTMLDialogElement>(null);
  // Every page has the header, so the campaign is noted on whichever page the visitor lands first.
  useEffect(() => { campaign(); }, []);
  const links = [...byKind(locale, "product").map((p) => ({ slug: p.slug, label: p.label })), { slug: "guides", label: ui.guides }];
  const current = (s: string) => (slug === s ? ("page" as const) : undefined);
  const close = () => menu.current?.close();
  const language = (
    <a href={href(other, slug)} hrefLang={other} lang={other} className="inline-flex min-h-11 items-center gap-2 rounded-control px-3 hover:bg-navy-soft"><Languages size={18} aria-hidden />{ui.other}</a>
  );
  return (
    <header className="on-navy sticky top-0 z-40 bg-navy/98 text-ivory backdrop-blur-sm">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:start-3 focus:top-2 focus:z-50 focus:rounded-control focus:bg-gold focus:px-4 focus:py-3 focus:text-navy">{ui.skip}</a>
      <div className="wrap wrap-wide flex h-16 items-center gap-2 xl:h-[4.5rem]">
        <a href={href(locale)} aria-label={ui.home} className="me-auto shrink-0 py-2"><BonatechLogo variant={locale === "ar" ? "full-ar" : "full"} tone="dark" height={34} /></a>
        <nav aria-label={ui.main} className="hidden items-center gap-1 text-[0.9375rem] xl:flex">
          {links.map((l) => <a key={l.slug} href={href(locale, l.slug)} aria-current={current(l.slug)} className="rounded-control px-3 py-2.5 text-ivory/85 hover:bg-navy-soft hover:text-ivory aria-[current]:text-gold">{l.label}</a>)}
        </nav>
        <div className="hidden text-[0.9375rem] sm:block">{language}</div>
        <a href={`${href(locale)}#waitlist`} className="btn btn-gold !hidden !min-h-11 !py-2 sm:!inline-flex">{ui.join}</a>
        <button type="button" aria-label={ui.menu} onClick={() => menu.current?.showModal()} className="-me-2 grid size-12 place-items-center rounded-control xl:hidden"><Menu size={24} aria-hidden /></button>
      </div>
      <dialog ref={menu} aria-label={ui.menu} className="on-navy m-0 h-dvh max-h-none w-full max-w-none bg-navy text-ivory">
        <div className="wrap flex h-16 items-center justify-between"><BonatechLogo variant={locale === "ar" ? "full-ar" : "full"} tone="dark" height={34} /><button type="button" aria-label={ui.close} onClick={close} className="-me-2 grid size-12 place-items-center rounded-control"><X size={24} aria-hidden /></button></div>
        <nav aria-label={ui.main} className="wrap pt-4">
          <ul>{links.map((l) => <li key={l.slug} className="border-b border-ivory/15"><a href={href(locale, l.slug)} aria-current={current(l.slug)} className="flex min-h-16 items-center font-display text-xl aria-[current]:text-gold">{l.label}</a></li>)}</ul>
          <a href={`${href(locale)}#waitlist`} onClick={close} className="btn btn-gold mt-8 w-full">{ui.join}</a>
          <div className="mt-4 flex justify-center">{language}</div>
        </nav>
      </dialog>
    </header>
  );
}
