import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePage, { serviceMetadata } from "@/components/services/ServicePage";
import { expertise, expertiseBySlug, expertiseCollection } from "@/lib/expertise";

type Props = { params: Promise<{ slug: string }> };

// pre-render every expertise page at build time (static HTML = best for SEO)
export function generateStaticParams() {
  return expertise.map((s) => ({ slug: s.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = expertiseBySlug((await params).slug);
  return s ? serviceMetadata(s, expertiseCollection) : {};
}

export default async function Page({ params }: Props) {
  const s = expertiseBySlug((await params).slug);
  if (!s) notFound();
  return <ServicePage s={s} c={expertiseCollection} />;
}
