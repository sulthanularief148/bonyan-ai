"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatedSection, StaggerContainer, StaggerItem } from "./AnimatedSection";
import { Icon, spot } from "./Icons";

const pillars = [
  {
    kicker: "AI blueprint audit",
    icon: "shield",
    title: "Find code issues before they cost you",
    desc: "Upload DWG, PDF or Revit files. Bonatech AI flags issues against SBC 201, SBC 801 fire safety and Mostadam, pins them on the floor plan and prepares a clear PDF report.",
    points: ["Issues pinned on the floor plan", "Rule, measured value and fix", "Clear PDF report for clients"],
    img: "/img/ivory-results.webp",
    url: "compliance / floor plan",
  },
  {
    kicker: "Live pricing",
    icon: "tag",
    title: "A BOQ priced against the Saudi market",
    desc: "Get the Bill of Quantities automatically from your drawings, matched to local supplier prices. Swap materials and watch the cost update, with a value-engineering target of 15–20% savings.",
    points: ["BOQ taken from your drawings", "Local supplier prices", "Smart material swaps"],
    img: "/img/ivory-valueeng.webp",
    url: "pricing / value engineering",
  },
  {
    kicker: "Smart escrow",
    icon: "lock",
    title: "Pay on proof, not on paperwork",
    desc: "Client funds wait in escrow and are released to the factory only after the QR codes on delivered parts and the site quality check are verified.",
    points: ["Funds held until verified", "QR check on every delivered part", "Release with a one-time code"],
    img: "/img/ivory-release.webp",
    url: "escrow / release",
  },
  {
    kicker: "Design to factory",
    icon: "cube",
    title: "CNC-ready parts with a QR passport",
    desc: "Approved designs become manufacturing-ready parts and cutting files for partner factories. Every part gets a QR material passport for its whole life.",
    points: ["Parts and cutting files", "Sent to partner factories", "QR passport for every part"],
    img: "/img/ivory-parts.webp",
    url: "fabrication / disassembly",
  },
];

const steps = [
  { num: "01", icon: "upload", title: "Upload drawings", desc: "DWG, PDF or RVT, in Arabic or English." },
  { num: "02", icon: "scan", title: "AI scan and red flags", desc: "SBC 201, SBC 801 and Mostadam checks on the floor plan." },
  { num: "03", icon: "tag", title: "Price and optimize", desc: "Market-priced BOQ and smart material swaps." },
  { num: "04", icon: "unlock", title: "Build and pay on proof", desc: "CNC-ready parts, QR checks on site, escrow release." },
];

function Frame({ children, url }: { children: React.ReactNode; url: string }) {
  return (
    <figure className="device m-0">
      <div className="device-bar"><i /><i /><i /><span>app.bonatechai.com / {url}</span></div>
      {children}
      <figcaption className="border-t border-line py-2.5 text-center font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted/70">Prototype screen · sample data</figcaption>
    </figure>
  );
}

export default function HowItWorks() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i)); }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    refs.current.forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section className="relative py-14 sm:py-20 lg:py-28" id="how">
      <div className="mx-auto max-w-[1240px] 2xl:max-w-[1360px] px-5 md:px-8">
        <AnimatedSection className="mx-auto mb-14 max-w-[820px] text-center lg:mb-20">
          <p className="kicker mb-4 justify-center">One platform</p>
          <h2 className="h-display text-[clamp(26px,5.5vw,56px)] leading-[1.08]">From the first drawing to the <span className="gold-text italic">last payment</span></h2>
        </AnimatedSection>

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* text column */}
          <div className="relative">
            {/* progress rail (desktop) */}
            <div className="absolute bottom-[18vh] left-0 top-[18vh] hidden w-px bg-line lg:block" aria-hidden="true">
              <div className="rail-fill w-px bg-gradient-to-b from-gold to-gold2" style={{ height: `${((active + 1) / pillars.length) * 100}%` }} />
            </div>
            {pillars.map((p, i) => (
              <div
                key={p.kicker}
                data-i={i}
                ref={(el) => { refs.current[i] = el; }}
                className={`story-step flex flex-col justify-center py-6 lg:min-h-[64vh] lg:pl-10 ${active === i ? "lg:opacity-100" : "lg:opacity-35"}`}
              >
                <AnimatedSection>
                  <div className="mb-5 flex items-center gap-3">
                    <span className={`grid size-11 place-items-center rounded-2xl border transition-all duration-500 ${active === i ? "border-gold bg-gold text-white shadow-[0_8px_24px_rgba(197,154,62,.35)]" : "border-goldl bg-gsoft text-gold2"}`}><Icon name={p.icon} size={20} /></span>
                    <p className="kicker !gap-0 before:!hidden">{String(i + 1).padStart(2, "0")} · {p.kicker}</p>
                  </div>
                  <h3 className="h-display mb-3 text-[clamp(22px,3.5vw,38px)] leading-[1.12] sm:mb-4">{p.title}</h3>
                  <p className="text-[15px] leading-relaxed text-text2 sm:text-[17px]">{p.desc}</p>
                  <ul className="mt-6 grid gap-2.5">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-3 text-[15.5px] text-navy"><span className="grid size-5 place-items-center rounded-full bg-gsoft text-gold2"><Icon name="check" size={12} stroke={2.8} /></span>{pt}</li>
                    ))}
                  </ul>
                </AnimatedSection>
                {/* inline image on mobile/tablet */}
                <AnimatedSection variant="scaleIn" className="mt-8 lg:hidden">
                  <Frame url={p.url}><Image src={p.img} width={1600} height={1000} alt={p.title} loading="lazy" className="block h-auto w-full" /></Frame>
                </AnimatedSection>
              </div>
            ))}
          </div>

          {/* sticky screen (desktop) */}
          <div className="hidden lg:block">
            <div className="sticky top-[14vh]">
              <div className="relative">
                <div className="pointer-events-none absolute -inset-8 -z-10 rounded-[40px] bg-[radial-gradient(closest-side,rgba(197,154,62,.18),transparent)] blur-2xl" />
                <Frame url={pillars[active].url}>
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    {pillars.map((p, i) => (
                      <Image key={p.img} src={p.img} width={1600} height={1000} alt={i === active ? p.title : ""} aria-hidden={i !== active} loading={i === 0 ? "eager" : "lazy"} className={`story-img h-full w-full object-cover object-top ${i === active ? "on" : ""}`} />
                    ))}
                  </div>
                </Frame>
                <div className="mt-5 flex justify-center gap-2" aria-hidden="true">
                  {pillars.map((p, i) => (
                    <span key={p.img} className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? "w-8 bg-gold" : "w-1.5 bg-line2"}`} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 steps */}
        <div className="mt-20 lg:mt-28">
          <AnimatedSection className="mb-10 text-center">
            <p className="kicker justify-center">How it works</p>
          </AnimatedSection>
          <StaggerContainer className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="draw-line pointer-events-none absolute left-[12%] right-[12%] top-[52px] hidden h-px bg-gradient-to-r from-goldl via-gold to-goldl lg:block" aria-hidden="true" />
            {steps.map((s) => (
              <StaggerItem key={s.num}>
                <div onMouseMove={spot} className="card card-hover card-spot h-full p-5 text-left sm:p-6 lg:text-center">
                  <span className="relative mx-0 mb-5 grid size-14 place-items-center rounded-2xl border border-goldl bg-white text-gold2 shadow-[0_8px_24px_rgba(197,154,62,.15)] lg:mx-auto"><Icon name={s.icon} size={24} /></span>
                  <span className="font-mono text-[12px] text-gold2">{s.num}</span>
                  <b className="mt-1 block text-[18px] font-semibold text-navy">{s.title}</b>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-text2">{s.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
