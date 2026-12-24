import { href, PAGES, SITE, type Locale } from "@/content";
import { BonatechLogo } from "./BonatechLogo";

/** `cta` adds the last invitation above the links, on the home page only. */
export function Footer({ locale, cta = false }: { locale: Locale; cta?: boolean }) {
  const { footer, nav, ui } = SITE[locale];
  return (
    <footer className="on-navy bg-navy text-mist">
      <div className="wrap wrap-wide">
        {cta && (
          <div className="grid gap-5 border-b border-navy-soft py-14 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:gap-16 lg:py-32">
            <h2 className="text-[2.375rem] leading-[1.06] text-ivory sm:text-7xl lg:text-[clamp(4.5rem,7.4vw,7.5rem)] rtl:!leading-[1.3]">{footer.title}</h2>
            <div><p className="max-w-md text-lg lg:text-xl">{footer.text}</p><a href="#waitlist" className="btn btn-gold mt-7">{ui.join}</a></div>
          </div>
        )}
        <div className="grid gap-x-16 gap-y-8 py-12 text-[0.9375rem] lg:grid-cols-[1.4fr_1fr] lg:py-16">
          <div><BonatechLogo variant={locale === "ar" ? "full-ar" : "full"} tone="dark" height={42} /><p className="mt-4 max-w-md text-ivory">{footer.line}</p><p className="mt-2">{footer.status}</p></div>
          <ul className="grid grid-cols-2 gap-x-8 self-start">
            {(Object.keys(nav) as (keyof typeof nav)[]).map((id) => <li key={id}><a href={`${href(locale)}#${id}`} className="inline-block py-2 hover:text-ivory hover:underline">{nav[id]}</a></li>)}
            {PAGES[locale].map((p) => <li key={p.slug}><a href={href(locale, p.slug)} className="inline-block py-2 hover:text-ivory hover:underline">{p.label}</a></li>)}
          </ul>
          <p>© 2026 {footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}
