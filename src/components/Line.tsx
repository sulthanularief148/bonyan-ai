"use client";
import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SITE, type Locale } from "@/content";
import { useMotion } from "@/lib/scroll";
import type { Line as Model } from "@/three/line";

/** Without scripts there is no 3D, so the parts stand one below the other with their pictures. */
const NO_SCRIPT = "#how .stage{display:none!important}#how .walk{margin-top:0!important;padding-top:0!important}#how .station{min-height:0!important}#how .station>div{position:static!important;height:auto!important;display:block!important;padding-block:2.5rem!important}#how .still{display:block!important;margin-bottom:1.5rem!important}";

/**
 * How it works: the scroll walks along one gold line with four 3D stations.
 * With reduced motion, a low window or no scripts, each part shows a picture of its station instead.
 */
export function Line({ locale }: { locale: Locale }) {
  const { line } = SITE[locale];
  const walk = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const tag = useRef<HTMLDivElement>(null);
  const on = useMotion();
  const [state, setState] = useState<"waiting" | "ready" | "failed">("waiting");
  const [now, setNow] = useState({ station: 0, done: false });

  useEffect(() => {
    const root = walk.current;
    if (!on || !root) return;
    let live = true;
    const cleanup: (() => void)[] = [];
    const place = () => { const r = root.getBoundingClientRect(); return -r.top / Math.max(1, root.querySelector<HTMLElement>(".station")!.offsetHeight); };
    const start = async () => {
      try {
        const { createLine } = await import("@/three/line");
        if (!live || !canvas.current || !stage.current) return;
        const model: Model = createLine(canvas.current, {
          rtl: locale === "ar",
          onFrame: ({ station, near, done, x, y }) => {
            setNow((old) => (old.station === station && old.done === done ? old : { station, done }));
            const [el, box] = [tag.current, stage.current];
            if (!el || !box) return;
            const half = el.offsetWidth / 2; const wide = window.innerWidth >= 1024; const text = wide ? box.clientWidth * 0.42 : 0;
            const [from, to] = locale === "ar" ? [0, box.clientWidth - text] : [text, box.clientWidth];
            const left = Math.min(to - half - 12, Math.max(from + half + 12, x));
            el.style.transform = `translate(${left - half}px, ${Math.max(wide ? 88 : 8, y - el.offsetHeight - 10)}px)`;
            el.style.opacity = String(near);
          },
        });
        cleanup.push(() => model.dispose());
        const seek = () => model.seek(place());
        const size = () => { const b = stage.current; if (b) { model.resize(b.clientWidth, b.clientHeight, window.innerWidth >= 1024); seek(); } };
        const sizes = new ResizeObserver(size); sizes.observe(stage.current);
        const seen = new IntersectionObserver(([e]) => model.setVisible(e!.isIntersecting)); seen.observe(root);
        window.addEventListener("scroll", seek, { passive: true });
        cleanup.push(() => sizes.disconnect(), () => seen.disconnect(), () => window.removeEventListener("scroll", seek));
        size(); setState("ready");
      } catch { if (live) setState("failed"); }
    };
    const near = new IntersectionObserver(([e]) => { if (e!.isIntersecting) { near.disconnect(); void start(); } }, { rootMargin: "120% 0px" });
    near.observe(root);
    // Without WebGL the pictures still follow the scroll.
    const follow = () => setNow((old) => { const station = Math.min(3, Math.max(0, Math.round(place() - 0.27))); return old.station === station ? old : { station, done: true }; });
    if (state === "failed") { window.addEventListener("scroll", follow, { passive: true }); cleanup.push(() => window.removeEventListener("scroll", follow)); near.disconnect(); follow(); }
    return () => { live = false; near.disconnect(); cleanup.forEach((f) => f()); };
  }, [locale, on, line.stations.length, state === "failed"]); // eslint-disable-line react-hooks/exhaustive-deps

  const current = line.stations[now.station]!;
  return (
    <section id="how" className="staged scroll-mt-0 bg-ivory-deep">
      <div className="wrap wrap-wide pt-14 lg:pt-32">
        <h2 className="max-w-[14ch] text-[2.75rem] leading-[1.06] sm:text-6xl lg:text-[clamp(4rem,6.4vw,6.5rem)] rtl:max-w-none rtl:!leading-[1.35]">{line.title}</h2>
        <ol className="mt-8 grid gap-x-10 gap-y-5 border-t-2 border-gold pt-6 lg:pt-8 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {line.steps.map((s, i) => <li key={s.title} className="flex gap-4"><span aria-hidden className="font-display text-2xl leading-tight text-gold-deep">{i + 1}</span><div><h3 className="text-xl">{s.title}</h3><p className="mt-1.5 text-slate">{s.text}</p></div></li>)}
        </ol>
        <p className="mt-6 text-slate lg:mt-10">{line.note}</p>
      </div>
      <noscript><style>{NO_SCRIPT}</style></noscript>
      <div ref={walk} className="relative">
        <div aria-hidden className="stage pointer-events-none sticky top-0 hidden h-[100svh] stack:z-10 pin:block">
          <div ref={stage} className="absolute inset-x-0 top-16 h-(--stage) overflow-hidden bg-ivory-deep lg:top-0 lg:h-full">
            <canvas ref={canvas} className={`block size-full transition-opacity duration-500 ${state === "ready" ? "opacity-100" : "opacity-0"}`} />
            {state === "failed" && <img src={`/model/line-${current.id}.webp`} alt="" className="absolute inset-y-0 end-0 h-full w-full object-contain lg:w-[58%]" />}
            <div className="absolute inset-y-0 start-0 hidden w-[46%] bg-gradient-to-r from-ivory-deep from-78% to-transparent lg:block rtl:bg-gradient-to-l" />
            <div ref={tag} className={`absolute left-0 top-0 whitespace-nowrap rounded-sheet bg-navy px-3.5 py-2 text-ivory opacity-0 shadow-[0_8px_26px_rgb(15_27_45/0.28)] ${state === "ready" ? "" : "hidden"}`} dir={locale === "ar" ? "rtl" : "ltr"}>
              <p className="text-[0.8125rem] leading-snug text-mist">{current.tag[0]}</p>
              <p className={`text-[0.9375rem] font-semibold leading-snug ${now.done ? "text-gold-bright" : ""}`}>{now.done ? current.tag[2] : current.tag[1]}</p>
            </div>
          </div>
        </div>
        <div className="walk relative pin:-mt-[100svh] stack:pin:pt-[calc(4rem+var(--stage))]">
          {line.stations.map((s) => (
            <div key={s.id} id={s.id} className="station pin:min-h-[200svh] stack:pin:!min-h-[100svh]">
              <div className="wrap wrap-wide py-10 lg:grid lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-16 lg:pin:flex lg:pin:items-stretch lg:pin:gap-0 pin:sticky pin:top-0 pin:flex pin:h-[100svh] pin:flex-col pin:justify-center pin:pb-0 pin:pt-0 stack:pin:!top-[calc(4rem+var(--stage))] stack:pin:!h-[calc(100svh-4rem-var(--stage))] lg:pin:justify-center lg:pin:pb-0 lg:pin:pt-16">
                <img src={`/model/line-${s.id}.webp`} alt={s.alt} width={1200} height={760} loading="lazy" className="still mb-6 h-auto w-full max-w-3xl lg:mb-0 pin:hidden" />
                <article className="max-w-[34rem] lg:max-w-[25rem] xl:max-w-[33rem]">
                  <h3 className="text-[1.75rem] leading-[1.14] short:text-2xl sm:text-4xl lg:text-[2.5rem] xl:text-[3.25rem] rtl:!leading-[1.35]">{s.title}</h3>
                  <p className="mt-3 text-slate short:mt-2 short:text-[0.9375rem] short:leading-snug lg:mt-6 lg:text-lg">{s.text}</p>
                  <ul className="mt-3 grid gap-0.5 font-semibold short:mt-2 short:gap-0 short:text-[0.9375rem] lg:mt-6 lg:gap-2.5">{s.points.map((x) => <li key={x} className="flex items-start gap-2.5"><Check size={20} strokeWidth={2.6} aria-hidden className="mt-1 shrink-0 text-gold-deep" />{x}</li>)}</ul>
                </article>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
