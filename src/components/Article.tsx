import { Fragment, type ReactNode } from "react";
import { byKind, CHECKED_ON, findPage, formatDate, href, SITE, type Locale, type Page } from "@/content";
import type { Block } from "@/content/types";
import { BRAND } from "@/lib/brand";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Questions } from "./Questions";

const anchor = (i: number) => `section-${i + 1}`;
const CONTACT = { en: (mail: string) => (mail ? `To use any of these rights, write to ${mail}.` : "To use any of these rights, reply to any message you get from us."), ar: (mail: string) => (mail ? `لاستخدام أي من هذه الحقوق راسلنا على ${mail}` : "لاستخدام أي من هذه الحقوق، رد على أي رسالة تصلك منا.") };

function Text({ children, locale }: { children: string; locale: Locale }): ReactNode {
  return children.replace("{contact}", CONTACT[locale](BRAND.email)).split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const found = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    return found ? <a key={i} href={href(locale, found[2])} className="link font-semibold">{found[1]}</a> : <Fragment key={i}>{part}</Fragment>;
  });
}

function Body({ blocks, locale }: { blocks: Block[]; locale: Locale }) {
  let n = -1;
  return blocks.map((b, i) => {
    if (typeof b === "string") return <p key={i} className="mt-4"><Text locale={locale}>{b}</Text></p>;
    if ("h" in b) { n++; return <h2 key={i} id={anchor(n)} className="mt-14 scroll-mt-28 text-[1.75rem] first:mt-0">{b.h}</h2>; }
    if ("list" in b) return <ul key={i} className="mt-4 list-disc space-y-2 ps-6 marker:text-gold-deep">{b.list.map((x) => <li key={x} className="ps-1">{x}</li>)}</ul>;
    if ("steps" in b) return <ol key={i} className="mt-5 space-y-4">{b.steps.map((x, k) => <li key={x} className="flex gap-4"><span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-gold-pale font-display text-sm font-semibold text-gold-deep">{k + 1}</span><span className="pt-0.5">{x}</span></li>)}</ol>;
    if ("note" in b) return <p key={i} className="mt-10 border-s-4 border-gold bg-ivory-deep p-5 text-[0.9375rem]"><Text locale={locale}>{b.note}</Text></p>;
    return (
      <div key={i} role="region" aria-label={b.table.head.join(", ")} tabIndex={0} className="mt-5 overflow-x-auto border border-line-strong bg-paper">
        <table className="w-full text-[0.9375rem]">
          <thead><tr className="border-b border-line-strong bg-ivory-deep">{b.table.head.map((x) => <th key={x} scope="col" className="px-3 py-3 sm:px-4 text-start font-semibold">{x}</th>)}</tr></thead>
          <tbody>{b.table.rows.map((r) => <tr key={r.join()} className="border-b border-line last:border-0">{r.map((x, k) => (k ? <td key={k} className="px-3 py-3 align-top sm:px-4">{x}</td> : <th key={k} scope="row" className="px-3 py-3 text-start align-top sm:px-4 font-semibold hyphens-auto">{x}</th>))}</tr>)}</tbody>
        </table>
      </div>
    );
  });
}

function Crumbs({ locale, page }: { locale: Locale; page?: Page }) {
  const { ui } = SITE[locale];
  const items = [{ label: ui.home, slug: "" }, ...(page?.kind === "guide" ? [{ label: ui.guides, slug: "guides" }] : [])];
  return <nav aria-label="Breadcrumb"><ol className="flex flex-wrap gap-x-2 text-sm text-mist">{items.map((x) => <li key={x.slug}><a href={href(locale, x.slug)} className="inline-block py-1 underline-offset-4 hover:underline">{x.label}</a><span aria-hidden className="ms-2">/</span></li>)}<li aria-current="page" className="py-1 text-ivory">{page?.label ?? ui.guides}</li></ol></nav>;
}
const Join = ({ locale }: { locale: Locale }) => {
  const { form, ui } = SITE[locale];
  return <section className="bg-gold-pale"><div className="wrap flex flex-wrap items-center justify-between gap-8 py-14"><div><h2 className="text-3xl">{form.title}</h2><p className="mt-2 max-w-lg">{form.text}</p></div><a href={`${href(locale)}#waitlist`} className="btn btn-navy">{ui.join}</a></div></section>;
};

export function Article({ locale, page }: { locale: Locale; page: Page }) {
  const { ui } = SITE[locale];
  const heads = page.body.flatMap((b) => (typeof b === "object" && "h" in b ? [b.h] : []));
  const related = page.related.flatMap((slug) => findPage(locale, slug) ?? []);
  return (
    <>
      <Header locale={locale} slug={page.slug} />
      <main id="content">
        <div className="on-navy bg-navy text-ivory">
          <div className={`wrap pt-8 ${page.screen ? "pb-32 lg:pb-52" : "pb-14 lg:pb-20"}`}>
            <Crumbs locale={locale} page={page} />
            <h1 className="mt-8 max-w-4xl text-[2.125rem] sm:text-5xl lg:text-[3.5rem]">{page.title}</h1>
            <p className="mt-6 max-w-2xl text-lg text-mist lg:text-xl">{page.intro}</p>
            {page.kind !== "product" && <p className="mt-6 text-sm text-mist">{ui.updated.replace("{date}", formatDate(locale, CHECKED_ON))}</p>}
          </div>
        </div>
        {page.screen && <figure className="wrap -mt-24 lg:-mt-40"><img src={page.screen.src} alt={page.screen.alt} width={1600} height={1000} className="block h-auto w-full border border-line-strong shadow-[0_24px_60px_rgb(15_27_45/0.22)]" /><figcaption className="mt-3 text-sm text-slate">{ui.sample}</figcaption></figure>}
        <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-12 py-16 lg:grid-cols-[minmax(0,44rem)_16rem] lg:justify-between lg:py-24">
          <article>
            <Body blocks={page.body} locale={locale} />
            {page.faq && <section className="mt-16"><h2 className="mb-6 text-[1.75rem]">{ui.questions}</h2><Questions items={page.faq} /></section>}
            {page.sources && <section className="mt-16"><h2 className="text-xl">{ui.sources}</h2><ul className="mt-4 space-y-2 text-[0.9375rem]">{page.sources.map((s) => <li key={s.url}><a href={s.url} rel="noopener" target="_blank" className="link inline-block py-0.5">{s.label}</a></li>)}</ul></section>}
          </article>
          <aside className="hidden lg:block">
            <nav aria-label={ui.onThisPage} className="sticky top-28 border-s border-line-strong ps-5 text-[0.9375rem]"><h2 className="font-sans text-base font-semibold tracking-normal">{ui.onThisPage}</h2><ul className="mt-3">{heads.map((h, i) => <li key={h}><a href={`#${anchor(i)}`} className="block py-1.5 leading-snug text-slate hover:text-navy hover:underline">{h}</a></li>)}</ul></nav>
          </aside>
        </div>
        {page.kind !== "legal" && related.length > 0 && <section className="border-t border-line bg-paper py-16"><div className="wrap"><h2 className="text-2xl">{ui.related}</h2><ul className="mt-6 grid gap-x-10 gap-y-6 md:grid-cols-3">{related.map((r) => <li key={r.slug} className="border-t-2 border-gold pt-4"><a href={href(locale, r.slug)} className="font-display text-lg font-medium leading-snug hover:underline">{r.title}</a></li>)}</ul></div></section>}
        {page.kind !== "legal" && <Join locale={locale} />}
      </main>
      <Footer locale={locale} />
    </>
  );
}

export function GuideIndex({ locale }: { locale: Locale }) {
  const { guides } = SITE[locale];
  return (
    <>
      <Header locale={locale} slug="guides" />
      <main id="content">
        <div className="on-navy bg-navy text-ivory"><div className="wrap pb-14 pt-8 lg:pb-20"><Crumbs locale={locale} /><h1 className="mt-8 max-w-4xl text-[2.125rem] sm:text-5xl lg:text-[3.5rem]">{guides.title}</h1><p className="mt-6 text-lg text-mist lg:text-xl">{guides.text}</p></div></div>
        <ul className="wrap py-10 lg:py-16">{byKind(locale, "guide").map((g) => <li key={g.slug} className="border-b border-line-strong"><a href={href(locale, g.slug)} className="group grid gap-x-12 gap-y-2 py-8 lg:grid-cols-[1.2fr_1fr]"><h2 className="text-2xl group-hover:underline">{g.title}</h2><p className="text-slate">{g.description}</p></a></li>)}</ul>
        <Join locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
