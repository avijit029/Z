import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePage, { serviceMetadata } from "@/components/services/ServicePage";
import { getContent } from "@/lib/content";
import { collectionsOf } from "@/lib/content/helpers";

type Props = { params: Promise<{ slug: string }> };

async function load(slug?: string) {
  const content = await getContent();
  const c = collectionsOf(content).industries;
  return { c, s: slug ? c.pages.find((p) => p.slug === slug) : undefined, site: content.site };
}

// pre-render known pages at build time; pages added later in the CMS render on first visit
export async function generateStaticParams() {
  return (await load()).c.pages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { s, c, site } = await load((await params).slug);
  return s ? serviceMetadata(s, c, site) : {};
}

export default async function Page({ params }: Props) {
  const { s, c } = await load((await params).slug);
  if (!s) notFound();
  return <ServicePage s={s} c={c} />;
}
