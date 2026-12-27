"use client";
import { Languages, Moon, Sun } from "lucide-react";
import { href, SITE, type Locale } from "@/content";
import { setTheme, useTheme } from "@/lib/theme";

const round = "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 whitespace-nowrap rounded-full px-2.5 font-semibold hover:bg-white/10";

export function ThemeSwitch({ locale, words = false }: { locale: Locale; words?: boolean }) {
  const { ui } = SITE[locale];
  const dark = useTheme() === "dark";
  const label = dark ? ui.toLight : ui.toDark;
  const Icon = dark ? Sun : Moon;
  return <button type="button" onClick={() => setTheme(dark ? "light" : "dark")} aria-label={label} className={words ? "btn btn-line !min-h-12" : round}><Icon size={20} aria-hidden />{words && label}</button>;
}

export function LanguageSwitch({ locale, slug = "", words = false }: { locale: Locale; slug?: string; words?: boolean }) {
  const { ui } = SITE[locale];
  const other: Locale = locale === "ar" ? "en" : "ar";
  return (
    <a href={href(other, slug)} hrefLang={other} lang={other} className={words ? "btn btn-line !min-h-12" : round}>
      <Languages size={19} aria-hidden className={words ? "" : "hidden sm:block"} />
      {words ? ui.other : <><span aria-hidden className={`sm:hidden ${other === "ar" ? "text-xl leading-none" : ""}`}>{other === "ar" ? "ع" : "EN"}</span><span className="max-sm:sr-only">{ui.other}</span></>}
    </a>
  );
}
