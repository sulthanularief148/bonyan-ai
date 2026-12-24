import { Screen } from "@/components/Screen";
import { metadata, slugs } from "@/lib/seo";

type Props = { params: Promise<{ slug: string[] }> };
export const dynamicParams = false;
export const generateStaticParams = () => slugs("ar").filter(Boolean).map((slug) => ({ slug: slug.split("/") }));
export const generateMetadata = async ({ params }: Props) => metadata("ar", (await params).slug.join("/"));
export default async function Page({ params }: Props) {
  return <Screen locale="ar" slug={(await params).slug.join("/")} />;
}
