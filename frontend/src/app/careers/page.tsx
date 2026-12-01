import type { Metadata } from "next";
import RolesBoard from "@/components/company/RolesBoard";
import { Container, CtaBand, Glyph, Heading, PageHero, PageShell } from "@/components/company/ui";
import { getContent, type Content } from "@/lib/content";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join Zinopha — open roles in engineering, design, QA and sales. Grow fast, own real outcomes and build software that matters.",
  alternates: { canonical: "/careers" },
};

function HiringCard({ roles }: { roles: Content["jobs"] }) {
  const depts = Array.from(new Set(roles.map((r) => r.dept)));
  return (
    <div className="relative mx-auto w-full max-w-[400px]">
      <div className="absolute -right-4 -top-4 h-full w-full rotate-[4deg] rounded-[30px] bg-white/40 ring-1 ring-white/70" />
      <div className="relative rounded-[30px] bg-white p-7 shadow-[0_40px_80px_-36px_rgba(29,21,48,0.6)]">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#e8f7ee] px-3 py-1 text-[13px] font-semibold text-[#0a7a4b]">
            <span className="relative flex h-2 w-2">
              <span className="animate-hub-pulse absolute inset-0 rounded-full bg-[#28a86b]" />
              <span className="relative h-2 w-2 rounded-full bg-[#28a86b]" />
            </span>
            We&apos;re hiring
          </span>
          <Glyph name="briefcase" className="h-6 w-6 text-brand-violet" />
        </div>
        <p className="mt-6 text-6xl font-bold text-ink">{roles.length}</p>
        <p className="text-muted">open positions</p>
        <ul className="mt-6 space-y-2">
          {depts.map((d) => (
            <li key={d} className="flex items-center justify-between rounded-xl bg-soft px-4 py-2.5 text-[15px]">
              <span className="font-medium text-ink">{d}</span>
              <span className="font-semibold text-brand-violet">{roles.filter((r) => r.dept === d).length}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default async function CareersPage() {
  const { careers: careersPage, jobs, site: siteConfig } = await getContent();
  const careers = { ...careersPage, roles: jobs };
  const careersEmail = careersPage.email;
  return (
    <PageShell
      jsonLd={careers.roles.map((r) => ({
        "@context": "https://schema.org",
        "@type": "JobPosting",
        title: r.title,
        description: r.text,
        employmentType: "FULL_TIME",
        hiringOrganization: { "@type": "Organization", name: siteConfig.name, sameAs: siteConfig.url },
        jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: "Kolkata", addressCountry: "IN" } },
        datePosted: "2026-11-01", // PLACEHOLDER
      }))}
    >
      <PageHero
        crumbs={[{ label: "Zinopha", href: "/" }, { label: "Careers" }]}
        eyebrow={{ icon: "briefcase", label: "Careers at Zinopha" }}
        title={
          <>
            Build <span className="text-gradient">what&apos;s next</span> with us
          </>
        }
        subtitle={careers.subtitle}
        primary={{ label: "See open roles", href: "#roles" }}
        secondary={{ label: "Life at Zinopha", href: "#perks" }}
        aside={<HiringCard roles={jobs} />}
      />

      {/* perks */}
      <Container className="py-16 sm:py-20">
        <div id="perks" className="scroll-mt-28" />
        <Heading eyebrow="Why join us" title="A place to do your best work" text="We look after our people so they can focus on building great things." />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {careers.perks.map((p, i) => (
            <li key={p.title} className="group flex gap-5 rounded-[24px] bg-soft p-6 transition hover:bg-white hover:shadow-[0_24px_48px_-30px_rgba(29,21,48,0.45)] hover:ring-1 hover:ring-line">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-white transition group-hover:scale-110" style={{ background: ["#0a4bb5", "#5b1fa8", "#ff7a1a", "#6d0f87", "#0a4bb5", "#8a2be2"][i] }}>
                <Glyph name={p.icon} className="h-6 w-6" strokeWidth={2} />
              </span>
              <span>
                <span className="block text-lg font-semibold text-ink">{p.title}</span>
                <span className="mt-1 block text-[15px] leading-relaxed text-muted">{p.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </Container>

      {/* roles */}
      <section className="px-3 sm:px-5">
        <div id="roles" className="mx-auto max-w-[1440px] scroll-mt-24 rounded-[28px] bg-white py-4 sm:rounded-[40px]">
          <Container>
            <Heading eyebrow="Open roles" title="Find your next role" text="Don't see the perfect fit? Send us your CV anyway — we're always meeting great people." />
            <div className="mt-10">
              <RolesBoard roles={jobs} email={careersEmail} />
            </div>
          </Container>
        </div>
      </section>

      {/* hiring process */}
      <Container className="py-16 sm:py-20">
        <Heading eyebrow="Hiring process" title="Simple, fast and respectful" center />
        <ol className="relative mt-12 grid gap-8 md:grid-cols-4">
          <span aria-hidden="true" className="absolute left-[12%] right-[12%] top-8 hidden h-0.5 bg-[linear-gradient(90deg,#0a4bb5,#5b1fa8,#ff7a1a)] opacity-35 md:block" />
          {careers.steps.map((s, i) => (
            <li key={s.title} className="relative text-center">
              <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-full bg-white text-xl font-bold text-brand-violet shadow-[0_16px_30px_-14px_rgba(74,35,176,0.6)] ring-1 ring-line">{i + 1}</span>
              <h3 className="mt-5 text-lg font-semibold text-ink">{s.title}</h3>
              <p className="mx-auto mt-2 max-w-[240px] text-[15px] leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </Container>

      <CtaBand
        title="Don't see your role?"
        text="We're always happy to meet talented people. Send us your CV and tell us what you'd love to work on."
        primary={{ label: "Send your CV", href: `mailto:${careersEmail}?subject=General%20application` }}
        secondary={{ label: "About Zinopha", href: "/about" }}
      />
    </PageShell>
  );
}
