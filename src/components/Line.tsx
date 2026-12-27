"use client";
import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SITE, type Locale } from "@/content";
import { beat, useMotion, useScrub } from "@/lib/scroll";
import { useTheme } from "@/lib/theme";
import type { Line as Model } from "@/three/line";

const NO_SCRIPT = "#how .walk{height:auto!important}#how .hold{position:static!important;height:auto!important}#how .stage{display:none!important}#how .beat{opacity:1!important;position:static!important}#how .beat>div{height:auto!important;padding-block:2rem!important}#how .still{display:block!important}#how .rail{position:static!important;padding-block:2rem!important}";
/** Scroll through the walk, in stations. Each station rests, then the camera walks to the next one. */
const LENGTH = 3.5;

/**
 * How it works: the camera walks along one gold line with four 3D stations.
 * With reduced motion, a low window or no scripts, each part shows a picture of its station instead.
 */
export function Line({ locale }: { locale: Locale }) {
  const { line } = SITE[locale];
  const walk = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const tag = useRef<HTMLDivElement>(null);
  const texts = useRef<(HTMLElement | null)[]>([]);
  const rail = useRef<HTMLOListElement>(null);
  const model = useRef<Model | null>(null);
  const place = useRef(0);
  const on = useMotion();
  const theme = useTheme();
  const [state, setState] = useState<"waiting" | "ready" | "failed">("waiting");
  const [now, setNow] = useState({ station: 0, done: false });
  const [step, setStep] = useState(0);
  const failed = state === "failed";

  useEffect(() => {
    const root = walk.current;
    if (!on || !root) return;
    let live = true;
    const cleanup: (() => void)[] = [];
    const start = async () => {
      try {
        const { createLine } = await import("@/three/line");
        if (!live || !canvas.current || !stage.current) return;
        const made: Model = createLine(canvas.current, {
          rtl: locale === "ar", dark: theme === "dark",
          onFrame: ({ station, near, done, x, y }) => {
            setNow((old) => (old.station === station && old.done === done ? old : { station, done }));
            const [el, box] = [tag.current, stage.current];
            if (!el || !box) return;
            const half = el.offsetWidth / 2; const wide = window.innerWidth >= 1024; const text = wide ? box.clientWidth * 0.42 : 0;
            const [from, to] = locale === "ar" ? [0, box.clientWidth - text] : [text, box.clientWidth];
            const left = Math.min(to - half - 12, Math.max(from + half + 12, x));
            el.style.transform = `translate(${left - half}px, ${Math.max(wide ? 100 : 84, y - el.offsetHeight - 10)}px)`;
            el.style.opacity = String(near);
          },
        });
        model.current = made;
        const size = () => { const b = stage.current; if (b) made.resize(b.clientWidth, b.clientHeight, window.innerWidth >= 1024); };
        const sizes = new ResizeObserver(size); sizes.observe(stage.current);
        const seen = new IntersectionObserver(([e]) => made.setVisible(e!.isIntersecting)); seen.observe(root);
        cleanup.push(() => sizes.disconnect(), () => seen.disconnect(), () => { made.dispose(); model.current = null; });
        size(); made.seek(place.current); setState("ready");
      } catch { if (live) setState("failed"); }
    };
    const near = new IntersectionObserver(([e]) => { if (e!.isIntersecting) { near.disconnect(); void start(); } }, { rootMargin: "120% 0px" });
    near.observe(root);
    return () => { live = false; near.disconnect(); cleanup.forEach((f) => f()); };
  }, [locale, on, theme]);

  useScrub(walk, on, (scroll) => {
    const p = scroll * LENGTH;
    place.current = p;
    model.current?.seek(p);
    line.stations.forEach((_, i) => beat(texts.current[i] ?? null, p, i ? i - 0.2 : 0, i, i < 3 ? i + 0.56 : 4, i < 3 ? i + 0.76 : 4));
    // The first station covers two steps, the last two stations share the fourth step.
    rail.current?.style.setProperty("--p", String(Math.min(1, p < 0.8 ? p * 0.625 : p < 1.8 ? 0.5 + (p - 0.8) * 0.25 : 0.75 + (p - 1.8) * 0.17)));
    setStep(p < 0.3 ? 0 : p < 0.8 ? 1 : p < 1.8 ? 2 : 3);
    // Without WebGL the pictures still follow the scroll.
    if (failed) setNow((old) => { const station = Math.min(3, Math.round(p - 0.27)); return old.station === station ? old : { station, done: true }; });
  });

  const current = line.stations[now.station]!;
  return (
    <section id="how" className="relative bg-ground">
      <div className="wrap grid gap-5 pt-20 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:gap-16 lg:pt-40">
        <h2 className="huge">{line.title}</h2>
        <p className="max-w-md text-soft lg:pb-3 lg:text-lg">{line.note}</p>
      </div>
      <noscript><style>{NO_SCRIPT}</style></noscript>
      <div ref={walk} className="walk relative pin:h-[480svh] lg:pin:h-[620svh]">
        <div className="hold pin:sticky pin:top-0 pin:h-[100svh] pin:overflow-hidden">
          <div ref={stage} aria-hidden className="stage absolute inset-0 hidden pin:block">
            <canvas ref={canvas} className={`block size-full transition-opacity duration-500 ${state === "ready" ? "opacity-100" : "opacity-0"}`} />
            {failed && <img src={`/model/line-${current.id}.webp`} alt="" className="absolute end-0 top-16 h-[48%] w-full object-contain lg:top-0 lg:h-full lg:w-[58%]" />}
            <div className="absolute inset-x-0 bottom-0 h-[50%] bg-gradient-to-t from-ground from-60% to-transparent lg:inset-y-0 lg:end-auto lg:h-full lg:w-[44%] lg:bg-gradient-to-r lg:from-80% lg:rtl:bg-gradient-to-l" />
            <div ref={tag} className={`absolute left-0 top-0 whitespace-nowrap rounded-xl bg-navy px-3.5 py-2 text-[#f6f2e9] opacity-0 shadow-[0_8px_26px_rgb(0_0_0/0.35)] dark:bg-[#fffdf8] dark:text-navy ${state === "ready" ? "" : "hidden"}`} dir={locale === "ar" ? "rtl" : "ltr"}>
              <p className="text-[0.8125rem] leading-snug opacity-75">{current.tag[0]}</p>
              <p className={`text-[0.9375rem] font-semibold leading-snug ${now.done ? "text-gold-bright dark:text-[#1a6a4f]" : ""}`}>{now.done ? current.tag[2] : current.tag[1]}</p>
            </div>
          </div>
          {line.stations.map((s, i) => (
            <article key={s.id} ref={(el) => { texts.current[i] = el; }} className="beat relative pin:pointer-events-none pin:absolute pin:inset-0">
              <div className="wrap flex h-full flex-col justify-end py-10 pin:pb-32 pin:pt-0 lg:pin:justify-center lg:pin:pb-20 lg:pin:pt-16">
                <img src={`/model/line-${s.id}.webp`} alt={s.alt} width={1200} height={760} loading="lazy" className="still mb-6 h-auto w-full max-w-3xl pin:hidden" />
                <div className="max-w-[34rem] lg:max-w-[38%]">
                  <h3 className="text-[1.75rem] sm:text-4xl lg:text-[clamp(2.5rem,3.5vw,3.75rem)] lg:leading-[1.08] rtl:!leading-[1.34]">{s.title}</h3>
                  <p className="mt-2.5 text-[0.9375rem] leading-normal text-soft sm:text-base lg:mt-6 lg:text-lg">{s.text}</p>
                  <ul className="mt-3 grid gap-1 pin:max-lg:[@media(max-height:700px)]:hidden text-[0.9375rem] font-semibold sm:text-base lg:mt-7 lg:gap-3 lg:text-lg">{s.points.map((x) => <li key={x} className="flex items-start gap-2.5"><Check size={20} strokeWidth={2.6} aria-hidden className="mt-0.5 shrink-0 text-accent-ink lg:mt-1" />{x}</li>)}</ul>
                </div>
              </div>
            </article>
          ))}
          <div className="rail wrap static py-10 pin:absolute pin:inset-x-0 pin:bottom-[6.25rem] pin:py-0 lg:pin:bottom-8">
            <ol ref={rail} aria-hidden={on} className="relative grid gap-x-6 gap-y-4 lg:pin:me-36 pin:grid-cols-4 pin:gap-x-2 pin:border-t-2 pin:border-edge lg:pin:gap-x-8" style={{ "--p": 0 } as React.CSSProperties}>
              <span aria-hidden className="absolute inset-x-0 -top-0.5 hidden h-0.5 origin-left scale-x-(--p) bg-accent pin:block rtl:origin-right" />
              {line.steps.map((s, i) => <li key={s.title} className={`transition-opacity duration-300 lg:pt-4 pin:max-lg:hidden ${on && step !== i ? "opacity-70" : ""}`}><p className="font-display text-lg font-medium">{i + 1}. {s.title}</p><p className="text-[0.9375rem] text-soft">{s.text}</p></li>)}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
