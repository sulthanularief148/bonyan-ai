"use client";
import { useState } from "react";
import { SITE, type Locale } from "@/content";

/** The five groups the platform is for. Wide screens: one row of pictures, the chosen one opens. Phones: a row to swipe. */
export function Who({ locale }: { locale: Locale }) {
  const { who } = SITE[locale];
  const [now, setNow] = useState(0);
  return (
    <section id="who" className="bg-ground py-20 lg:py-40">
      <div className="wrap"><h2 className="big max-w-[18ch] rtl:max-w-none">{who.title}</h2></div>
      <ul tabIndex={0} aria-label={who.title} className="mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:px-10 lg:mx-auto lg:mt-14 lg:h-[36rem] lg:max-w-[96rem] lg:overflow-visible lg:px-16 lg:pb-0">
        {who.items.map((x, i) => (
          <li key={x.id} className={`night relative h-[27rem] w-[78vw] max-w-[22rem] shrink-0 snap-center overflow-hidden rounded-card lg:h-full lg:w-auto lg:max-w-none lg:shrink lg:basis-0 lg:transition-[flex-grow] lg:duration-500 lg:ease-out ${now === i ? "lg:grow-[3.6]" : "lg:grow"}`} onPointerEnter={(e) => { if (e.pointerType === "mouse") setNow(i); }}>
            <img src={`/film/who-${x.id}.webp`} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#080d17] from-10% via-[#080d17]/50 via-45% to-transparent" />
            <button type="button" onClick={() => setNow(i)} aria-expanded={now === i} className="absolute inset-0 hidden focus-visible:outline-offset-[-6px] lg:block"><span className="sr-only">{x.title}</span></button>
            <div className={`pointer-events-none absolute inset-x-0 bottom-0 p-6 lg:w-[28rem] lg:p-8 lg:transition-opacity lg:duration-300 ${now === i ? "" : "lg:opacity-0"}`}><h3 className="text-2xl lg:text-4xl">{x.title}</h3><p className="mt-2 text-soft lg:text-lg">{x.text}</p></div>
            <p aria-hidden className={`pointer-events-none absolute bottom-7 left-1/2 hidden -translate-x-1/2 whitespace-nowrap font-display text-xl font-medium [writing-mode:vertical-rl] lg:transition-opacity ${now === i ? "lg:hidden" : "lg:block"}`}>{x.title}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
