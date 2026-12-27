import { ArrowUp } from "lucide-react";
import type { ReactNode } from "react";
import { href, PAGES, SITE, type Locale } from "@/content";
import { BRAND } from "@/lib/brand";
import { BonatechLogo } from "./BonatechLogo";
import { LanguageSwitch, ThemeSwitch } from "./Controls";
import { Still } from "./Film";

/** `cta` adds the last invitation over the picture, on the home page only. */
export function Footer({ locale, slug = "", cta = false }: { locale: Locale; slug?: string; cta?: boolean }) {
  const { footer, nav, ui } = SITE[locale];
  const group = (title: string, body: ReactNode) => <div><h3 className="font-sans text-base font-semibold tracking-normal text-accent-ink">{title}</h3>{body}</div>;
  const link = "inline-block py-2 text-soft hover:text-ink hover:underline hover:underline-offset-4";
  return (
    <footer className="night relative overflow-hidden">
      {cta && (
        <div className="relative">
          <div aria-hidden className={`absolute inset-0 ${locale === "ar" ? "lg:-scale-x-100" : ""}`}><Still /><div className="absolute inset-0 bg-gradient-to-t from-[#0a111d] via-[#0a111d]/60 to-[#0a111d]/30" /></div>
          <div className="wrap relative flex min-h-[34rem] flex-col justify-end pb-14 pt-32 lg:min-h-[46rem] lg:pb-24">
            <h2 className="huge max-w-[12ch] rtl:max-w-[16ch]">{footer.title}</h2>
            <div className="mt-6 flex flex-col items-start gap-7 lg:mt-10 lg:flex-row lg:items-center lg:gap-12"><p className="max-w-md text-lg text-soft">{footer.text}</p><a href="#waitlist" className="btn btn-gold !min-h-14 !px-8 text-lg">{ui.join}</a></div>
          </div>
        </div>
      )}
      <div className="wrap relative">
        <div className="grid gap-x-10 gap-y-10 border-t border-edge py-12 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1.1fr] lg:py-20">
          <div className="sm:col-span-2 lg:col-span-1"><BonatechLogo variant={locale === "ar" ? "full-ar" : "full"} tone="dark" height={44} /><p className="mt-5 max-w-sm">{footer.line}</p><p className="mt-3 max-w-sm text-soft">{footer.status}</p>{BRAND.email && <a href={`mailto:${BRAND.email}`} className="link mt-3 inline-block py-1">{BRAND.email}</a>}</div>
          {group(footer.page, <ul className="mt-2">{(Object.keys(nav) as (keyof typeof nav)[]).map((id) => <li key={id}><a href={`${href(locale)}#${id}`} className={link}>{nav[id]}</a></li>)}</ul>)}
          {group(footer.legal, <ul className="mt-2">{PAGES[locale].map((p) => <li key={p.slug}><a href={href(locale, p.slug)} className={link}>{p.label}</a></li>)}</ul>)}
          {group(footer.settings, <div className="mt-4 flex flex-wrap gap-3"><LanguageSwitch locale={locale} slug={slug} words /><ThemeSwitch locale={locale} words /></div>)}
        </div>
        <div className="flex items-center justify-between gap-6 border-t border-edge pb-28 pt-5 text-soft md:pb-7 md:pe-32"><p>© 2026 {footer.rights}</p><a href="#content" className="inline-flex min-h-11 items-center gap-2 hover:text-ink"><ArrowUp size={18} aria-hidden />{footer.top}</a></div>
      </div>
    </footer>
  );
}
