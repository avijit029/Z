import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { getContent, type Content } from "@/lib/content";
import type { WorkshopContent } from "@/lib/workshop";
import WorkshopApproach from "./WorkshopApproach";
import WorkshopCases from "./WorkshopCases";
import WorkshopContact from "./WorkshopContact";
import { WorkshopCta, WorkshopDeliverables } from "./WorkshopDeliverables";
import WorkshopExplore from "./WorkshopExplore";
import WorkshopFaq from "./WorkshopFaq";
import WorkshopHero from "./WorkshopHero";
import WorkshopWhy from "./WorkshopWhy";

/** Page metadata for a workshop route. */
export function workshopMetadata(w: WorkshopContent, siteConfig: Content["site"]): Metadata {
  return {
    title: w.seo.title,
    description: w.seo.description,
    alternates: { canonical: w.path },
    openGraph: {
      title: `${w.seo.title} | ${siteConfig.name}`,
      description: w.seo.description,
      url: w.path,
      type: "website",
    },
  };
}

function structuredData(w: WorkshopContent, siteConfig: Content["site"]) {
  const url = `${siteConfig.url}${w.path}`;
  const data: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: w.seo.title,
      description: w.seo.description,
      serviceType: "AI consulting workshop",
      provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      url,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: w.hero.breadcrumb.map((b, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: b.label,
        item: b.href ? `${siteConfig.url}${b.href === "/" ? "" : b.href}` : url,
      })),
    },
  ];
  if (w.faq) {
    data.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: w.faq.items.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }
  return data;
}

/** Full workshop page — sections render only when their content exists. */
export default async function WorkshopPage({ w }: { w: WorkshopContent }) {
  const siteConfig = (await getContent()).site;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(w, siteConfig)) }} />
      <Header />
      <main>
        <WorkshopHero w={w} />
        <WorkshopWhy w={w} />
        <WorkshopApproach w={w} />
        <WorkshopDeliverables w={w} />
        <WorkshopCta w={w} />
        <WorkshopCases w={w} />
        <WorkshopExplore w={w} />
        <WorkshopFaq w={w} />
        <WorkshopContact w={w} />
      </main>
      <Footer />
    </>
  );
}
