import { href, PAGES, SITE, type Locale } from "@/content";
import { BonatechLogo } from "./BonatechLogo";

export function Footer({ locale }: { locale: Locale }) {
  const { footer } = SITE[locale];
  return (
    <footer className="on-navy bg-navy text-mist">
      <div className="wrap wrap-wide flex flex-wrap items-end justify-between gap-x-12 gap-y-8 py-12 text-[0.9375rem] lg:py-16">
        <div><BonatechLogo variant={locale === "ar" ? "full-ar" : "full"} tone="dark" height={42} /><p className="mt-4 text-ivory">{footer.line}</p></div>
        <ul className="flex flex-wrap items-center gap-x-8 gap-y-1">{PAGES[locale].map((p) => <li key={p.slug}><a href={href(locale, p.slug)} className="inline-block py-2 hover:text-ivory hover:underline">{p.label}</a></li>)}<li className="py-2">© 2026 {footer.rights}</li></ul>
      </div>
    </footer>
  );
}
