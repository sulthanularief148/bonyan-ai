"use client";
import { MessageCircleQuestion, Plus } from "lucide-react";
import { useState } from "react";
import { SITE, type Locale } from "@/content";
import { ask } from "@/lib/assistant";

/** Every question is in the page for search engines. The visitor sees one group at a time. */
export function Questions({ locale }: { locale: Locale }) {
  const { faq } = SITE[locale];
  const [now, setNow] = useState(0);
  return (
    <section id="faq" className="bg-ground py-20 lg:py-40">
      <noscript><style>{"#faq .group-tabs{display:none!important}#faq [hidden]{display:block!important}"}</style></noscript>
      <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-24">
        <div className="min-w-0 lg:sticky lg:top-32 lg:self-start">
          <h2 className="big">{faq.title}</h2>
          <div className="group-tabs -mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0 lg:mt-10 lg:flex-col lg:gap-0">
            {faq.groups.map((g, i) => <button key={g.title} type="button" aria-pressed={now === i} aria-controls={`faq-${i}`} onClick={() => setNow(i)} className={`min-h-11 shrink-0 whitespace-nowrap rounded-full border px-5 text-start font-semibold lg:min-h-14 lg:rounded-none lg:border-0 lg:border-s-2 lg:font-display lg:text-xl lg:font-medium ${now === i ? "border-accent bg-accent-wash text-ink lg:bg-transparent" : "border-edge text-soft hover:text-ink"}`}>{g.title}</button>)}
          </div>
        </div>
        <div className="min-w-0">
          {faq.groups.map((g, i) => (
            <div key={g.title} id={`faq-${i}`} hidden={now !== i}>
              <h3 className="sr-only">{g.title}</h3>
              {g.items.map((x, k) => (
                <details key={x.q} name={`faq-${i}`} open={k === 0} className="group border-b border-edge first:border-t">
                  <summary className="flex min-h-[4.5rem] list-none items-center justify-between gap-6 py-4 font-display text-lg font-medium lg:min-h-24 lg:text-2xl">{x.q}<span className="grid size-10 shrink-0 place-items-center rounded-full border border-edge text-accent-ink transition-transform duration-200 group-open:rotate-45 group-open:border-accent"><Plus size={20} aria-hidden /></span></summary>
                  <p className="max-w-2xl pb-7 text-soft lg:text-lg">{x.a}</p>
                </details>
              ))}
            </div>
          ))}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 rounded-card bg-raised p-6 lg:mt-12"><p className="min-w-0 flex-1 basis-64">{faq.more}</p><button type="button" onClick={() => ask()} className="btn btn-line"><MessageCircleQuestion size={20} aria-hidden />{faq.ask}</button></div>
        </div>
      </div>
    </section>
  );
}
