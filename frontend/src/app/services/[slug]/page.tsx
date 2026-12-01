import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePage, { serviceMetadata } from "@/components/services/ServicePage";
import { serviceBySlug, serviceCollection, services } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

// pre-render every service page at build time (static HTML = best for SEO)
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = serviceBySlug((await params).slug);
  return s ? serviceMetadata(s, serviceCollection) : {};
}

export default async function Page({ params }: Props) {
  const s = serviceBySlug((await params).slug);
  if (!s) notFound();
  return <ServicePage s={s} c={serviceCollection} />;
}
