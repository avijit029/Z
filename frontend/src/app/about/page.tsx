import type { Metadata } from "next";
import Image from "next/image";
import { Container, CtaBand, Glyph, Heading, PageHero, PageShell } from "@/components/company/ui";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Zinopha",
  description: "Zinopha builds the platform and custom software that help businesses run, grow and scale. Learn about our mission, story and values.",
  alternates: { canonical: "/about" },
};

const orbit = [
  { icon: "code", color: "#0a4bb5", angle: 0 },
  { icon: "sparkle", color: "#ff7a1a", angle: 60 },
  { icon: "phone", color: "#5b1fa8", angle: 120 },
  { icon: "cloud", color: "#0a4bb5", angle: 180 },
  { icon: "chart", color: "#6d0f87", angle: 240 },
  { icon: "users", color: "#ff7a1a", angle: 300 },
];

function OrbitVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[440px]">
      <div className="absolute inset-0 rounded-full border border-dashed border-brand-violet/25" />
      <div className="absolute inset-[16%] rounded-full border border-dashed border-brand-violet/30" />
      <div className="absolute inset-[32%] rounded-full bg-white shadow-[0_40px_80px_-30px_rgba(91,31,168,0.6)] ring-1 ring-white">
        <Image src="/brand/zinopha-mark.png" alt="" fill sizes="160px" className="object-contain p-[18%]" />
      </div>
      {orbit.map((o, i) => {
        const rad = (o.angle * Math.PI) / 180;
        return (
          <span
            key={o.angle}
            className="animate-float absolute grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl bg-white shadow-[0_18px_36px_-18px_rgba(29,21,48,0.55)]"
            style={{ left: `${50 + 50 * Math.cos(rad)}%`, top: `${50 + 50 * Math.sin(rad)}%`, color: o.color, animationDelay: `${-i}s` }}
          >
            <Glyph name={o.icon} className="h-6 w-6" />
          </span>
        );
      })}
    </div>
  );
}

export default async function AboutPage() {
  const { about, site: siteConfig, home } = await getContent();
  const stats = home.stats;
  return (
    <PageShell
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: "About Zinopha",
        url: `${siteConfig.url}/about`,
        mainEntity: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url, address: siteConfig.address },
      }}
    >
      <PageHero
        crumbs={[{ label: "Zinopha", href: "/" }, { label: "About" }]}
        eyebrow={{ icon: "globe", label: "About Zinopha" }}
        title={
          <>
            We build the software that helps businesses <span className="text-gradient">run, grow and scale</span>
          </>
        }
        subtitle={about.subtitle}
        primary={{ label: "Work with us", href: "#contact" }}
        secondary={{ label: "Join the team", href: "/careers" }}
        aside={<OrbitVisual />}
      />

      {/* mission & vision */}
      <Container className="py-16 sm:py-20">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="relative overflow-hidden rounded-[32px] bg-[linear-gradient(135deg,#0a4bb5_0%,#3a2bc4_55%,#5b1fa8_100%)] p-8 text-white sm:p-12">
            <div aria-hidden="true" className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
            <Glyph name="target" className="h-10 w-10 text-white/80" />
            <h2 className="mt-8 text-sm font-semibold uppercase tracking-[0.14em] text-white/70">{about.mission.title}</h2>
            <p className="mt-3 text-2xl font-semibold leading-snug sm:text-[1.9rem]">{about.mission.text}</p>
          </div>
          <div className="relative overflow-hidden rounded-[32px] bg-soft p-8 sm:p-12">
            <div aria-hidden="true" className="absolute -bottom-10 -right-10 h-48 w-48 rounded-full bg-brand-orange/20 blur-2xl" />
            <Glyph name="rocket" className="h-10 w-10 text-brand-orange" />
            <h2 className="mt-8 text-sm font-semibold uppercase tracking-[0.14em] text-brand-violet">{about.vision.title}</h2>
            <p className="mt-3 text-2xl font-semibold leading-snug text-ink sm:text-[1.9rem]">{about.vision.text}</p>
          </div>
        </div>
      </Container>

      {/* stats */}
      <section className="px-3 sm:px-5">
        <div className="mx-auto max-w-[1440px] rounded-[28px] bg-[#120b22] px-6 py-12 sm:rounded-[40px] sm:py-14">
          <dl className="mx-auto grid max-w-[1180px] grid-cols-2 gap-8 text-center md:grid-cols-5">
            {stats.items.map((s) => (
              <div key={s.label}>
                <dd className="text-gradient text-4xl font-bold sm:text-5xl">{s.value}</dd>
                <dt className="mt-2 text-sm text-white/70">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* story timeline */}
      <Container className="py-16 sm:py-20">
        <Heading eyebrow="Our story" title="From one idea to one platform" text="We started by building custom software for businesses drowning in spreadsheets. What we learned became the Zinopha platform." />
        <ol className="relative mt-14 space-y-10 before:absolute before:bottom-0 before:left-5 before:top-0 before:w-0.5 before:bg-[linear-gradient(#0a4bb5,#5b1fa8,#ff7a1a)] before:opacity-40 lg:before:left-1/2">
          {about.timeline.map((t, i) => (
            <li key={t.title} className={`relative pl-16 lg:w-1/2 lg:pl-0 ${i % 2 ? "lg:ml-auto lg:pl-14" : "lg:pr-14 lg:text-right"}`}>
              <span
                className={`absolute left-0 top-1 grid h-10 w-10 place-items-center rounded-full bg-brand-gradient text-sm font-bold text-white ring-4 ring-white ${i % 2 ? "lg:-left-5" : "lg:left-auto lg:-right-5"}`}
              >
                {i + 1}
              </span>
              <div className="rounded-[24px] bg-soft p-6 transition hover:bg-white hover:shadow-[0_24px_48px_-30px_rgba(29,21,48,0.45)] hover:ring-1 hover:ring-line">
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-brand-orange">{t.year}</p>
                <h3 className="mt-2 text-xl font-semibold text-ink">{t.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{t.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>

      {/* values */}
      <section className="px-3 sm:px-5">
        <div className="mx-auto max-w-[1440px] rounded-[28px] bg-soft py-16 sm:rounded-[40px] sm:py-20">
          <Container>
            <Heading eyebrow="Our values" title="What we stand for" text="The principles behind every decision, every project and every hire." />
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {about.values.map((v, i) => (
                <li key={v.title} className="group rounded-[26px] bg-white p-7 shadow-[0_20px_44px_-34px_rgba(29,21,48,0.5)] transition duration-300 hover:-translate-y-1">
                  <span
                    className="grid h-12 w-12 place-items-center rounded-2xl text-white transition duration-300 group-hover:rotate-[-6deg] group-hover:scale-110"
                    style={{ background: ["#0a4bb5", "#5b1fa8", "#ff7a1a", "#6d0f87", "#0a4bb5", "#8a2be2"][i] }}
                  >
                    <Glyph name={v.icon} className="h-6 w-6" strokeWidth={2} />
                  </span>
                  <h3 className="mt-6 text-lg font-semibold text-ink">{v.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{v.text}</p>
                </li>
              ))}
            </ul>
          </Container>
        </div>
      </section>

      {/* approach */}
      <Container className="py-16 sm:py-20">
        <Heading eyebrow="How we work" title="Small teams. Big ownership." center />
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {about.approach.map((a, i) => (
            <li key={a.title} className="relative overflow-hidden rounded-[26px] p-8 ring-1 ring-line">
              <span aria-hidden="true" className="text-gradient absolute -right-2 -top-6 text-[7rem] font-bold leading-none opacity-20">{i + 1}</span>
              <h3 className="relative text-xl font-semibold text-ink">{a.title}</h3>
              <p className="relative mt-3 text-[15px] leading-relaxed text-muted">{a.text}</p>
            </li>
          ))}
        </ol>
      </Container>

      <CtaBand
        title="Let's build something great together"
        text="Whether you need a platform, a product or a team — we'd love to hear what you're working on."
        primary={{ label: "Start a conversation", href: "#contact" }}
        secondary={{ label: "See our work", href: "/portfolio" }}
      />
    </PageShell>
  );
}
