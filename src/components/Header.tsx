"use client";
import { Languages, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { href, SITE, type Locale } from "@/content";
import { campaign } from "@/lib/waitlist";
import { BonatechLogo } from "./BonatechLogo";

type Section = keyof (typeof SITE)["en"]["nav"];

/**
 * Wide screens: logo, page links in the middle, language and button at the end.
 * Phones and tablets: logo, language, button and a menu that opens over the page.
 * The gold line under the bar shows how far the visitor has come.
 */
export function Header({ locale, slug = "" }: { locale: Locale; slug?: string }) {
  const { ui, nav } = SITE[locale];
  const other: Locale = locale === "ar" ? "en" : "ar";
  const links = Object.keys(nav) as Section[];
  const [open, setOpen] = useState(false);
  const [here, setHere] = useState<Section | null>(null);
  const line = useRef<HTMLSpanElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  // Every page has the header, so the campaign is noted on whichever page the visitor lands first.
  useEffect(() => { campaign(); }, []);

  useEffect(() => {
    if (slug) return;
    const read = () => {
      const all = document.documentElement.scrollHeight - window.innerHeight;
      line.current?.style.setProperty("transform", `scaleX(${all > 0 ? Math.min(1, window.scrollY / all) : 0})`);
      const middle = window.innerHeight * 0.4;
      setHere((Object.keys(SITE.en.nav) as Section[]).find((id) => { const r = document.getElementById(id)?.getBoundingClientRect(); return r && r.top <= middle && r.bottom > middle; }) ?? null);
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => { window.removeEventListener("scroll", read); window.removeEventListener("resize", read); };
  }, [slug]);

  // While the menu is open the page behind it stays still and cannot be reached with the keyboard.
  useEffect(() => {
    if (!open) return;
    const rest = document.querySelectorAll<HTMLElement>("main, footer");
    const wide = window.matchMedia("(min-width: 1024px)");
    const close = () => setOpen(false);
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { close(); toggle.current?.focus(); } };
    rest.forEach((x) => { x.inert = true; });
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", key);
    wide.addEventListener("change", close);
    return () => { rest.forEach((x) => { x.inert = false; }); document.documentElement.style.overflow = ""; window.removeEventListener("keydown", key); wide.removeEventListener("change", close); };
  }, [open]);

  return (
    <header className={`on-navy sticky top-0 z-40 text-ivory ${open ? "bg-navy" : "bg-navy/98 backdrop-blur-sm"}`}>
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:start-3 focus:top-2 focus:z-50 focus:rounded-control focus:bg-gold focus:px-4 focus:py-3 focus:text-navy">{ui.skip}</a>
      <div className="wrap wrap-wide flex h-16 items-center gap-1.5 sm:gap-2 lg:grid lg:grid-cols-[1fr_auto_1fr] xl:h-[4.5rem]">
        <a href={href(locale)} aria-label={ui.home} className="me-auto shrink-0 py-2 lg:me-0 lg:justify-self-start">
          <BonatechLogo variant={locale === "ar" ? "full-ar" : "full"} tone="dark" height={34} />
        </a>
        <nav aria-label={ui.menu} className="hidden lg:block">
          <ul className="flex xl:gap-4">
            {links.map((id) => (
              <li key={id}>
                <a href={`${href(locale)}#${id}`} aria-current={here === id ? "true" : undefined} className={`relative inline-flex min-h-11 items-center whitespace-nowrap px-2.5 transition-colors after:absolute after:inset-x-2.5 after:bottom-1 after:h-0.5 after:origin-center after:bg-gold after:transition-transform hover:text-ivory hover:after:scale-x-100 ${here === id ? "text-ivory after:scale-x-100" : "text-mist after:scale-x-0"}`}>{nav[id]}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1.5 sm:gap-2 lg:justify-self-end">
          <a href={href(other, slug)} hrefLang={other} lang={other} className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 whitespace-nowrap rounded-control px-2 hover:bg-navy-soft sm:px-3">
            <Languages size={18} aria-hidden className="hidden shrink-0 sm:block" /><span aria-hidden className={`font-semibold sm:hidden ${other === "ar" ? "text-xl leading-none" : ""}`}>{other === "ar" ? "ع" : "EN"}</span><span className="max-sm:sr-only">{ui.other}</span>
          </a>
          <a href={`${href(locale)}#waitlist`} onClick={() => setOpen(false)} className="btn btn-gold !min-h-11 whitespace-nowrap !px-4 !py-2 max-[359px]:!hidden sm:!px-5"><span className="sm:hidden">{ui.joinShort}</span><span className="hidden sm:inline">{ui.join}</span></a>
          <button ref={toggle} type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label={open ? ui.close : ui.menu} className="grid size-11 place-items-center rounded-control hover:bg-navy-soft lg:hidden">{open ? <X size={26} aria-hidden /> : <Menu size={26} aria-hidden />}</button>
        </div>
      </div>
      {!slug && <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden"><span ref={line} style={{ transform: "scaleX(0)" }} className="block h-full origin-left bg-gold rtl:origin-right" /></span>}

      <div id="menu" hidden={!open} className="menu absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto bg-navy lg:hidden">
        <nav aria-label={ui.menu} className="wrap flex min-h-full flex-col pb-8 pt-4">
          <ul>
            {links.map((id) => <li key={id} className="border-b border-navy-soft"><a href={`${href(locale)}#${id}`} onClick={() => setOpen(false)} aria-current={here === id ? "true" : undefined} className={`flex min-h-[4.25rem] items-center font-display text-2xl font-medium ${here === id ? "text-gold-bright" : ""}`}>{nav[id]}</a></li>)}
          </ul>
          <div className="mt-auto grid gap-3 pt-10 sm:grid-cols-2">
            <a href={`${href(locale)}#waitlist`} onClick={() => setOpen(false)} className="btn btn-gold !min-h-14 text-lg">{ui.join}</a>
            <a href={href(other, slug)} hrefLang={other} lang={other} className="btn btn-line !min-h-14 text-lg"><Languages size={20} aria-hidden />{ui.other}</a>
          </div>
        </nav>
      </div>
    </header>
  );
}
