import type { Metadata } from "next";
import { notFound } from "next/navigation";
import WorkshopPage, { workshopMetadata } from "@/components/workshop/WorkshopPage";
import { aiPageBySlug, aiPages } from "@/lib/ai-pages";

type Props = { params: Promise<{ slug: string }> };

// pre-render every AI page at build time (static HTML = best for SEO)
export function generateStaticParams() {
  return aiPages.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = aiPageBySlug((await params).slug);
  return page ? workshopMetadata(page.content) : {};
}

export default async function AiPage({ params }: Props) {
  const page = aiPageBySlug((await params).slug);
  if (!page) notFound();
  return <WorkshopPage w={page.content} />;
}
