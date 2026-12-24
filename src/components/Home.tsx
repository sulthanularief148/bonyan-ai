import { SITE, type Locale } from "@/content";
import { Problems, Sample, Who } from "./Details";
import { FirstLook } from "./FirstLook";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Line } from "./Line";
import { Questions } from "./Questions";
import { Rising } from "./Rising";
import { Story } from "./Story";
import { Waitlist } from "./Waitlist";

export function Home({ locale }: { locale: Locale }) {
  const { faq } = SITE[locale];
  return (
    <>
      <Header locale={locale} />
      <main id="content">
        <Story locale={locale} />
        <Problems locale={locale} />
        <Line locale={locale} />
        <Sample locale={locale} />
        <FirstLook locale={locale} />
        <Who locale={locale} />
        <Rising locale={locale} />
        <Waitlist locale={locale} />
        <section id="faq" className="wrap grid gap-6 py-14 lg:grid-cols-[1fr_1.6fr] lg:gap-20 lg:py-32"><div><h2 className="text-[2.125rem] lg:text-5xl">{faq.title}</h2><p className="mt-4 max-w-sm text-slate">{faq.more}</p></div><Questions items={faq.items} /></section>
      </main>
      <Footer locale={locale} cta />
    </>
  );
}
