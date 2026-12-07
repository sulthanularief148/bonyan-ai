"use client";

import { StaggerContainer, StaggerItem, AnimatedSection } from "./AnimatedSection";
import { Icon, spot } from "./Icons";

const audiences = [
  { icon: "building", title: "Engineering offices", desc: "Catch code issues before you submit, and send clients a clear report." },
  { icon: "home", title: "Contractors and fit-out firms", desc: "Price faster against the real market, and get paid when work is proven." },
  { icon: "factory", title: "Factories and workshops", desc: "Receive CNC-ready files and payments that are secured before you cut." },
  { icon: "chart", title: "Developers and owners", desc: "See every project from drawing to handover in one place." },
];

export default function Audience() {
  return (
    <section className="py-14 sm:py-20 lg:py-28" id="who">
      <div className="mx-auto max-w-[1240px] 2xl:max-w-[1360px] px-5 md:px-8">
        <AnimatedSection className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="kicker mb-4">Who it&apos;s for</p>
            <h2 className="h-display max-w-[760px] text-[clamp(26px,5.5vw,56px)] leading-[1.08]">Built for the people who build <span className="gold-text italic">Saudi Arabia</span></h2>
          </div>
          <a href="#waitlist" className="btn btn-ghost btn-arrow self-start lg:self-auto">Reserve your spot <Icon name="arrow" size={16} /></a>
        </AnimatedSection>

        <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((a) => (
            <StaggerItem key={a.title}>
              <article onMouseMove={spot} className="card card-hover card-spot group h-full p-5 sm:p-7">
                <span className="grid size-14 place-items-center rounded-2xl border border-goldl bg-gsoft text-gold2 transition-all duration-500 group-hover:-rotate-6 group-hover:bg-gold group-hover:text-white">
                  <Icon name={a.icon} size={24} />
                </span>
                <h3 className="mt-6 text-[20px] font-semibold leading-snug text-navy">{a.title}</h3>
                <p className="mt-2.5 text-[15.5px] leading-relaxed text-text2">{a.desc}</p>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
