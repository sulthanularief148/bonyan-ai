import { Screen } from "@/components/Screen";
import { metadata, slugs } from "@/lib/seo";

type Props = { params: Promise<{ slug: string[] }> };
export const dynamicParams = false;
export const generateStaticParams = () => slugs("en").filter(Boolean).map((slug) => ({ slug: slug.split("/") }));
export const generateMetadata = async ({ params }: Props) => metadata("en", (await params).slug.join("/"));
export default async function Page({ params }: Props) {
  return <Screen locale="en" slug={(await params).slug.join("/")} />;
}
