"use client";

import { useState } from "react";
import { StaggerContainer, StaggerItem, AnimatedSection } from "./AnimatedSection";
import { Icon } from "./Icons";

const faqs = [
  { q: "Is Bonatech AI available now?", a: "Not yet. Bonatech AI is in pre-launch while licensing is completed. Waitlist members get early access first." },
  { q: "Does it cost anything to join?", a: "No. Joining is free, and we do not take any payments at this stage." },
  { q: "Which codes will it check?", a: "Planned at launch: SBC 201 building requirements, SBC 801 fire protection and the Mostadam sustainability rating." },
  { q: "Is it in Arabic?", a: "Yes. Every screen works in Arabic and English." },
  { q: "What happens to my details?", a: "We use them only to contact you about Bonatech AI. We never sell or share them, and you can unsubscribe at any time." },
];

function Item({ q, a, i, open, toggle }: { q: string; a: string; i: number; open: boolean; toggle: () => void }) {
  return (
    <div className={`rounded-2xl border transition-all duration-500 ${open ? "border-goldl bg-white shadow-[0_14px_40px_rgba(20,33,61,.07)]" : "border-line bg-white/60"}`}>
      <h3 className="m-0">
        <button onClick={toggle} aria-expanded={open} aria-controls={`faq-${i}`} id={`faq-q-${i}`} className="flex w-full cursor-pointer items-center justify-between gap-3 border-0 bg-transparent px-4 py-4 text-left text-[15.5px] font-semibold text-navy sm:gap-4 sm:px-6 sm:py-5 sm:text-[17px]">
          {q}
          <span className={`grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-500 ${open ? "rotate-45 border-gold bg-gold text-white" : "border-line2 text-gold2"}`}><Icon name="plus" size={16} stroke={2.4} /></span>
        </button>
      </h3>
      <div id={`faq-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className={`collapsible-panel ${open ? "open" : ""}`}>
        <div><p className="m-0 px-4 pb-5 text-[14.5px] leading-relaxed text-text2 sm:px-6 sm:pb-6 sm:text-[16px]">{a}</p></div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="py-14 sm:py-20 lg:py-28" id="faq">
      <div className="mx-auto grid max-w-[1240px] 2xl:max-w-[1360px] gap-10 px-5 md:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <AnimatedSection>
          <p className="kicker mb-4">FAQ</p>
          <h2 className="h-display text-[clamp(28px,5.5vw,56px)] leading-[1.08]">Questions</h2>
          <p className="mt-4 max-w-[340px] text-[16px] leading-relaxed text-text2">Anything else? Join the waitlist and tick the call option. We&apos;re happy to talk.</p>
        </AnimatedSection>
        <StaggerContainer className="grid gap-3">
          {faqs.map((f, i) => (
            <StaggerItem key={f.q}>
              <Item {...f} i={i} open={open === i} toggle={() => setOpen(open === i ? -1 : i)} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
