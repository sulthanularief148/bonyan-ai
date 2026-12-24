"use client";
import { useEffect, useRef, useState } from "react";
import { href, SITE, type Locale } from "@/content";
import type { Anchor, Frame, Model } from "@/three/model";

/** Scroll position in screens, matched with the story position of the model. Follows .story-chapter in globals.css. */
const TIMING: [screens: number, p: number][] = [[0, 0], [0.12, 0.35], [1, 1], [1.8, 1.65], [2.8, 2], [3.6, 2.65], [4.6, 3], [5.4, 3.65], [6.4, 4], [7.2, 4.8]];
function storyAt(screens: number) {
  const i = Math.max(1, TIMING.findIndex(([s]) => s >= screens));
  if (screens >= TIMING.at(-1)![0]) return TIMING.at(-1)![1];
  const [[s1, p1], [s2, p2]] = [TIMING[i - 1]!, TIMING[i]!];
  return p1 + ((p2 - p1) * (Math.max(screens, s1) - s1)) / (s2 - s1);
}

export function Story({ locale }: { locale: Locale }) {
  const { ui, hero, story, labels } = SITE[locale];
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const tags = useRef<Partial<Record<Anchor, HTMLDivElement | null>>>({});
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  // Which step of each label to show. Changes a few times during the scroll, so React handles it.
  const [facts, setFacts] = useState({ exit: false, ramp: false, wc: false, lobby: false, scanned: 0 });

  useEffect(() => {
    let model: Model | null = null;
    let live = true;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanup: (() => void)[] = [];
    const onFrame = ({ p, anchors, scanned }: Frame) => {
      const box = stage.current;
      if (!box) return;
      const between = (a: number, b: number) => p > a && p < b;
      const visible: Record<Anchor, boolean> = { exit: between(0.92, 1.78), ramp: between(0.92, 1.78), wc: between(0.92, 1.78), lobby: between(1.92, 2.68), wardrobe: between(3.05, 3.68), delivery: between(3.95, 9) };
      for (const id of Object.keys(anchors) as Anchor[]) {
        const tag = tags.current[id];
        if (!tag) continue;
        const half = tag.offsetWidth / 2;
        // On wide screens the labels stay on the model's half, away from the text.
        const text = window.innerWidth >= 1024 ? box.clientWidth * 0.42 : 0;
        const [from, to] = locale === "ar" ? [0, box.clientWidth - text] : [text, box.clientWidth];
        const x = Math.min(to - half - 12, Math.max(from + half + 12, anchors[id].x));
        // The stair and the washroom are close together, so the stair label hangs below its pin.
        const y = id === "ramp" ? anchors[id].y + tag.offsetHeight + 46 : Math.max(tag.offsetHeight + 14, anchors[id].y - 16);
        tag.style.transform = `translate(${x - half}px, ${y - tag.offsetHeight}px)`;
        tag.style.opacity = visible[id] ? "1" : "0";
      }
      const next = { exit: p > 1.3, ramp: p > 1.42, wc: p > 1.54, lobby: p > 2.31, scanned };
      setFacts((old) => (Object.keys(next).every((k) => old[k as keyof typeof old] === next[k as keyof typeof next]) ? old : next));
    };
    const start = async () => {
      try {
        const { createModel } = await import("@/three/model");
        if (!live || !canvas.current || !stage.current || !section.current) return;
        model = createModel(canvas.current, { rtl: locale === "ar", still, onFrame });
        const resize = () => { const b = stage.current!; model!.resize(b.clientWidth, b.clientHeight, window.innerWidth >= 1024); };
        const scroll = () => {
          const chapter = section.current!.querySelector<HTMLElement>(".story-chapter");
          const unit = (chapter?.offsetHeight ?? window.innerHeight * 1.8) / 1.8;
          const p = storyAt(Math.max(0, -section.current!.getBoundingClientRect().top / unit));
          model!.seek(still ? (p < 0.7 ? 0 : Math.floor(p + 0.3) + 0.6) : p);
        };
        const sizes = new ResizeObserver(() => { resize(); scroll(); });
        sizes.observe(stage.current);
        const seen = new IntersectionObserver(([e]) => model!.setVisible(e!.isIntersecting));
        seen.observe(section.current);
        window.addEventListener("scroll", scroll, { passive: true });
        cleanup.push(() => sizes.disconnect(), () => seen.disconnect(), () => window.removeEventListener("scroll", scroll));
        resize(); scroll(); setState("ready");
      } catch { if (live) setState("failed"); }
    };
    void start();
    return () => { live = false; cleanup.forEach((f) => f()); model?.dispose(); };
  }, [locale]);

  const tag = (id: Anchor, title: string, text: string, done: boolean, extra = "") => (
    <div ref={(el) => { tags.current[id] = el; }} className={`absolute left-0 top-0 whitespace-nowrap rounded-sheet bg-paper px-3 py-1.5 text-navy opacity-0 shadow-[0_6px_24px_rgb(0_0_0/0.35)] transition-opacity duration-300 ${extra}`} dir={locale === "ar" ? "rtl" : "ltr"}>
      <p className="text-[0.8125rem] leading-snug text-slate">{title}</p>
      <p className={`text-[0.9375rem] font-semibold leading-snug ${done ? "text-pass" : ""}`}>{text}</p>
    </div>
  );

  return (
    <section ref={section} id="top" className="on-navy relative -mt-16 bg-navy text-ivory xl:-mt-[4.5rem]">
      <div className="story-stage pointer-events-none sticky top-0">
        <div ref={stage} aria-hidden className="absolute inset-x-0 top-16 h-[44%] overflow-hidden lg:top-0 lg:h-full">
          <canvas ref={canvas} className={`block size-full transition-opacity duration-500 ${state === "ready" ? "opacity-100" : "opacity-0"}`} />
          {state === "failed" && <img src={`/model/hotel-${locale}.webp`} alt="" className="absolute inset-0 size-full object-cover" />}
          <div className="absolute inset-y-0 start-0 hidden w-[48%] bg-gradient-to-r from-navy from-50% via-navy/70 via-75% to-transparent lg:block rtl:bg-gradient-to-l" />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy to-transparent lg:h-28" />
          <div dir="ltr">
            {tag("exit", labels.exit[0], facts.exit ? labels.exit[2] : labels.exit[1], facts.exit)}
            {tag("ramp", labels.ramp[0], facts.ramp ? labels.ramp[2] : labels.ramp[1], facts.ramp, "hidden lg:block")}
            {tag("wc", labels.wc[0], facts.wc ? labels.wc[2] : labels.wc[1], facts.wc, "hidden lg:block")}
            {tag("lobby", `${labels.lobby[0]}, ${labels.lobby[3]}`.replace(",", locale === "ar" ? "،" : ","), facts.lobby ? labels.lobby[2] : labels.lobby[1], facts.lobby)}
            {tag("wardrobe", labels.wardrobe[0], labels.wardrobe[1], false)}
            {tag("delivery", labels.delivery[0].replace("{n}", String(facts.scanned)), facts.scanned === 8 ? labels.delivery[2] : labels.delivery[1], facts.scanned === 8)}
          </div>
        </div>
      </div>
      <p className="sr-only">{hero.model}</p>

      <div className="story-stage relative -mt-[100vh] supports-[height:1svh]:-mt-[100svh]">
        <div className="wrap wrap-wide flex h-full flex-col justify-end pb-8 lg:justify-center lg:pb-0 lg:pt-20">
          <div className="max-w-[36rem]">
            <h1 className="text-[2.125rem] leading-[1.12] sm:text-5xl lg:text-[clamp(3rem,4.4vw,4.5rem)] lg:leading-[1.06] rtl:!leading-[1.3]">{hero.lines.map((line) => <span key={line} className="block sm:whitespace-nowrap">{line}</span>)}</h1>
            <p className="mt-4 max-w-[31rem] text-mist lg:mt-7 lg:max-w-[23.5rem] lg:text-lg xl:max-w-[31rem] xl:text-xl">{hero.text}</p>
            <div className="mt-6 flex flex-wrap gap-3 lg:mt-9"><a href="#waitlist" className="btn btn-gold">{ui.join}</a><a href="#check" className="btn btn-line">{hero.see}</a></div>
            <p className="mt-5 hidden text-sm text-mist sm:block lg:mt-10">{hero.note}</p>
          </div>
        </div>
      </div>

      {story.map((chapter) => (
        <div key={chapter.id} id={chapter.id} className="story-chapter relative scroll-mt-0">
          <div className="story-stage sticky top-0">
            <div className="wrap wrap-wide flex h-full flex-col justify-end pb-6 lg:justify-center lg:pb-0 lg:pt-16">
              <article className="max-w-[29rem] lg:max-w-[23.5rem] xl:max-w-[29rem]">
                <h2 className="text-[1.625rem] leading-[1.2] sm:text-4xl xl:text-[2.75rem]">{chapter.title}</h2>
                <p className="mt-3 text-mist lg:mt-5 lg:text-lg">{chapter.text}</p>
                <ul className="mt-5 hidden space-y-2 border-s-2 border-gold ps-4 [@media(min-height:700px)]:lg:block">{chapter.points.map((x) => <li key={x}>{x}</li>)}</ul>
                <a href={href(locale, chapter.slug)} className="link mt-4 inline-block py-1.5 font-semibold text-gold-bright lg:mt-6">{ui.learnMore}<span className="sr-only">: {chapter.title}</span></a>
              </article>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
