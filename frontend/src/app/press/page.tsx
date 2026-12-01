import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Seal from "@/components/company/Seal";
import { Arrow, Container, CtaBand, Glyph, Heading, PageHero, PageShell, formatDate } from "@/components/company/ui";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Media & Press",
  description: "Zinopha news, press releases, brand assets and media contacts.",
  alternates: { canonical: "/press" },
};

export default async function PressPage() {
  const { pressKit, pressReleases, site: siteConfig } = await getContent();
  const [latest, ...older] = pressReleases;
  return (
    <PageShell>
      <PageHero
        crumbs={[{ label: "Zinopha", href: "/" }, { label: "Media & Press" }]}
        eyebrow={{ icon: "news", label: "Newsroom" }}
        title={
          <>
            News from <span className="text-gradient">Zinopha</span>
          </>
        }
        subtitle="Product launches, company milestones and everything journalists need — press releases, brand assets and a direct line to our team."
        primary={{ label: "Latest release", href: `/press/${latest.slug}` }}
        secondary={{ label: "Download press kit", href: "#press-kit" }}
      />

      {/* latest */}
      <Container className="py-16 sm:py-20">
        <Link href={`/press/${latest.slug}`} className="group grid overflow-hidden rounded-[32px] ring-1 ring-line transition hover:shadow-[0_40px_80px_-40px_rgba(29,21,48,0.5)] lg:grid-cols-[1fr_1.2fr]">
          <div className="relative grid min-h-[260px] place-items-center overflow-hidden" style={{ background: `linear-gradient(135deg, ${latest.color}, #5b1fa8)` }}>
            <div aria-hidden="true" className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "18px 18px" }} />
            <div className="relative transition duration-500 group-hover:scale-110">
              <Seal icon={latest.icon} color={latest.color} size="lg" />
            </div>
          </div>
          <div className="p-8 sm:p-12">
            <p className="flex flex-wrap items-center gap-3 text-sm">
              <span className="rounded-full bg-brand-gradient px-3 py-1 font-semibold text-white">Latest</span>
              <span className="font-semibold text-brand-violet">{latest.category}</span>
              <time dateTime={latest.date} className="text-muted">{formatDate(latest.date)}</time>
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight text-ink transition group-hover:text-brand-blue sm:text-[2.4rem]">{latest.title}</h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{latest.lead}</p>
            <span className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-violet">
              Read the release <Arrow className="h-4 w-4 transition group-hover:translate-x-1" />
            </span>
          </div>
        </Link>

        <h2 className="mt-16 text-2xl font-semibold text-ink sm:text-3xl">More press releases</h2>
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {older.map((p) => (
            <li key={p.slug}>
              <Link href={`/press/${p.slug}`} className="group flex flex-col gap-4 py-6 transition sm:flex-row sm:items-center sm:gap-6">
                <Seal icon={p.icon} color={p.color} />
                <time dateTime={p.date} className="w-40 shrink-0 text-sm text-muted">{formatDate(p.date)}</time>
                <span className="flex-1">
                  <span className="block text-sm font-semibold" style={{ color: p.color }}>{p.category}</span>
                  <span className="block text-xl font-semibold text-ink transition group-hover:text-brand-blue">{p.title}</span>
                  <span className="block text-[15px] text-muted">{p.text}</span>
                </span>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-soft text-brand-violet transition group-hover:bg-brand-gradient group-hover:text-white">
                  <Arrow className="h-4 w-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>

      {/* press kit */}
      <section id="press-kit" className="scroll-mt-24 px-3 sm:px-5">
        <div className="mx-auto max-w-[1440px] rounded-[28px] bg-soft py-16 sm:rounded-[40px] sm:py-20">
          <Container>
            <Heading eyebrow="Press kit" title="Brand assets & boilerplate" text="Everything you need to write about Zinopha. Please don't alter the logo, colours or proportions." />
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              <div className="rounded-[26px] bg-white p-7 lg:col-span-2">
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-brand-violet">Logos</p>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {pressKit.assets.map((a, i) => (
                    <a key={a.href} href={a.href} download className="group rounded-2xl bg-soft p-5 ring-1 ring-transparent transition hover:ring-brand-violet/30">
                      <span className="relative block h-28">
                        <Image src={a.href} alt={`Zinopha ${i ? "logo mark" : "logo"}`} fill sizes="300px" className="object-contain" />
                      </span>
                      <span className="mt-4 flex items-center justify-between text-[15px] font-semibold text-ink">
                        {a.label}
                        <Glyph name="folder" className="h-5 w-5 text-brand-violet transition group-hover:-translate-y-0.5" />
                      </span>
                    </a>
                  ))}
                </div>
                <p className="mt-8 text-sm font-semibold uppercase tracking-[0.12em] text-brand-violet">Brand colours</p>
                <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
                  {pressKit.colors.map((c) => (
                    <li key={c.hex}>
                      <span className="block h-16 rounded-2xl" style={{ background: c.hex }} />
                      <span className="mt-2 block text-[13px] font-semibold text-ink">{c.name}</span>
                      <span className="block font-mono text-[12px] text-muted">{c.hex}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-5">
                <div className="flex-1 rounded-[26px] bg-white p-7">
                  <p className="text-sm font-semibold uppercase tracking-[0.12em] text-brand-violet">About Zinopha</p>
                  <p className="mt-4 text-[15px] leading-relaxed text-ink/80">{pressKit.boilerplate}</p>
                </div>
                <div className="rounded-[26px] bg-[#120b22] p-7 text-white">
                  <p className="text-sm font-semibold uppercase tracking-[0.12em] text-white/60">Media contact</p>
                  <p className="mt-3 text-lg font-semibold">Press enquiries</p>
                  <a href={`mailto:${siteConfig.email}?subject=Press%20enquiry`} className="mt-1 inline-flex items-center gap-2 text-white/80 hover:text-white">
                    <Glyph name="mail" className="h-4 w-4" /> {siteConfig.email}
                  </a>
                </div>
              </div>
            </div>
          </Container>
        </div>
      </section>

      <CtaBand
        title="Writing about business automation or AI?"
        text="Our team is happy to share insights, data and expert commentary."
        primary={{ label: "Contact the press team", href: `mailto:${siteConfig.email}?subject=Press%20enquiry` }}
        secondary={{ label: "About Zinopha", href: "/about" }}
      />
    </PageShell>
  );
}
