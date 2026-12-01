import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePage, { serviceMetadata } from "@/components/services/ServicePage";
import { industries, industryBySlug, industryCollection } from "@/lib/industries";

type Props = { params: Promise<{ slug: string }> };

// pre-render every industry page at build time (static HTML = best for SEO)
export function generateStaticParams() {
  return industries.map((s) => ({ slug: s.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = industryBySlug((await params).slug);
  return s ? serviceMetadata(s, industryCollection) : {};
}

export default async function Page({ params }: Props) {
  const s = industryBySlug((await params).slug);
  if (!s) notFound();
  return <ServicePage s={s} c={industryCollection} />;
}
