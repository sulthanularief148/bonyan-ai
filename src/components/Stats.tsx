"use client";

import { useEffect, useCallback, useState } from "react";

const stats = [
  { value: 500, suffix: "+", label: "Early access signups" },
  { value: 12, suffix: "", label: "Saudi cities represented" },
  { value: 30, suffix: "s", label: "Average audit time" },
  { value: 98, suffix: "%", label: "Code accuracy rate" },
];

function useInView(margin = "0px") {
  const [inView, setInView] = useState(false);
  const ref = useCallback(
    (el: HTMLElement | null) => {
      if (!el || inView) return;
      const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } }, { rootMargin: margin });
      obs.observe(el);
    },
    [margin, inView]
  );
  return { ref, inView };
}

function Counter({ target, suffix, run }: { target: number; suffix: string; run: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return;
    let start = 0, raf = 0;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / 1800, 1);
      setN(Math.floor((1 - Math.pow(1 - p, 4)) * target));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, target]);
  return <>{n}{suffix}</>;
}

export default function Stats() {
  const { ref, inView } = useInView("-60px");
  return (
    <section className="relative py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1240px] 2xl:max-w-[1360px] px-5 md:px-8">
        <div ref={ref} className={`grid grid-cols-2 overflow-hidden rounded-[24px] border border-line bg-white/70 backdrop-blur lg:grid-cols-4 ${inView ? "stagger-visible" : ""}`}>
          {stats.map((s, i) => (
            <div key={s.label} className={`stagger-item relative flex flex-col gap-1.5 px-4 py-6 sm:gap-2 sm:px-8 sm:py-10 ${i % 2 ? "border-l border-line" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
              <span className="font-head text-[clamp(32px,6vw,60px)] font-semibold leading-none tracking-tight text-navy">
                <Counter target={s.value} suffix={s.suffix} run={inView} />
              </span>
              <span className="flex items-center gap-2 text-[12.5px] font-medium text-text2 sm:text-[14px]"><span className="h-px w-5 bg-gold" />{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
