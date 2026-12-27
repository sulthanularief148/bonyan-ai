"use client";
import { ChevronDown } from "lucide-react";
import { useRef } from "react";
import { SITE, type Locale } from "@/content";
import { beat, part, smooth, useMotion, useScrub } from "@/lib/scroll";
import { mirror, Still, useFilm } from "./Film";
import { HeroJoin } from "./HeroJoin";

/** When each problem is on screen. The film runs backwards, so the last problem of a project comes first. */
const WHEN: [number, number, number, number][] = [[0.17, 0.22, 0.34, 0.39], [0.42, 0.47, 0.58, 0.63], [0.66, 0.71, 0.81, 0.86]];
/** Without scripts the texts stand one below the other. */
const NO_SCRIPT = "#top{height:auto!important}#top .hold{position:relative!important}#top .layer{position:relative!important;padding-block:0!important}#top .beat{opacity:1!important;position:relative!important;transform:none!important}#top .beats{position:relative!important;height:auto!important;display:block!important}";

/** The first screen and the three problems, told over the film: the finished tower comes apart until only the drawing is left. */
export function Opening({ locale }: { locale: Locale }) {
  const { hero, problems, turn } = SITE[locale];
  const section = useRef<HTMLElement>(null);
  const first = useRef<HTMLDivElement>(null);
  const last = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLElement | null)[]>([]);
  const on = useMotion();
  const { canvas, show, ready } = useFilm(on);
  const order = [2, 1, 0].map((i) => problems.items[i]!);

  useScrub(section, on, (p) => {
    show(1 - smooth(part(p, 0.05, 0.93)) * 0.35 - part(p, 0.05, 0.93) * 0.65);
    beat(first.current, p, 0, 0, 0.07, 0.14);
    WHEN.forEach((w, i) => beat(items.current[i] ?? null, p, ...w));
    beat(last.current, p, 0.89, 0.95, 1, 1);
  });

  const place = "beats mx-auto flex h-full flex-col justify-end pb-28 lg:justify-center lg:pb-0 lg:pt-16";
  return (
    <section ref={section} id="top" className="night relative -mt-16 pin:h-[380svh] lg:pin:h-[520svh] xl:-mt-[4.5rem]">
      <noscript><style>{NO_SCRIPT}</style></noscript>
      <p className="sr-only">{hero.model}</p>
      <div className="hold pin:sticky pin:top-0 pin:h-[100lvh] pin:overflow-hidden">
        <div aria-hidden className="grain absolute inset-x-0 top-0 h-[100lvh] overflow-hidden">
          <div className="breathe absolute inset-0">
            <div className={`absolute inset-0 ${mirror(locale)}`}>
              <Still eager />
              <canvas ref={canvas} style={{ opacity: 0 }} className={`absolute inset-0 size-full ${ready ? "" : "invisible"}`} />
            </div>
          </div>
          <div className="scrim absolute inset-0" />
        </div>

        <div className="layer relative min-h-[100svh] pin:absolute pin:inset-x-0 pin:top-0 pin:h-[100svh] pin:min-h-0">
          <div ref={first} className="beat beat-first min-h-[100svh] pin:absolute pin:inset-0">
            <div className={`${place} wrap min-h-[100svh]`}>
              <div className="max-w-[46rem] pt-24 pin:pt-0">
                <h1 className="huge lg:!text-[clamp(3.25rem,min(5.5vw,10.5vh),6.25rem)]">{hero.lines.map((line) => <span key={line} className="block lg:whitespace-nowrap">{line}</span>)}</h1>
                <p className="mt-4 max-w-[34rem] text-[0.9375rem] leading-normal text-soft sm:text-lg lg:mt-7 lg:text-xl"><strong className="font-semibold text-accent-ink">{hero.soon}. </strong>{hero.text}</p>
                <HeroJoin locale={locale} />
              </div>
            </div>
          </div>
        </div>
        <div className="layer relative bg-ground py-16 pin:absolute pin:inset-x-0 pin:top-0 pin:h-[100svh] pin:bg-transparent pin:py-0">
          <h2 className="wrap big pin:sr-only">{problems.title}</h2>
          {order.map((x, i) => (
            <article key={x.title} ref={(el) => { items.current[i] = el; }} className="beat relative pin:pointer-events-none pin:absolute pin:inset-0">
              <div className={`${place} wrap pt-12 pin:pt-0`}>
                <div className="max-w-[40rem]">
                  <h3 className="big">{x.title}</h3>
                  <p className="mt-4 max-w-[32rem] text-soft lg:mt-6 lg:text-xl">{x.text}</p>
                  <p className="mt-5 max-w-[32rem] rounded-control border border-accent/40 bg-[#0a111d]/72 p-4 lg:bg-[#0a111d]/55 lg:backdrop-blur-md lg:mt-8 lg:p-5 lg:text-lg"><strong className="block font-semibold text-accent-ink">{problems.answer}</strong>{x.fix}</p>
                </div>
              </div>
            </article>
          ))}
          <div ref={last} className="beat relative pin:pointer-events-none pin:absolute pin:inset-0">
            <div className={`${place} wrap pt-12 pin:pt-0`}><div className="max-w-[48rem]"><h2 className="huge">{turn.title}</h2><p className="mt-4 text-lg text-soft lg:mt-6 lg:text-2xl">{turn.text}</p></div></div>
          </div>
        </div>
      </div>
      <ChevronDown aria-hidden size={28} className="absolute bottom-6 start-1/2 hidden -translate-x-1/2 animate-bounce text-accent lg:block [top:calc(100svh-4rem)] motion-reduce:hidden" />
    </section>
  );
}
