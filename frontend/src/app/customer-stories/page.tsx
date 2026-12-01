import type { Metadata } from "next";
import StoriesExplorer from "@/components/company/StoriesExplorer";
import { Container, CtaBand, Heading, PageHero, PageShell } from "@/components/company/ui";
import { getContent, type Content } from "@/lib/content";

export const metadata: Metadata = {
  title: "Customer Stories",
  description: "How growing businesses use Zinopha to cut costs, automate work and make faster decisions — real results from real teams.",
  alternates: { canonical: "/customer-stories" },
};

// PLACEHOLDER — stories come from `showcase.stories` in lib/site.ts and are illustrative
function MetricStack({ showcase }: { showcase: Content["home"]["showcase"] }) {
  const top = showcase.stories.slice(0, 3);
  return (
    <div className="relative mx-auto h-[400px] w-full max-w-[420px]">
      {top.map((s, i) => (
        <div
          key={s.client}
          className="animate-float absolute w-[78%] rounded-[24px] bg-white p-6 shadow-[0_30px_60px_-30px_rgba(29,21,48,0.55)] ring-1 ring-white"
          style={{ top: `${i * 32}%`, left: i === 1 ? "22%" : "0%", animationDelay: `${-i * 2}s`, zIndex: 3 - i }}
        >
          <p className="text-sm font-semibold" style={{ color: s.accent }}>{s.client}</p>
          <p className="mt-2 text-3xl font-bold text-ink">{s.metric}</p>
          <p className="text-sm text-muted">{s.metricLabel}</p>
        </div>
      ))}
    </div>
  );
}

export default async function CustomerStoriesPage() {
  const { showcase, testimonials } = (await getContent()).home;
  return (
    <PageShell>
      <PageHero
        crumbs={[{ label: "Zinopha", href: "/" }, { label: "Customer Stories" }]}
        eyebrow={{ icon: "star", label: "Customer Stories" }}
        title={
          <>
            Real teams. <span className="text-gradient">Real results.</span>
          </>
        }
        subtitle="See how growing businesses use Zinopha to cut costs, automate repetitive work, pass audits and make faster decisions."
        primary={{ label: "Get results like these", href: "#contact" }}
        secondary={{ label: "See our portfolio", href: "/portfolio" }}
        aside={<MetricStack showcase={showcase} />}
      />

      <StoriesExplorer stories={showcase.stories} />

      <section className="px-3 sm:px-5">
        <div className="mx-auto max-w-[1440px] rounded-[28px] bg-soft py-16 sm:rounded-[40px] sm:py-20">
          <Container>
            <Heading eyebrow="In their words" title="What our customers say" center />
            <ul className="mt-12 grid gap-5 md:grid-cols-3">
              {testimonials.map((t) => (
                <li key={t.name} className="flex flex-col rounded-[26px] bg-white p-7 shadow-[0_20px_44px_-34px_rgba(29,21,48,0.5)]">
                  <span className="text-gradient text-6xl font-bold leading-none">“</span>
                  <blockquote className="mt-2 flex-1 text-lg font-medium leading-snug text-ink">{t.quote}</blockquote>
                  <div className="mt-6 flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-gradient text-sm font-bold text-white">
                      {t.name.split(" ").map((n) => n[0]).join("")}
                    </span>
                    <span>
                      <span className="block text-[15px] font-semibold text-ink">{t.name}</span>
                      <span className="block text-[13px] text-muted">{t.role}, {t.company}</span>
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </Container>
        </div>
      </section>

      <CtaBand
        title="Your story could be next"
        text="Tell us what's slowing your business down — we'll show you what's possible."
        primary={{ label: "Book a demo", href: "#contact" }}
        secondary={{ label: "Explore industries", href: "/industries" }}
      />
    </PageShell>
  );
}
