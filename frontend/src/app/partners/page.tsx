import type { Metadata } from "next";
import Image from "next/image";
import { Check, Container, Glyph, Heading, PageHero, PageShell } from "@/components/company/ui";
import WorkshopContact from "@/components/workshop/WorkshopContact";
import { getContent, type Content } from "@/lib/content";

export const metadata: Metadata = {
  title: "Partners",
  description: "Join the Zinopha partner network — technology, reseller, referral and delivery partnerships that help you grow.",
  alternates: { canonical: "/partners" },
};

function NetworkVisual({ partners }: { partners: Content["partners"] }) {
  const nodes = [
    { x: 15, y: 18 },
    { x: 85, y: 18 },
    { x: 15, y: 82 },
    { x: 85, y: 82 },
  ];
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[420px]">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {nodes.map((n, i) => (
          <line key={i} x1="50" y1="50" x2={n.x} y2={n.y} stroke={partners.types[i].color} strokeWidth="0.6" strokeDasharray="2 2" opacity="0.7" />
        ))}
        <circle cx="50" cy="50" r="30" fill="none" stroke="#5b1fa8" strokeOpacity="0.15" strokeWidth="0.5" />
      </svg>
      <div className="absolute left-1/2 top-1/2 h-[34%] w-[34%] -translate-x-1/2 -translate-y-1/2">
        <span className="animate-hub-pulse absolute inset-0 rounded-full bg-brand-purple/30" />
        <span className="relative block h-full w-full rounded-full bg-white shadow-[0_30px_60px_-24px_rgba(91,31,168,0.7)] ring-1 ring-white">
          <Image src="/brand/zinopha-mark.png" alt="" fill sizes="140px" className="object-contain p-[20%]" />
        </span>
      </div>
      {partners.types.map((t, i) => (
        <span
          key={t.title}
          className="animate-float absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5"
          style={{ left: `${nodes[i].x}%`, top: `${nodes[i].y}%`, animationDelay: `${-i * 1.5}s` }}
        >
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white shadow-[0_18px_36px_-18px_rgba(29,21,48,0.55)]" style={{ color: t.color }}>
            <Glyph name={t.icon} className="h-6 w-6" />
          </span>
          <span className="whitespace-nowrap rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold text-ink backdrop-blur">{t.title.replace(" partners", "")}</span>
        </span>
      ))}
    </div>
  );
}

export default async function PartnersPage() {
  const { partners } = await getContent();
  return (
    <PageShell>
      <PageHero
        crumbs={[{ label: "Zinopha", href: "/" }, { label: "Partners" }]}
        eyebrow={{ icon: "users", label: "Partner programme" }}
        title={
          <>
            <span className="text-gradient">Grow</span> with Zinopha
          </>
        }
        subtitle={partners.subtitle}
        primary={{ label: "Become a partner", href: "#workshop-contact" }}
        secondary={{ label: "Partnership types", href: "#types" }}
        aside={<NetworkVisual partners={partners} />}
      />

      {/* types */}
      <Container className="scroll-mt-24 py-16 sm:py-20">
        <div id="types" className="scroll-mt-28" />
        <Heading eyebrow="Ways to partner" title="Find the partnership that fits" text="Whether you build software, advise clients or deliver projects, there's a way to grow together." />
        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {partners.types.map((t) => (
            <li key={t.title} className="group relative overflow-hidden rounded-[28px] bg-soft p-8 transition duration-300 hover:bg-white hover:shadow-[0_30px_60px_-34px_rgba(29,21,48,0.5)] hover:ring-1 hover:ring-line">
              <span aria-hidden="true" className="absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-20 blur-2xl transition group-hover:opacity-40" style={{ background: t.color }} />
              <span className="relative grid h-14 w-14 place-items-center rounded-2xl text-white" style={{ background: t.color }}>
                <Glyph name={t.icon} className="h-7 w-7" strokeWidth={2} />
              </span>
              <h3 className="relative mt-6 text-2xl font-semibold text-ink">{t.title}</h3>
              <p className="relative mt-2 text-[15px] leading-relaxed text-muted">{t.text}</p>
              <ul className="relative mt-5 flex flex-wrap gap-2">
                {t.perks.map((p) => (
                  <li key={p} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[13px] font-medium text-ink ring-1 ring-line">
                    <Check className="h-3.5 w-3.5" />
                    {p}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Container>

      {/* benefits */}
      <section className="px-3 sm:px-5">
        <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[28px] bg-[#120b22] py-16 sm:rounded-[40px] sm:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-96 w-96 rounded-full bg-brand-purple/40 blur-3xl" />
          <Container className="relative">
            <Heading eyebrow="Partner benefits" title="Everything you need to succeed" light color="#ff7a1a" />
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {partners.benefits.map((b) => (
                <li key={b.title} className="rounded-[24px] bg-white/[0.06] p-6 ring-1 ring-white/10 transition hover:bg-white/[0.1]">
                  <Glyph name={b.icon} className="h-7 w-7 text-[#b9a3ff]" />
                  <h3 className="mt-4 text-lg font-semibold text-white">{b.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/65">{b.text}</p>
                </li>
              ))}
            </ul>
          </Container>
        </div>
      </section>

      {/* steps */}
      <Container className="py-16 sm:py-20">
        <Heading eyebrow="How it works" title="Three steps to get started" center />
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {partners.steps.map((s, i) => (
            <li key={s.title} className="relative text-center">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-gradient text-xl font-bold text-white shadow-[0_16px_30px_-14px_rgba(74,35,176,0.8)]">{i + 1}</span>
              <h3 className="mt-5 text-xl font-semibold text-ink">{s.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-[15px] leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </Container>

      <WorkshopContact
        w={{
          seo: { title: "Partner application", description: "" },
          contact: {
            title: "Become a Zinopha partner",
            privacy: "By sending this form I confirm that I have read and accept the",
            privacyLink: { label: "Privacy Policy", href: "#" },
            nda: "Send me an NDA",
            button: "Apply now",
          },
        }}
      />
    </PageShell>
  );
}
