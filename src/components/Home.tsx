import type { Locale } from "@/content";
import { Dock } from "./Dock";
import { FirstLook } from "./FirstLook";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Line } from "./Line";
import { Opening } from "./Opening";
import { Questions } from "./Questions";
import { Record } from "./Record";
import { Story } from "./Story";
import { Waitlist } from "./Waitlist";
import { Who } from "./Who";

export function Home({ locale }: { locale: Locale }) {
  return (
    <>
      <Header locale={locale} />
      <main id="content">
        <Opening locale={locale} />
        <Story locale={locale} />
        <Line locale={locale} />
        <Record locale={locale} />
        <FirstLook locale={locale} />
        <Who locale={locale} />
        <Waitlist locale={locale} />
        <Questions locale={locale} />
      </main>
      <Footer locale={locale} cta />
      <Dock locale={locale} />
    </>
  );
}
