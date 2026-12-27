"use client";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { href, SITE, type Locale } from "@/content";
import { campaign } from "@/lib/waitlist";
import { BonatechLogo } from "./BonatechLogo";
import { LanguageSwitch, ThemeSwitch } from "./Controls";

type Section = keyof (typeof SITE)["en"]["nav"];

/**
 * A dark glass bar that floats over the page in both themes.
 * Wide screens: logo, page links in the middle, theme, language and button at the end.
 * Phones: logo, theme, language and a menu. The Join button is in the bar at the bottom (see Dock).
 * The gold line under the bar shows how far the visitor has come.
 */
export function Header({ locale, slug = "" }: { locale: Locale; slug?: string }) {
  const { ui, nav } = SITE[locale];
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
    <header className="night sticky top-0 z-40 !bg-transparent lg:top-3">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:start-3 focus:top-2 focus:z-50 focus:rounded-control focus:bg-accent focus:px-4 focus:py-3 focus:text-navy">{ui.skip}</a>
      <div className="relative lg:mx-auto lg:w-[min(100%-4rem,88rem)]">
        <div className={`relative flex h-16 items-center gap-0.5 overflow-hidden ps-4 pe-2 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:rounded-full lg:border lg:border-white/12 lg:ps-6 lg:pe-2.5 ${open ? "bg-ground" : "bg-[#0a111d]/94 lg:bg-[#0a111d]/72 lg:backdrop-blur-xl lg:[[data-theme=light]_&]:bg-[#0a111d]/94"}`}>
          <a href={href(locale)} aria-label={ui.home} className="me-auto shrink-0 py-2 lg:me-0 lg:justify-self-start"><BonatechLogo variant={locale === "ar" ? "full-ar" : "full"} tone="dark" height={34} /></a>
          <nav aria-label={ui.menu} className="hidden lg:block">
            <ul className="flex">{links.map((id) => <li key={id}><a href={`${href(locale)}#${id}`} aria-current={here === id ? "true" : undefined} className={`inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-3 text-[0.9375rem] transition-colors xl:px-4 xl:text-base ${here === id ? "bg-white/12 text-ink" : "text-soft hover:text-ink"}`}>{nav[id]}</a></li>)}</ul>
          </nav>
          <div className="flex items-center lg:justify-self-end">
            <ThemeSwitch locale={locale} />
            <LanguageSwitch locale={locale} slug={slug} />
            <a href={`${href(locale)}#waitlist`} className="btn btn-gold ms-2 !hidden !min-h-11 !px-5 !py-2 md:!inline-flex">{ui.join}</a>
            <button ref={toggle} type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label={open ? ui.close : ui.menu} className="grid size-11 place-items-center rounded-full hover:bg-white/10 lg:hidden">{open ? <X size={26} aria-hidden /> : <Menu size={26} aria-hidden />}</button>
          </div>
          {!slug && <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden lg:inset-x-8"><span ref={line} style={{ transform: "scaleX(0)" }} className="block h-full origin-left bg-accent rtl:origin-right" /></span>}
        </div>
      </div>
      <div id="menu" hidden={!open} className="menu absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto bg-ground lg:hidden">
        <nav aria-label={ui.menu} className="wrap flex min-h-full flex-col pb-28 pt-4 md:pb-8">
          <ul>{links.map((id) => <li key={id} className="border-b border-edge"><a href={`${href(locale)}#${id}`} onClick={() => setOpen(false)} aria-current={here === id ? "true" : undefined} className={`flex min-h-[4.25rem] items-center font-display text-3xl font-medium ${here === id ? "text-accent-ink" : ""}`}>{nav[id]}</a></li>)}</ul>
          <div className="mt-auto grid gap-3 pt-10 sm:grid-cols-2"><ThemeSwitch locale={locale} words /><LanguageSwitch locale={locale} slug={slug} words /></div>
        </nav>
      </div>
    </header>
  );
}
