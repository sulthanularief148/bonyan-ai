"use client";
import { useEffect, useRef, useState } from "react";
import { SITE, type Locale } from "@/content";
import { beat, useMotion, useScrub } from "@/lib/scroll";
import type { Anchor, Frame, Model } from "@/three/model";

/** Where the model stands at each point of the scroll. */
const TIMING: [scroll: number, p: number][] = [[0, 0.2], [0.1, 1], [0.3, 1.12], [0.42, 1.34], [0.64, 1.66], [0.76, 2], [0.95, 2.8], [1, 2.8]];
/** When each text comes and goes. */
const WHEN: [number, number, number, number][] = [[0.02, 0.07, 0.28, 0.34], [0.37, 0.43, 0.63, 0.69], [0.72, 0.78, 1, 1]];
function modelAt(scroll: number) {
  const i = Math.max(1, TIMING.findIndex(([s]) => s >= scroll));
  const [[s1, p1], [s2, p2]] = [TIMING[i - 1]!, TIMING[i]!];
  return p1 + ((p2 - p1) * (scroll - s1)) / (s2 - s1);
}
/** Without scripts the picture stands above the three texts. */
const NO_SCRIPT = "#story{height:auto!important}#story .hold{position:relative!important;height:auto!important}#story .stage{position:relative!important;height:60vh!important}#story .beat{opacity:1!important;position:relative!important}#story .beat>div{height:auto!important;padding-block:2rem!important}#story .fallback{display:block!important}";

/** The three points the client wants to show, on one hotel that starts as a drawing: audit, code and payment. */
export function Story({ locale }: { locale: Locale }) {
  const { story, labels } = SITE[locale];
  const on = useMotion();
  const texts = useRef<(HTMLElement | null)[]>([]);
  const model = useRef<Model | null>(null);
  const place = useRef(0.2);
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const tags = useRef<Partial<Record<Anchor, HTMLDivElement | null>>>({});
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  // Which step of each label to show. Changes a few times during the scroll, so React handles it.
  const [facts, setFacts] = useState({ exit: false, ramp: false, wc: false, scanned: 0 });

  useEffect(() => {
    if (!on) return;
    let live = true;
    const cleanup: (() => void)[] = [];
    const onFrame = ({ p, anchors, scanned }: Frame) => {
      const box = stage.current;
      if (!box) return;
      const between = (a: number, b: number) => p > a && p < b;
      const visible: Record<Anchor, boolean> = { exit: between(0.92, 1.72), ramp: between(0.92, 1.72), wc: between(0.92, 1.72), delivery: between(1.95, 9) };
      for (const id of Object.keys(anchors) as Anchor[]) {
        const tag = tags.current[id];
        if (!tag) continue;
        const half = tag.offsetWidth / 2;
        // On wide screens the labels stay on the model's half, away from the text.
        const text = window.innerWidth >= 1024 ? box.clientWidth * 0.42 : 0;
        const [from, to] = locale === "ar" ? [0, box.clientWidth - text] : [text, box.clientWidth];
        const x = Math.min(to - half - 12, Math.max(from + half + 12, anchors[id].x));
        // The stair and the washroom are close together, so the stair label hangs below its pin.
        const top = text ? 100 : 84;
        const y = id === "ramp" ? anchors[id].y + tag.offsetHeight + 46 : Math.max(tag.offsetHeight + top, anchors[id].y - 16);
        tag.style.transform = `translate(${x - half}px, ${y - tag.offsetHeight}px)`;
        tag.style.opacity = visible[id] ? "1" : "0";
      }
      const next = { exit: p > 1.4, ramp: p > 1.48, wc: p > 1.56, scanned };
      setFacts((old) => (Object.keys(next).every((k) => old[k as keyof typeof old] === next[k as keyof typeof next]) ? old : next));
    };
    const start = async () => {
      try {
        const { createModel } = await import("@/three/model");
        if (!live || !canvas.current || !stage.current || !section.current) return;
        const made = createModel(canvas.current, { rtl: locale === "ar", still: false, onFrame });
        model.current = made;
        const size = () => { const b = stage.current; if (b) made.resize(b.clientWidth, b.clientHeight, window.innerWidth >= 1024); };
        const sizes = new ResizeObserver(size); sizes.observe(stage.current);
        const seen = new IntersectionObserver(([e]) => made.setVisible(e!.isIntersecting)); seen.observe(section.current);
        cleanup.push(() => sizes.disconnect(), () => seen.disconnect(), () => { made.dispose(); model.current = null; });
        size(); made.seek(place.current); setState("ready");
      } catch { if (live) setState("failed"); }
    };
    // The model loads when the visitor gets near it.
    const near = new IntersectionObserver(([e]) => { if (e!.isIntersecting) { near.disconnect(); void start(); } }, { rootMargin: "120% 0px" });
    near.observe(section.current!);
    return () => { live = false; near.disconnect(); cleanup.forEach((f) => f()); };
  }, [locale, on]);

  useScrub(section, on, (scroll) => {
    place.current = modelAt(scroll);
    model.current?.seek(place.current);
    WHEN.forEach((w, i) => beat(texts.current[i] ?? null, scroll, ...w));
  });

  const tag = (id: Anchor, title: string, text: string, done: boolean, extra = "") => (
    <div ref={(el) => { tags.current[id] = el; }} className={`absolute left-0 top-0 whitespace-nowrap rounded-xl bg-[#fffdf8] px-3 py-1.5 text-navy opacity-0 shadow-[0_6px_24px_rgb(0_0_0/0.35)] transition-opacity duration-300 ${extra}`} dir={locale === "ar" ? "rtl" : "ltr"}>
      <p className="text-[0.8125rem] leading-snug text-[#4d586a]">{title}</p>
      <p className={`text-[0.9375rem] font-semibold leading-snug ${done ? "text-[#1a6a4f]" : ""}`}>{text}</p>
    </div>
  );

  return (
    <section ref={section} id="story" className="night relative pin:h-[400svh]">
      <noscript><style>{NO_SCRIPT}</style></noscript>
      <div className="hold pin:sticky pin:top-0 pin:h-[100svh] pin:overflow-hidden">
        <div ref={stage} aria-hidden className="stage grain relative h-[56svh] overflow-hidden bg-[radial-gradient(120%_70%_at_50%_30%,#1d2f4d,#0a111d_72%)] pin:absolute pin:inset-0 pin:h-full lg:bg-[radial-gradient(70%_80%_at_72%_46%,#1d2f4d,#0a111d_78%)] lg:rtl:bg-[radial-gradient(70%_80%_at_28%_46%,#1d2f4d,#0a111d_78%)]">
          <canvas ref={canvas} className={`block size-full transition-opacity duration-500 ${state === "ready" && on ? "opacity-100" : "opacity-0"}`} />
          <img src={`/model/hotel-${locale}.webp`} alt="" loading="lazy" className={`fallback absolute inset-0 size-full object-cover pin:object-contain pin:object-top ${on && state !== "failed" ? "hidden" : ""}`} />
          <div className="absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-ground from-35% via-ground/75 via-65% to-transparent lg:h-28 lg:from-0%" />
          <div dir="ltr" className={on ? "" : "hidden"}>
            {tag("exit", labels.exit[0], facts.exit ? labels.exit[2] : labels.exit[1], facts.exit)}
            {tag("ramp", labels.ramp[0], facts.ramp ? labels.ramp[2] : labels.ramp[1], facts.ramp, "hidden lg:block")}
            {tag("wc", labels.wc[0], facts.wc ? labels.wc[2] : labels.wc[1], facts.wc, "hidden lg:block")}
            {tag("delivery", `\u2066${facts.scanned} / 8\u2069`, facts.scanned === 8 ? labels.delivery[1] : labels.delivery[0], facts.scanned === 8)}
          </div>
        </div>
        {story.map((chapter, i) => (
          <article key={chapter.id} ref={(el) => { texts.current[i] = el; }} className="beat relative pin:pointer-events-none pin:absolute pin:inset-0">
            <div className="wrap flex h-full flex-col justify-end py-8 pin:pb-28 pin:pt-0 lg:pin:justify-center lg:pin:pb-0 lg:pin:pt-16">
              <div className="lg:max-w-[40%]">
                <h2 className="huge !leading-[1.06] lg:!text-[clamp(3rem,4.9vw,5.5rem)] rtl:!leading-[1.3]">{chapter.title}</h2>
                <p className="mt-3 max-w-[28rem] text-lg text-soft lg:mt-6 lg:text-2xl lg:leading-normal">{chapter.text}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
