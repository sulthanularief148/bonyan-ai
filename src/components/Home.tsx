import { byKind, href, SITE, type Locale } from "@/content";
import { Compare } from "./Compare";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Questions } from "./Questions";
import { Story } from "./Story";
import { Waitlist } from "./Waitlist";

export function Home({ locale }: { locale: Locale }) {
  const { ui, screens, audience, status, guides, faq } = SITE[locale];
  const [check, price, phone] = screens.items;
  const shot = (item: NonNullable<typeof check>, className = "") => (
    <figure className={className}>
      <img src={item.src} alt={item.alt} loading="lazy" width={item.phone ? 585 : 1600} height={item.phone ? 1266 : 1000} className={`block h-auto w-full border border-line-strong ${item.phone ? "mx-auto max-w-[17rem] rounded-[1.75rem] border-[6px] !border-navy" : ""}`} />
      <figcaption className="mt-4 max-w-prose"><h3 className="text-xl">{item.title}</h3><p className="mt-1 text-slate">{item.text}</p></figcaption>
    </figure>
  );
  return (
    <>
      <Header locale={locale} />
      <main id="content">
        <Story locale={locale} />

        <section className="wrap py-20 lg:py-32">
          <h2 className="max-w-3xl text-4xl lg:text-5xl">{screens.title}</h2>
          <p className="mt-5 max-w-xl text-lg text-slate">{screens.text}</p>
          <div className="mt-10 lg:mt-14"><Compare locale={locale} /></div>
          <div className="mt-16 grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-16">
            <div className="space-y-14">{shot(check!)}{shot(price!)}</div>
            {shot(phone!, "lg:sticky lg:top-28")}
          </div>
        </section>

        <section className="border-y border-line bg-paper py-20 lg:py-28">
          <div className="wrap">
            <h2 className="text-4xl lg:text-5xl">{audience.title}</h2>
            <ul className="mt-10 lg:mt-14">
              {audience.items.map((x) => (
                <li key={x.title} className="border-t border-line-strong last:border-b">
                  <a href={href(locale, x.slug)} className="group grid gap-x-10 gap-y-1 py-6 md:grid-cols-[1fr_1.6fr_auto] md:items-baseline lg:py-8"><h3 className="text-2xl">{x.title}</h3><p className="max-w-xl text-slate">{x.text}</p><span className="link mt-2 justify-self-start font-semibold md:mt-0">{ui.learnMore}</span></a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="wrap py-20 lg:py-32">
          <h2 className="max-w-3xl text-4xl lg:text-5xl">{status.title}</h2>
          <p className="mt-5 text-lg text-slate">{status.text}</p>
          <div className="mt-10 grid gap-10 md:grid-cols-3 lg:mt-14 lg:gap-14">
            {status.columns.map((c, i) => (
              <div key={c.title} className={`border-t-4 pt-5 ${["border-pass", "border-gold", "border-line-strong"][i]}`}><h3 className="text-xl">{c.title}</h3><ul className="mt-4 space-y-3 text-slate">{c.items.map((x) => <li key={x}>{x}</li>)}</ul></div>
            ))}
          </div>
        </section>

        <section className="on-navy bg-navy py-20 text-ivory lg:py-28">
          <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
            <div><h2 className="text-4xl lg:text-[2.75rem]">{guides.title}</h2><p className="mt-5 text-lg text-mist">{guides.text}</p></div>
            <ul>{byKind(locale, "guide").map((g) => <li key={g.slug} className="border-t border-ivory/20 last:border-b"><a href={href(locale, g.slug)} className="block py-5 hover:text-gold-bright"><h3 className="text-xl">{g.title}</h3><p className="mt-1.5 text-mist">{g.description}</p></a></li>)}</ul>
          </div>
        </section>

        <Waitlist locale={locale} />
        <section id="faq" className="wrap grid gap-10 py-20 lg:grid-cols-[1fr_1.6fr] lg:gap-20 lg:py-28"><h2 className="text-4xl lg:text-5xl">{faq.title}</h2><Questions items={faq.items} /></section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
