import { SITE, type Locale } from "@/content";

/** What it checks, reads and speaks, then the three problems with their answers. */
export function Problems({ locale }: { locale: Locale }) {
  const { facts, problems } = SITE[locale];
  return (
    <section className="py-14 lg:py-32">
      <div className="wrap wrap-wide">
        <h2 className="max-w-3xl text-3xl lg:text-4xl">{facts.title}</h2>
        <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 md:mt-8 md:grid-cols-[1.4fr_1fr_1fr] md:gap-x-10">
          {facts.rows.map((r) => <div key={r.label} className="first:col-span-2 md:first:col-span-1"><dt className="text-slate">{r.label}</dt><dd className="mt-1 text-lg font-semibold lg:text-xl"><ul>{r.items.map((x) => <li key={x}>{x}</li>)}</ul></dd></div>)}
        </dl>
        <div className="mt-14 grid gap-3 lg:mt-32 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
          <h2 className="text-[2.125rem] leading-[1.12] sm:text-6xl lg:text-7xl rtl:!leading-[1.35]">{problems.title}</h2>
          <p className="max-w-md text-lg text-slate lg:text-xl">{problems.text}</p>
        </div>
        <div className="mt-8 lg:mt-20">
          {problems.items.map((x) => (
            <article key={x.title} className="grid border-t border-line-strong lg:grid-cols-[1.5fr_1fr] lg:gap-16">
              <div className="pb-4 pt-6 lg:py-11"><h3 className="text-2xl lg:text-4xl">{x.title}</h3><p className="mt-2 max-w-xl text-slate lg:mt-3 lg:text-lg">{x.text}</p></div>
              <div className="mb-6 border-s-4 border-gold bg-gold-pale/60 p-4 lg:mb-0 lg:p-8 lg:py-11"><p className="font-semibold text-gold-deep">{problems.answer}</p><p className="mt-1 lg:mt-1.5 lg:text-lg">{x.fix}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** A made-up project shown as one record sheet. The note under the title says that it is a sample. */
export function Sample({ locale }: { locale: Locale }) {
  const { sample } = SITE[locale];
  return (
    <section className="bg-ivory-deep pb-14 pt-6 lg:pb-32 lg:pt-10">
      <div className="wrap wrap-wide">
        <div className="bg-paper shadow-[0_24px_70px_rgb(58_45_20/0.14)]">
          <header className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3 border-b-4 border-gold p-5 sm:p-10">
            <h2 className="text-3xl lg:text-5xl">{sample.title}</h2>
            <p><strong className="block text-lg">{sample.name}</strong><span className="text-slate">{sample.note}</span></p>
          </header>
          <div className="grid gap-7 p-5 sm:p-10 lg:grid-cols-3 lg:gap-14">
            {sample.groups.map((g) => (
              <section key={g.title}><h3 className="text-xl">{g.title}</h3>
                <dl className="mt-3">{g.rows.map(([label, value]) => <div key={label} className="flex items-baseline justify-between gap-4 border-t border-line py-2"><dt className="text-slate">{label}</dt><dd className="text-end text-lg font-semibold tabular-nums">{value}</dd></div>)}</dl>
              </section>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Who({ locale }: { locale: Locale }) {
  const { who } = SITE[locale];
  return (
    <section id="who" className="wrap wrap-wide grid gap-7 py-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20 lg:py-36">
      <h2 className="text-[2.125rem] leading-[1.12] sm:text-6xl lg:sticky lg:top-32 lg:self-start lg:text-7xl rtl:!leading-[1.35]">{who.title}</h2>
      <dl>{who.items.map((x) => <div key={x.title} className="border-t border-line-strong py-4 last:border-b lg:py-9"><dt className="font-display text-xl font-medium lg:text-3xl">{x.title}</dt><dd className="mt-1 max-w-xl text-slate lg:mt-2 lg:text-lg">{x.text}</dd></div>)}</dl>
    </section>
  );
}
