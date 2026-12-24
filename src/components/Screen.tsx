import { notFound } from "next/navigation";
import { findPage, type Locale } from "@/content";
import { structuredData } from "@/lib/seo";
import { Article, GuideIndex } from "./Article";
import { Home } from "./Home";

export function Screen({ locale, slug = "" }: { locale: Locale; slug?: string }) {
  const page = findPage(locale, slug);
  if (slug && slug !== "guides" && !page) notFound();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(locale, slug)).replace(/</g, "\\u003c") }} />
      {page ? <Article locale={locale} page={page} /> : slug ? <GuideIndex locale={locale} /> : <Home locale={locale} />}
    </>
  );
}
