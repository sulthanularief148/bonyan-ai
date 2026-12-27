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
    <section ref={section} id="look" className="bg-raised pin:h-[180svh] lg:pin:h-[240svh]">
      <noscript><style>{"#look{height:auto!important}#look>div{position:static!important;height:auto!important}"}</style></noscript>
      <div className="flex flex-col justify-center overflow-hidden py-16 pin:sticky pin:top-0 pin:h-[100svh] pin:pb-24 pin:pt-20 lg:pin:pb-6 lg:pin:pt-28">
        <div className="wrap lg:flex lg:items-end lg:justify-between lg:gap-16">
          <h2 className="big max-w-[16ch] rtl:max-w-none">{look.title}</h2>
          <p className="mt-3 max-w-md text-soft lg:mt-0 lg:pb-2 lg:text-lg">{look.text}</p>
        </div>
        <figure className="mx-auto mt-6 w-[min(100%-1.5rem,74rem)] lg:mt-9 pin:lg:w-[min(100%-8rem,74rem,(100svh-24rem)*1.6)]">
          <div className="[perspective:1700px]">
            <div ref={board} dir="ltr" className="tilt relative rounded-[1.5rem] bg-[#0a111d] p-2 shadow-[0_40px_90px_-20px_rgb(var(--shade)/0.5)] ring-1 ring-gold/50 lg:rounded-[2rem] lg:p-3.5" style={{ "--at": "52%" } as React.CSSProperties}>
              <div className="relative overflow-hidden rounded-[1.1rem] bg-[#fffdf8] lg:rounded-[1.35rem]">
                <img src="/look/plan-en.webp" width={1500} height={904} loading="lazy" alt={look.alt[0]} className="block h-[min(27rem,100svh-26.5rem)] w-full object-cover object-left md:h-auto" />
                <img src="/look/plan-ar.webp" width={1500} height={904} loading="lazy" alt={look.alt[1]} className="absolute inset-0 size-full bg-[#fffdf8] object-cover object-left [clip-path:inset(0_0_0_var(--at))]" />
                <div aria-hidden className="pointer-events-none absolute inset-y-0 left-(--at) w-0.5 -translate-x-1/2 bg-gold">
                  <span className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gold text-navy shadow-lg lg:size-14"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m8 7-5 5 5 5M16 7l5 5-5 5" /></svg></span>
                </div>
                <input ref={range} type="range" min={0} max={100} defaultValue={52} onChange={(e) => { taken.current = true; show(Number(e.target.value)); }} aria-label={look.handle} className="compare-range absolute inset-0 size-full" />
              </div>
            </div>
          </div>
          <figcaption className="mt-4 text-center text-sm text-soft">{look.hint}</figcaption>
        </figure>
      </div>
    </section>
  );
}
