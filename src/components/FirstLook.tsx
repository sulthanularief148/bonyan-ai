"use client";
import { useRef } from "react";
import { SITE, type Locale } from "@/content";
import { part, smooth, useMotion, useScrub } from "@/lib/scroll";

/**
 * One plan from the prototype. It lies flat like a drawing on a table, stands up, then turns from one language to the other.
 * The scroll moves the handle until the visitor takes it.
 */
export function FirstLook({ locale }: { locale: Locale }) {
  const { look } = SITE[locale];
  const section = useRef<HTMLElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const taken = useRef(false);
  const on = useMotion();
  const show = (at: number) => board.current?.style.setProperty("--at", `${at}%`);

  useScrub(section, on, (p) => {
    board.current?.style.setProperty("--up", smooth(part(p, 0, 0.45)).toFixed(4));
    if (taken.current || !range.current) return;
    const turned = smooth(part(p, 0.5, 0.95)) * 62;
    const at = locale === "ar" ? turned : 100 - turned;
    range.current.value = String(Math.round(at));
    show(at);
  });

  return (
    <section ref={section} id="look" className="on-navy bg-navy text-ivory pin:h-[190svh] lg:pin:h-[280svh]">
      <div className="flex flex-col justify-center overflow-hidden py-14 lg:py-20 pin:sticky pin:top-0 pin:h-[100svh] pin:pb-6 pin:pt-20">
        <div className="wrap text-center">
          <h2 className="text-[2.25rem] sm:text-6xl lg:text-7xl">{look.title}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-balance text-mist lg:text-lg">{look.text}</p>
        </div>
        <figure className="mx-auto mt-8 w-[min(100%-2.5rem,70rem)] pin:w-[min(100%-2.5rem,70rem,(100svh-19rem)*1.66)]">
          <div className="[perspective:1700px]">
            <div ref={board} dir="ltr" className="tilt relative overflow-hidden rounded-sheet border border-gold/50 bg-paper" style={{ "--at": "52%" } as React.CSSProperties}>
              <img src="/look/plan-en.webp" width={1500} height={904} loading="lazy" alt={look.alt[0]} className="block h-[min(24rem,100svh-19rem)] w-full object-cover object-left md:h-auto" />
              <img src="/look/plan-ar.webp" width={1500} height={904} loading="lazy" alt={look.alt[1]} className="absolute inset-0 size-full bg-paper object-cover object-left [clip-path:inset(0_0_0_var(--at))]" />
              <div aria-hidden className="pointer-events-none absolute inset-y-0 left-(--at) w-0.5 -translate-x-1/2 bg-gold">
                <span className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gold text-navy shadow-lg lg:size-14"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m8 7-5 5 5 5M16 7l5 5-5 5" /></svg></span>
              </div>
              <input ref={range} type="range" min={0} max={100} defaultValue={52} onChange={(e) => { taken.current = true; show(Number(e.target.value)); }} aria-label={look.handle} className="compare-range absolute inset-0 size-full" />
            </div>
          </div>
          <figcaption className="mt-4 text-center text-sm text-mist">{look.hint}</figcaption>
        </figure>
      </div>
    </section>
  );
}
