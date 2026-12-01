import type { Metadata } from "next";
import { notFound } from "next/navigation";
import WorkshopPage, { workshopMetadata } from "@/components/workshop/WorkshopPage";
import { getContent } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

// pre-render every AI page at build time (static HTML = best for SEO)
export async function generateStaticParams() {
  return (await getContent()).aiPages.map((p) => ({ slug: p.slug }));
}

async function find(slug: string) {
  const c = await getContent();
  return { page: c.aiPages.find((p) => p.slug === slug), site: c.site };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page, site } = await find((await params).slug);
  return page ? workshopMetadata(page.content, site) : {};
}

export default async function AiPage({ params }: Props) {
  const { page } = await find((await params).slug);
  if (!page) notFound();
  return <WorkshopPage w={page.content} />;
}
