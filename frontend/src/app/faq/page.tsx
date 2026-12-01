import type { Metadata } from "next";
import FaqExplorer from "@/components/company/FaqExplorer";
import { CtaBand, PageHero, PageShell } from "@/components/company/ui";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about Zinopha — our services, engagement models, pricing, security, IP and the Zinopha platform.",
  alternates: { canonical: "/faq" },
};

export default async function FaqPage() {
  const { faqCategories } = await getContent();
  return (
    <PageShell
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqCategories.flatMap((c) => c.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }))),
      }}
    >
      <PageHero
        crumbs={[{ label: "Zinopha", href: "/" }, { label: "FAQ" }]}
        eyebrow={{ icon: "help", label: "FAQ" }}
        title={
          <>
            Questions? <span className="text-gradient">We&apos;ve got answers.</span>
          </>
        }
        subtitle="Everything you might want to know about working with Zinopha — our services, pricing, security and the Zinopha platform. Can't find it? Just ask."
      />
      <FaqExplorer categories={faqCategories} />
      <CtaBand
        title="Still have a question?"
        text="Our team will get back to you — no sales pressure, just straight answers."
        primary={{ label: "Ask us anything", href: "#contact" }}
        secondary={{ label: "About Zinopha", href: "/about" }}
      />
    </PageShell>
  );
}
