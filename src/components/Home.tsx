import { SITE, type Locale } from "@/content";
import { FirstLook } from "./FirstLook";
import { Footer } from "./Footer";
import { Header } from "./Header";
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
        <FirstLook locale={locale} />
        <Rising locale={locale} />
        <Waitlist locale={locale} />
        <section id="faq" className="wrap grid gap-10 py-20 lg:grid-cols-[1fr_1.6fr] lg:gap-20 lg:py-32"><h2 className="text-4xl lg:text-5xl">{faq.title}</h2><Questions items={faq.items} /></section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
