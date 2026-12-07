"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatedSection, StaggerContainer, StaggerItem } from "../AnimatedSection";
import { Icon, spot } from "../Icons";

const pillars = [
  {
    kicker: "فحص المخططات بالذكاء الاصطناعي",
    icon: "shield",
    title: "اكتشف مخالفات الكود قبل أن تكلّفك",
    desc: "ارفع ملفات DWG أو PDF أو Revit. Bonatech AI يكتشف المخالفات وفق SBC 201 وكود الحريق SBC 801 ومستدام، ويحددها على المخطط ويُعد تقرير PDF واضح.",
    points: ["المخالفات محددة على المخطط", "البند والقياس والحل", "تقرير PDF جاهز للعميل"],
    img: "/img/ivory-results.webp",
    url: "المطابقة / المخطط",
  },
  {
    kicker: "تسعير لحظي",
    icon: "tag",
    title: "جدول كميات مسعّر حسب السوق السعودي",
    desc: "احصل على جدول الكميات تلقائيًا من مخططاتك، مطابقًا لأسعار الموردين المحليين. بدّل المواد وشاهد التكلفة تتحدث فورًا، مع هدف توفير 15–20% عبر هندسة القيمة.",
    points: ["جدول كميات من مخططاتك", "أسعار موردين محليين", "بدائل مواد ذكية"],
    img: "/img/ivory-valueeng.webp",
    url: "التسعير / هندسة القيمة",
  },
  {
    kicker: "ضمان ذكي",
    icon: "lock",
    title: "ادفع بعد الإثبات، لا بعد الأوراق",
    desc: "أموال العميل تبقى في حساب ضمان ولا تُحرّر للمصنع إلا بعد التحقق من رموز QR على القطع المستلمة وفحص الجودة الميداني.",
    points: ["الأموال محتجزة حتى التحقق", "فحص QR لكل قطعة مستلمة", "تحرير برمز لمرة واحدة"],
    img: "/img/ivory-release.webp",
    url: "الضمان / التحرير",
  },
  {
    kicker: "من التصميم إلى المصنع",
    icon: "cube",
    title: "قطع جاهزة للتصنيع بجواز QR",
    desc: "التصاميم المعتمدة تتحول إلى قطع تصنيع جاهزة وملفات قص لمصانع شريكة. كل قطعة تحمل جواز مواد QR طوال عمرها.",
    points: ["قطع وملفات قص", "إرسال لمصانع شريكة", "جواز QR لكل قطعة"],
    img: "/img/ivory-parts.webp",
    url: "التصنيع / التفكيك",
  },
];

const steps = [
  { num: "01", icon: "upload", title: "ارفع المخططات", desc: "DWG أو PDF أو RVT، بالعربية أو الإنجليزية." },
  { num: "02", icon: "scan", title: "فحص الذكاء الاصطناعي", desc: "فحص SBC 201 و SBC 801 ومستدام على المخطط." },
  { num: "03", icon: "tag", title: "سعّر وحسّن", desc: "جدول كميات مسعّر حسب السوق وبدائل مواد ذكية." },
  { num: "04", icon: "unlock", title: "ابنِ وادفع بعد الإثبات", desc: "قطع جاهزة للتصنيع، فحص QR ميداني، تحرير الضمان." },
];

function Frame({ children, url }: { children: React.ReactNode; url: string }) {
  return (
    <figure className="device m-0">
      <div className="device-bar"><i /><i /><i /><span>app.bonatechai.com / {url}</span></div>
      {children}
      <figcaption className="border-t border-line py-2.5 text-center font-mono text-[10.5px] uppercase tracking-[0.2em] text-muted/70">شاشة تجريبية · بيانات نموذجية</figcaption>
    </figure>
  );
}

export default function HowItWorksAr() {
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
          <p className="kicker mb-4 justify-center">منصة واحدة</p>
          <h2 className="h-display text-[clamp(26px,5.5vw,56px)] leading-[1.08]">من أول مخطط إلى <span className="gold-text italic">آخر دفعة</span></h2>
        </AnimatedSection>

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="relative">
            <div className="absolute bottom-[18vh] right-0 top-[18vh] hidden w-px bg-line lg:block" aria-hidden="true">
              <div className="rail-fill w-px bg-gradient-to-b from-gold to-gold2" style={{ height: `${((active + 1) / pillars.length) * 100}%` }} />
            </div>
            {pillars.map((p, i) => (
              <div
                key={p.kicker}
                data-i={i}
                ref={(el) => { refs.current[i] = el; }}
                className={`story-step flex flex-col justify-center py-6 lg:min-h-[64vh] lg:pr-10 ${active === i ? "lg:opacity-100" : "lg:opacity-35"}`}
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
                <AnimatedSection variant="scaleIn" className="mt-8 lg:hidden">
                  <Frame url={p.url}><Image src={p.img} width={1600} height={1000} alt={p.title} loading="lazy" className="block h-auto w-full" /></Frame>
                </AnimatedSection>
              </div>
            ))}
          </div>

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

        <div className="mt-20 lg:mt-28">
          <AnimatedSection className="mb-10 text-center">
            <p className="kicker justify-center">آلية العمل</p>
          </AnimatedSection>
          <StaggerContainer className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="draw-line pointer-events-none absolute left-[12%] right-[12%] top-[52px] hidden h-px bg-gradient-to-r from-goldl via-gold to-goldl lg:block" aria-hidden="true" />
            {steps.map((s) => (
              <StaggerItem key={s.num}>
                <div onMouseMove={spot} className="card card-hover card-spot h-full p-5 text-right sm:p-6 lg:text-center">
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
