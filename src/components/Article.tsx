import { formatDate, href, SITE, UPDATED_ON, type Locale, type Page } from "@/content";
import type { Block } from "@/content/types";
import { BRAND } from "@/lib/brand";
import { Footer } from "./Footer";
import { Header } from "./Header";

const CONTACT = { en: (mail: string) => (mail ? `To use any of these rights, write to ${mail}.` : "To use any of these rights, reply to any message you get from us."), ar: (mail: string) => (mail ? `لاستخدام أي من هذه الحقوق راسلنا على ${mail}` : "لاستخدام أي من هذه الحقوق، رد على أي رسالة تصلك منا.") };

function Body({ blocks, locale }: { blocks: Block[]; locale: Locale }) {
  return blocks.map((b, i) => {
    if (typeof b === "string") return <p key={i} className="mt-4">{b}</p>;
    if ("h" in b) return <h2 key={i} className="mt-14 text-[1.75rem] first:mt-0">{b.h}</h2>;
    if ("note" in b) return <p key={i} className="mt-10 border-s-4 border-gold bg-ivory-deep p-5 text-[0.9375rem]">{b.note.replace("{contact}", CONTACT[locale](BRAND.email))}</p>;
    return (
      <div key={i} role="region" aria-label={b.table.head.join(", ")} tabIndex={0} className="mt-5 overflow-x-auto border border-line-strong bg-paper">
        <table className="w-full text-[0.9375rem]">
          <thead><tr className="border-b border-line-strong bg-ivory-deep">{b.table.head.map((x) => <th key={x} scope="col" className="px-3 py-3 text-start font-semibold sm:px-4">{x}</th>)}</tr></thead>
          <tbody>{b.table.rows.map((r) => <tr key={r.join()} className="border-b border-line last:border-0">{r.map((x, k) => (k ? <td key={k} className="px-3 py-3 align-top sm:px-4">{x}</td> : <th key={k} scope="row" className="px-3 py-3 text-start align-top font-semibold sm:px-4">{x}</th>))}</tr>)}</tbody>
        </table>
      </div>
    );
  });
}

/** Privacy and terms */
export function Article({ locale, page }: { locale: Locale; page: Page }) {
  const { ui } = SITE[locale];
  return (
    <>
      <Header locale={locale} slug={page.slug} />
      <main id="content">
        <div className="on-navy bg-navy text-ivory">
          <div className="wrap pb-14 pt-8 lg:pb-20">
            <nav aria-label="Breadcrumb"><ol className="flex flex-wrap gap-x-2 text-sm text-mist"><li><a href={href(locale)} className="inline-block py-1 underline-offset-4 hover:underline">{ui.home}</a><span aria-hidden className="ms-2">/</span></li><li aria-current="page" className="py-1 text-ivory">{page.label}</li></ol></nav>
            <h1 className="mt-8 max-w-4xl text-[2.125rem] sm:text-5xl lg:text-[3.5rem]">{page.title}</h1>
            <p className="mt-6 max-w-2xl text-lg text-mist lg:text-xl">{page.intro}</p>
            <p className="mt-6 text-sm text-mist">{ui.updated.replace("{date}", formatDate(locale, UPDATED_ON))}</p>
          </div>
        </div>
        <div className="wrap py-16 lg:py-24"><article className="max-w-[44rem]"><Body blocks={page.body} locale={locale} /></article></div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
