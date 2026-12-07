"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatedSection } from "../AnimatedSection";
import { Icon } from "../Icons";

export default function DemoAr() {
  const vid = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [lang, setLang] = useState<"en" | "ar">("ar");

  function play() {
    const v = vid.current;
    if (!v) return;
    v.play().then(() => setPlaying(true)).catch(() => setPlaying(true));
  }

  return (
    <section className="relative pb-14 sm:pb-20 lg:pb-28" id="demo">
      <div className="mx-auto max-w-[1240px] 2xl:max-w-[1360px] px-5 md:px-8">
        <div className="demo-stage">
        <AnimatedSection className="mx-auto mb-12 max-w-[760px] text-center">
          <p className="kicker mb-4 justify-center">عرض توضيحي</p>
          <h2 className="h-display text-[clamp(26px,5.5vw,56px)] leading-[1.08]">شاهد <bdi className="whitespace-nowrap">Bonatech AI</bdi> في 30 ثانية</h2>
        </AnimatedSection>

        <AnimatedSection variant="scaleIn">
          <div className="relative mx-auto max-w-[1040px]">
            <div className="pointer-events-none absolute -inset-10 -z-10 rounded-[48px] bg-[radial-gradient(closest-side,rgba(197,154,62,.2),transparent)] blur-2xl" />
            <div className="device">
              <div className="device-bar"><i /><i /><i /><span>bonatechai.com / demo</span></div>
              <div className="relative aspect-video bg-navy">
                <video
                  ref={vid}
                  controls={playing}
                  playsInline
                  preload="none"
                  poster="/video/teaser-en.jpg"
                  className="size-full object-cover"
                  onPause={() => {}}
                >
                  <source src="/video/teaser-en.mp4" type="video/mp4" />
                </video>
                {!playing && (
                  <button onClick={play} className="group absolute inset-0 grid cursor-pointer place-items-center border-0 bg-[radial-gradient(circle_at_center,rgba(20,33,61,.15),rgba(20,33,61,.55))]" aria-label="تشغيل العرض التوضيحي">
                    <span className="relative grid size-20 place-items-center rounded-full bg-white text-navy shadow-[0_20px_60px_rgba(0,0,0,.35)] transition-transform duration-500 group-hover:scale-110 sm:size-24">
                      <span className="absolute inset-0 animate-ping rounded-full bg-white/40" />
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" className="relative mr-1" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg>
                    </span>
                    <span className="absolute bottom-5 right-5 rounded-full bg-white/90 px-4 py-2 text-[13px] font-semibold text-navy backdrop-blur">شاهد العرض · 30 ثانية</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </AnimatedSection>
        </div>

        <div className="mt-14 grid items-center gap-8 sm:mt-20 sm:gap-10 lg:mt-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <AnimatedSection variant="slideLeft">
            <p className="kicker mb-4">عربي وإنجليزي</p>
            <h2 className="h-display mb-3 text-[clamp(24px,4.5vw,46px)] leading-[1.08] sm:mb-4">مبنية بالعربية، <span className="gold-text italic">ليست مترجمة</span></h2>
            <p className="text-[15px] leading-relaxed text-text2 sm:text-[17px]">كل شاشة تعمل من اليمين لليسار بالعربية وبالإنجليزية، لكي يستخدمها فريقك بالكامل.</p>

            <div className="mt-8 inline-flex rounded-2xl border border-line2 bg-white p-1.5 shadow-[0_6px_20px_rgba(20,33,61,.06)]" role="tablist" aria-label="لغة المعاينة">
              {(["ar", "en"] as const).map((l) => (
                <button
                  key={l}
                  role="tab"
                  aria-selected={lang === l}
                  onClick={() => setLang(l)}
                  className={`min-h-[44px] cursor-pointer rounded-xl border-0 px-6 text-[15px] font-semibold transition-all duration-300 ${lang === l ? "bg-navy text-[#FAF8F3] shadow-[0_6px_16px_rgba(20,33,61,.2)]" : "bg-transparent text-text2 hover:text-navy"} ${l === "ar" ? "font-ar" : "font-head"}`}
                >
                  {l === "ar" ? "العربية" : "English"}
                </button>
              ))}
            </div>
            <p className="mt-4 flex items-center gap-2 text-[14px] text-muted"><Icon name="globe" size={16} className="text-gold" />بدّل لترى الشاشة نفسها باللغتين</p>
          </AnimatedSection>

          <AnimatedSection variant="slideRight">
            <figure className="device m-0">
              <div className="device-bar"><i /><i /><i /><span>app.bonatechai.com / {lang === "en" ? "command-centre" : "مركز-القيادة"}</span></div>
              <div className="relative aspect-[16/10] overflow-hidden">
                {(["en", "ar"] as const).map((l) => (
                  <Image key={l} src={`/img/ivory-dashboard-${l}.webp`} width={1600} height={1000} loading="lazy" alt={l === "ar" ? "لوحة تحكم Bonatech AI بالعربية" : "Bonatech AI dashboard in English"} aria-hidden={lang !== l} className={`story-img h-full w-full object-cover object-top ${lang === l ? "on" : ""}`} />
                ))}
              </div>
            </figure>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
