"use client";
import { Check, FileText, ScanLine } from "lucide-react";
import { useState } from "react";
import { SITE, type Locale } from "@/content";
import { QrArt } from "./QrArt";

/** The floors a visitor can try. The pictures are drawn with gradients. */
const FLOORS = [
  "bg-[linear-gradient(118deg,transparent_46%,#b9b2a4_47%,transparent_49%),linear-gradient(64deg,transparent_30%,#d5cfc3_31%,transparent_33%),linear-gradient(140deg,transparent_70%,#c9c1b2_71%,transparent_72%),linear-gradient(#fbfaf7,#efece4)]",
  "bg-[linear-gradient(100deg,transparent_38%,#b48f5e_39%,transparent_41%),linear-gradient(70deg,transparent_60%,#c7a679_61%,transparent_63%),linear-gradient(#e6d2b0,#d7bd92)]",
  "bg-[linear-gradient(90deg,transparent_49%,#a99c86_49.5%,transparent_51%),linear-gradient(transparent_49%,#a99c86_49.5%,transparent_51%),linear-gradient(#d8cdb8,#cbbfa6)]",
];
const COLOR = { bad: "bg-bad", warn: "bg-accent", good: "bg-good" } as const;

/** One made-up project as the platform would show it. The visitor can change the floor and see the cost move. */
export function Record({ locale }: { locale: Locale }) {
  const { record: r } = SITE[locale];
  const [floor, setFloor] = useState(1);
  const cost = r.swap.options[floor]![1];
  const card = "relative flex flex-col overflow-hidden rounded-card border border-edge bg-panel p-6 lg:p-8";
  return (
    <section id="record" className="bg-ground py-20 lg:py-40">
      <div className="wrap">
        <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
          <h2 className="big">{r.title}</h2>
          <p className="max-w-md text-soft lg:pb-2 lg:text-lg">{r.text}</p>
        </div>
        <p className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b-2 border-accent pb-4 lg:mt-14"><strong className="font-display text-xl font-medium lg:text-2xl">{r.name}</strong><span className="text-soft">{r.note}</span></p>

        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:mt-6 lg:grid-cols-12 lg:gap-6">
          <section className={`${card} night !bg-[#101c30] lg:col-span-5 lg:row-span-2`}>
            <h3 className="text-xl lg:text-2xl">{r.check.title}</h3>
            <div className="relative mx-auto my-4 w-full max-w-[19rem] lg:my-auto lg:max-w-[24rem]">
              <svg viewBox="0 0 200 118" aria-hidden className="block w-full" fill="none" strokeLinecap="round" strokeWidth="13"><path d="M14 106a86 86 0 0 1 172 0" className="stroke-edge" /><path d="M14 106a86 86 0 0 1 172 0" pathLength={100} strokeDasharray="92 100" className="stroke-accent" /></svg>
              <p className="absolute inset-x-0 bottom-0 text-center"><strong className="block font-display text-7xl font-medium leading-none tabular-nums lg:text-8xl">{r.check.score}</strong><span className="text-soft">{r.check.label}</span></p>
            </div>
            <ul className="mt-2 divide-y divide-edge">{r.check.rows.map(([label, n, kind]) => <li key={label} className="flex items-center gap-3 py-2.5"><span aria-hidden className={`size-2.5 rounded-full ${COLOR[kind]}`} /><span className="text-soft">{label}</span><strong className="ms-auto text-lg tabular-nums">{n.toLocaleString("en")}</strong></li>)}</ul>
            <p className="mt-3 flex items-center gap-2.5 font-semibold text-accent-ink"><FileText size={20} aria-hidden />{r.check.report}</p>
          </section>

          <fieldset className={`${card} min-w-0 lg:col-span-7`}>
            <legend className="contents"><span className="font-display text-xl font-medium tracking-[-0.02em] lg:text-2xl rtl:tracking-normal">{r.swap.title}</span></legend>
            <p className="mt-1 text-soft">{r.swap.text}</p>
            <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-4">
              {r.swap.options.map(([name], i) => (
                <label key={name} className="cursor-pointer rounded-2xl p-1.5 ring-1 ring-edge has-checked:ring-3 has-checked:ring-accent has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-accent-ink">
                  <input type="radio" name="floor" checked={floor === i} onChange={() => setFloor(i)} className="sr-only" />
                  <span aria-hidden className={`block h-20 rounded-xl sm:h-28 ${FLOORS[i]}`} />
                  <span className="block px-1 pb-1 pt-2 text-[0.9375rem] font-semibold leading-snug">{name}</span>
                </label>
              ))}
            </div>
            <div className="mt-6 grid gap-3">
              {([[r.swap.usual, 100, "bg-edge-strong"], [r.swap.ours, cost, "bg-accent"]] as const).map(([label, n, color]) => (
                <div key={label}><p className="mb-1.5 text-[0.9375rem] text-soft">{label}</p><div className="h-4 overflow-hidden rounded-full bg-raised"><div className={`h-full origin-left rounded-full transition-transform duration-500 rtl:origin-right ${color}`} style={{ transform: `scaleX(${n / 100})` }} /></div></div>
              ))}
            </div>
            <p aria-live="polite" className="mt-4 font-display text-3xl font-medium lg:text-4xl">{cost < 100 ? r.swap.under.replace("{n}", String(100 - cost)) : r.swap.over}</p>
          </fieldset>

          <section className={`${card} justify-between bg-raised lg:col-span-3`}>
            <h3 className="text-xl">{r.match.title}</h3>
            <p className="mt-6"><span className="text-soft">{r.match.item}</span><strong className="mt-1 block font-display text-4xl font-medium leading-tight tabular-nums">{r.match.price}</strong><span className="text-soft">{r.match.unit}</span></p>
            <p className="mt-6 font-semibold text-accent-ink">{r.match.text}</p>
          </section>

          <section className={`${card} lg:col-span-4`}>
            <h3 className="text-xl">{r.pay.title}</h3>
            <ol className="mt-4 grid gap-3">{r.pay.steps.map((x) => <li key={x} className="flex items-center gap-3"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-good-wash text-good"><Check size={17} strokeWidth={3} aria-hidden /></span>{x}</li>)}</ol>
            <p className="mt-auto pt-6"><strong className="block font-display text-3xl font-medium tabular-nums">{r.pay.amount}</strong><span className="font-semibold text-good">{r.pay.released}</span></p>
          </section>

          <section className={`${card} lg:col-span-5`}>
            <div className="flex items-start gap-5 sm:gap-7">
              <div className="relative shrink-0 rounded-2xl bg-white p-3 text-navy"><QrArt className="size-28 sm:size-36" /></div>
              <div className="min-w-0"><h3 className="text-xl">{r.passport.title}</h3><p className="mt-1 text-soft">{r.passport.text}</p></div>
            </div>
            <dl className="mt-5 divide-y divide-edge">{r.passport.rows.map(([k, x]) => <div key={k} className="flex flex-wrap justify-between gap-x-4 py-2"><dt className="text-soft">{k}</dt><dd className="font-semibold">{x}</dd></div>)}</dl>
          </section>

          <section className="night relative flex min-h-80 flex-col justify-end overflow-hidden rounded-card md:col-span-2 lg:col-span-7">
            <img src="/film/after.webp" alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#080d17] via-[#080d17]/55 to-transparent" />
            <div className="relative p-6 lg:p-8"><h3 className="text-2xl lg:text-4xl">{r.after.title}</h3><p className="mt-2 max-w-lg text-soft lg:text-lg">{r.after.text}</p></div>
          </section>
        </div>

        <dl className="mt-10 grid gap-8 lg:mt-16 lg:grid-cols-[auto_1fr] lg:gap-24">
          <div><dt className="flex items-center gap-2.5 text-soft"><FileText size={20} aria-hidden />{r.files.title}</dt><dd className="mt-3 flex gap-x-6 font-display text-3xl font-medium lg:text-5xl" dir="ltr">{r.files.items.map((x) => <span key={x}>{x}</span>)}</dd></div>
          <div><dt className="flex items-center gap-2.5 text-soft"><ScanLine size={20} aria-hidden />{r.codes.title}</dt><dd className="mt-3"><ul className="grid gap-x-10 gap-y-1 font-display text-xl font-medium sm:grid-cols-3 lg:text-2xl">{r.codes.items.map((x) => <li key={x}>{x}</li>)}</ul></dd></div>
        </dl>
      </div>
    </section>
  );
}
