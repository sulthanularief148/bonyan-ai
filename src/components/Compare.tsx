"use client";
import { useState } from "react";
import { SITE, type Locale } from "@/content";

/** The same screen in two languages under one handle. */
export function Compare({ locale }: { locale: Locale }) {
  const { screens } = SITE[locale];
  const [at, setAt] = useState(52);
  return (
    <figure>
      <div dir="ltr" className="relative overflow-hidden border border-line-strong bg-paper">
        <img src="/screens/home-en.webp" width={1600} height={1000} loading="lazy" alt={screens.compareAlt[0]} className="block h-auto w-full" />
        <img src="/screens/home-ar.webp" width={1600} height={1000} loading="lazy" alt={screens.compareAlt[1]} className="absolute inset-0 size-full" style={{ clipPath: `inset(0 0 0 ${at}%)` }} />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-gold" style={{ left: `${at}%` }}>
          <span className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gold text-navy shadow-lg"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m8 7-5 5 5 5M16 7l5 5-5 5" /></svg></span>
        </div>
        <input type="range" min={0} max={100} value={at} onChange={(e) => setAt(Number(e.target.value))} aria-label={screens.handle} className="compare-range absolute inset-0 size-full" />
      </div>
      <figcaption className="mt-3 text-sm text-slate">{screens.compare}</figcaption>
    </figure>
  );
}
