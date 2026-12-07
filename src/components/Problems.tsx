"use client";

import { AnimatedSection, StaggerContainer, StaggerItem } from "./AnimatedSection";
import { Icon, spot } from "./Icons";

const problems = [
  {
    num: "01",
    icon: "clock",
    title: "Code issues found late",
    desc: "SBC and fire-safety comments arrive after submission, so drawings go back and the schedule slips.",
    fix: "AI flags SBC 201, SBC 801 and Mostadam issues on the plan before you submit.",
  },
  {
    num: "02",
    icon: "money",
    title: "Prices that drift from the market",
    desc: "BOQs built by hand take days and rarely match what suppliers actually charge.",
    fix: "A BOQ taken from your drawings and priced against local supplier rates.",
  },
  {
    num: "03",
    icon: "lock",
    title: "Payments before proof",
    desc: "Money moves on paperwork, not on verified delivery, so disputes with factories and contractors follow.",
    fix: "Funds wait in escrow until QR codes and the site quality check are verified.",
  },
];

export default function Problems() {
  return (
    <section className="py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[1240px] 2xl:max-w-[1360px] px-5 md:px-8">
        <AnimatedSection className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="kicker mb-4">The problem</p>
            <h2 className="h-display max-w-[760px] text-[clamp(26px,5.5vw,56px)] leading-[1.08]">Three problems every Saudi project knows</h2>
          </div>
          <p className="max-w-[360px] text-[16px] leading-relaxed text-text2">And one platform that answers all three, from the first drawing to the last payment.</p>
        </AnimatedSection>

        <StaggerContainer className="grid gap-5 md:grid-cols-3">
          {problems.map((p) => (
            <StaggerItem key={p.num}>
              <article onMouseMove={spot} className="card card-hover card-spot group flex h-full flex-col p-5 sm:p-7 lg:p-8">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl border border-[#f1d6d2] bg-[#fbf1ef] text-bad"><Icon name={p.icon} size={22} /></span>
                  <span className="font-head text-[44px] font-semibold leading-none text-goldl transition-colors duration-500 group-hover:text-gold">{p.num}</span>
                </div>
                <h3 className="mt-6 text-[21px] font-semibold leading-snug text-navy">{p.title}</h3>
                <p className="mt-2.5 text-[15.5px] leading-relaxed text-text2">{p.desc}</p>
                <div className="mt-auto pt-6">
                  <div className="flex items-start gap-3 rounded-2xl border border-goldl bg-gsoft/70 p-4">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-gold text-white"><Icon name="check" size={13} stroke={2.6} /></span>
                    <p className="text-[14.5px] leading-relaxed text-navy"><b className="font-semibold">With Bonatech AI:</b> {p.fix}</p>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
