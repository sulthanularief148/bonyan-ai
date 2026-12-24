import { byKind, href, SITE, type Locale, type Page } from "@/content";
import { BonatechLogo } from "./BonatechLogo";

export function Footer({ locale }: { locale: Locale }) {
  const { ui, footer } = SITE[locale];
  const group = (title: string, pages: Page[]) => (
    <nav aria-label={title}>
      <h2 className="font-sans text-base font-semibold tracking-normal text-ivory">{title}</h2>
      <ul className="mt-3">{pages.map((p) => <li key={p.slug}><a href={href(locale, p.slug)} className="inline-block py-1.5 text-mist hover:text-ivory hover:underline">{p.label}</a></li>)}</ul>
    </nav>
  );
  return (
    <footer className="on-navy bg-navy text-mist">
      <div className="wrap grid gap-10 py-14 text-[0.9375rem] sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_0.8fr] lg:py-20">
        <div><BonatechLogo variant={locale === "ar" ? "full-ar" : "full"} tone="dark" height={42} /><p className="mt-5 max-w-xs text-ivory">{footer.line}</p><p className="mt-2">{footer.status}</p></div>
        {group(ui.products, byKind(locale, "product"))}
        {group(ui.guides, byKind(locale, "guide"))}
        {group(footer.legal, byKind(locale, "legal"))}
      </div>
      <div className="wrap border-t border-ivory/15 py-6 text-sm">© 2026 {footer.rights}</div>
    </footer>
  );
}
