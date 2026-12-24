"use client";
import { useEffect, useRef, useState } from "react";
import { SITE, type Locale } from "@/content";
import { useMotion, useScrub } from "@/lib/scroll";
import type { Tower } from "@/three/tower";

/** A tower goes from drawing to finished building while the page scrolls, then hands over to the form. */
export function Rising({ locale }: { locale: Locale }) {
  const { rising, ui } = SITE[locale];
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const tower = useRef<Tower | null>(null);
  const place = useRef(0);
  const on = useMotion();
  const [step, setStep] = useState(2);
  const [state, setState] = useState<"waiting" | "ready" | "failed">("waiting");

  useEffect(() => {
    let live = true;
    const cleanup: (() => void)[] = [];
    const start = async () => {
      try {
        const { createTower } = await import("@/three/tower");
        if (!live || !canvas.current || !stage.current) return;
        const model = createTower(canvas.current, { rtl: locale === "ar", still: !on });
        tower.current = model;
        const size = () => { if (stage.current) model.resize(stage.current.clientWidth, stage.current.clientHeight, window.innerWidth >= 1024); };
        const sizes = new ResizeObserver(size); sizes.observe(stage.current);
        const seen = new IntersectionObserver(([e]) => model.setVisible(e!.isIntersecting)); seen.observe(stage.current);
        cleanup.push(() => sizes.disconnect(), () => seen.disconnect(), () => { model.dispose(); tower.current = null; });
        size(); model.seek(on ? place.current : 1); setState("ready");
      } catch { if (live) setState("failed"); }
    };
    // The model loads only when the visitor gets near it.
    const near = new IntersectionObserver(([e]) => { if (e!.isIntersecting) { near.disconnect(); void start(); } }, { rootMargin: "120% 0px" });
    near.observe(section.current!);
    return () => { live = false; near.disconnect(); cleanup.forEach((f) => f()); };
  }, [locale, on]);

  useScrub(section, on, (p) => { place.current = p; tower.current?.seek(p); setStep(p < 0.2 ? 0 : p < 0.74 ? 1 : 2); });

  return (
    <section ref={section} className="on-navy relative bg-navy text-ivory pin:h-[300svh] lg:pin:h-[480svh]">
      <div className="relative overflow-hidden pin:sticky pin:top-0 pin:h-[100svh] lg:min-h-[44rem] lg:pin:min-h-0">
        <div ref={stage} aria-hidden className={`pointer-events-none relative h-[26rem] pin:absolute pin:inset-x-0 pin:top-16 pin:h-[62%] lg:!absolute lg:!inset-0 lg:!h-full ${state === "failed" ? "hidden" : ""}`}>
          <canvas ref={canvas} className={`block size-full transition-opacity duration-700 ${state === "ready" ? "opacity-100" : "opacity-0"}`} />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy to-transparent lg:h-28" />
        </div>
        <div className="wrap wrap-wide relative flex flex-col justify-end pb-16 pin:h-full pin:pb-8 lg:justify-center lg:py-20 lg:pin:pb-0 lg:pin:pt-16">
          <div className="grid lg:max-w-[25rem] xl:max-w-[34rem]">
            {rising.lines.map((line, i) => <p key={line} className={`font-display text-[2.5rem] font-medium leading-[1.08] text-balance tracking-[-0.018em] sm:text-6xl lg:text-[3.5rem] xl:text-[5rem] rtl:!leading-[1.3] rtl:!tracking-normal ${on ? `[grid-area:1/1] self-end transition-[opacity,translate] duration-500 lg:self-center ${step === i ? "" : `opacity-0 ${i < step ? "-translate-y-6" : "translate-y-6"}`}` : "mt-3"}`}>{line}</p>)}
          </div>
          <a href="#waitlist" className={`btn btn-gold mt-7 self-start transition-opacity duration-500 lg:mt-10 ${on && step !== 2 ? "pointer-events-none opacity-0 focus-visible:opacity-100" : ""}`}>{ui.join}</a>
        </div>
      </div>
    </section>
  );
}
