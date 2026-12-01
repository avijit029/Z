import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import WorkshopContact from "@/components/workshop/WorkshopContact";
import WorkshopFaq from "@/components/workshop/WorkshopFaq";
import type { Collection, Service } from "@/lib/services";
import { getContent, type Content } from "@/lib/content";
import { icons } from "../icons";
import ServiceVisual from "./ServiceVisual";

const CONTACT_ID = "workshop-contact";

export function serviceMetadata(s: Service, c: Collection, siteConfig: Content["site"]): Metadata {
  const path = `${c.base}/${s.slug}`;
  return {
    title: s.title,
    description: s.description,
    alternates: { canonical: path },
    openGraph: { title: `${s.title} | ${siteConfig.name}`, description: s.description, url: path, type: "website" },
  };
}

function structuredData(s: Service, c: Collection, siteConfig: Content["site"]) {
  const url = `${siteConfig.url}${c.base}/${s.slug}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.title,
      description: s.description,
      serviceType: `${c.kind} — ${s.group}`,
      provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
      url,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Zinopha", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: c.name, item: `${siteConfig.url}${c.base}` },
        { "@type": "ListItem", position: 3, name: s.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: s.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
}

function Glyph({ name, className = "" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="M4 10h12M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Heading({ eyebrow, title, text, color, light }: { eyebrow: string; title: string; text?: string; color: string; light?: boolean }) {
  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
      <div>
        <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em]" style={{ color: light ? "#fff" : color }}>
          <span className="h-4 w-1 rounded-full" style={{ background: color }} />
          {eyebrow}
        </p>
        <h2 className={`mt-3 text-3xl font-semibold leading-tight sm:text-[2.6rem] ${light ? "text-white" : "text-ink"}`}>{title}</h2>
      </div>
      {text && <p className={`text-base leading-relaxed sm:text-lg ${light ? "text-white/70" : "text-ink/75"}`}>{text}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ */

function Hero({ s, c }: { s: Service; c: Collection }) {
  const t = c.theme(s);
  return (
    <section className="px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="relative overflow-hidden rounded-[28px] sm:rounded-[40px]" style={{ background: t.hero }}>
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-white/50 blur-3xl" />
        {/* dotted grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_70%_40%,#000_10%,transparent_70%)]"
          style={{ backgroundImage: `radial-gradient(${t.color}55 1px, transparent 1px)`, backgroundSize: "22px 22px" }}
        />

        <div className="relative mx-auto grid w-full max-w-[1440px] grid-cols-[minmax(0,1fr)] items-center gap-10 px-5 pb-10 pt-7 sm:px-10 sm:pt-9 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] xl:px-16">
          <div className="min-w-0">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-ink/60 sm:text-[15px]">
                <li><Link href="/" className="transition hover:text-brand-violet">Zinopha</Link></li>
                <li aria-hidden="true">→</li>
                <li><Link href={c.base} className="transition hover:text-brand-violet">{c.name}</Link></li>
                <li aria-hidden="true">→</li>
                <li aria-current="page" className="text-ink">{s.label}</li>
              </ol>
            </nav>

            <p className="mt-7 inline-flex items-center gap-2 rounded-full bg-white/70 py-1.5 pl-1.5 pr-4 text-[13px] font-semibold ring-1 ring-white backdrop-blur" style={{ color: t.color }}>
              <span className="grid h-7 w-7 place-items-center rounded-full text-white" style={{ background: t.color }}>
                <Glyph name={s.icon} className="h-4 w-4" />
              </span>
              {s.group}
            </p>

            <h1 className="mt-5 text-[2.4rem] font-semibold leading-[1.05] tracking-[-0.02em] text-ink sm:text-[3.4rem] xl:text-[4rem]">{s.title}</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink/80 sm:text-lg">{s.subtitle}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Link
                href={`#${CONTACT_ID}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-cta-gradient px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_14px_30px_-14px_rgba(74,35,176,0.9)] transition hover:-translate-y-0.5"
              >
                Get a free estimate <Arrow className="h-4 w-4" />
              </Link>
              <Link
                href="#capabilities"
                className="inline-flex items-center justify-center rounded-full bg-white/55 px-6 py-3.5 text-[15px] font-semibold text-ink ring-1 ring-white/80 backdrop-blur transition hover:bg-white/80"
              >
                What we deliver
              </Link>
            </div>

            <dl className="mt-10 grid max-w-2xl grid-cols-3 divide-x divide-ink/10 rounded-3xl bg-white/55 py-4 ring-1 ring-white/80 backdrop-blur">
              {s.stats.map((st) => (
                <div key={st.label} className="px-4 sm:px-6">
                  <dt className="sr-only">{st.label}</dt>
                  <dd className="text-xl font-bold text-ink sm:text-2xl">{st.value}</dd>
                  <dd className="mt-1 text-[12px] leading-snug text-muted sm:text-[13px]">{st.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <ServiceVisual s={s} color={t.color} />
        </div>
      </div>
    </section>
  );
}

function Capabilities({ s, c }: { s: Service; c: Collection }) {
  const t = c.theme(s);
  return (
    <section id="capabilities" className="mx-auto w-full max-w-[1280px] scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20">
      <Heading eyebrow={c.copy.capabilities.eyebrow} title={c.copy.capabilities.title(s)} text={s.description} color={t.color} />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {s.capabilities.map((c, i) => (
          <li
            key={c.title}
            className="group relative overflow-hidden rounded-[26px] bg-soft p-7 ring-1 ring-transparent transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_30px_60px_-34px_rgba(29,21,48,0.45)] hover:ring-line"
          >
            <span className="absolute right-6 top-5 text-5xl font-bold text-ink/[0.05] transition group-hover:text-ink/[0.08]">{String(i + 1).padStart(2, "0")}</span>
            <span className="grid h-12 w-12 place-items-center rounded-2xl transition duration-300 group-hover:scale-110 group-hover:rotate-[-6deg]" style={{ background: t.soft, color: t.color }}>
              <Glyph name={c.icon} className="h-6 w-6" />
            </span>
            <h3 className="mt-6 text-lg font-semibold text-ink">{c.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{c.text}</p>
            <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition duration-500 group-hover:scale-x-100" style={{ background: `linear-gradient(90deg, ${t.color}, #5b1fa8)` }} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function Challenges({ s, c }: { s: Service; c: Collection }) {
  if (!s.challenges?.length) return null;
  const t = c.theme(s);
  return (
    <section className="mx-auto w-full max-w-[1280px] px-5 pb-16 sm:px-8 sm:pb-20">
      <Heading eyebrow="Challenges we solve" title="From pain points to results" text={`The problems we hear most often from ${s.label} teams — and how we tackle them.`} color={t.color} />
      <ul className="mt-12 space-y-3">
        {s.challenges.map((x, i) => (
          <li key={x.problem} className="group grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr]">
            <div className="flex items-start gap-4 rounded-[22px] bg-soft p-6">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-sm font-bold text-ink/40">{String(i + 1).padStart(2, "0")}</span>
              <p className="text-[15px] leading-relaxed text-ink/70 sm:text-base">{x.problem}</p>
            </div>
            <span aria-hidden="true" className="hidden h-12 w-12 place-self-center rounded-full text-white shadow-[0_12px_24px_-12px_rgba(29,21,48,0.6)] transition duration-300 group-hover:translate-x-1 md:grid md:place-items-center" style={{ background: `linear-gradient(135deg, ${t.color}, #5b1fa8)` }}>
              <Arrow className="h-5 w-5" />
            </span>
            <div className="flex items-start gap-4 rounded-[22px] bg-white p-6 ring-1 ring-line transition duration-300 group-hover:shadow-[0_24px_48px_-30px_rgba(29,21,48,0.45)]" style={{ borderLeft: `4px solid ${t.color}` }}>
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-white" style={{ background: t.color }}>
                <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true"><path d="M5 10.5l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              <p className="text-[15px] font-medium leading-relaxed text-ink sm:text-base">{x.solution}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Stack({ s, c }: { s: Service; c: Collection }) {
  const t = c.theme(s);
  const all = s.stack.flatMap((g) => g.items);
  return (
    <section className="px-3 sm:px-5">
      <div className="mx-auto max-w-[1440px] overflow-hidden rounded-[28px] py-14 sm:rounded-[40px] sm:py-16" style={{ background: t.soft }}>
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
          <Heading eyebrow={c.copy.stack.eyebrow} title={c.copy.stack.title} text={c.copy.stack.text} color={t.color} />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {s.stack.map((g) => (
              <div key={g.group} className="rounded-[24px] bg-white p-6 shadow-[0_20px_44px_-34px_rgba(29,21,48,0.5)]">
                <p className="text-sm font-semibold text-ink">{g.group}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <li key={it} className="rounded-full px-3.5 py-1.5 text-[13px] font-medium" style={{ color: t.color, background: `${t.color}0d`, boxShadow: `inset 0 0 0 1px ${t.color}30` }}>
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* marquee */}
        <div className="relative mt-12 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]" aria-hidden="true">
          <ul className="animate-marquee flex w-max">
            {[...all, ...all, ...all, ...all].map((it, i) => (
              <li key={i} className="mr-10 flex items-center gap-3 whitespace-nowrap text-2xl font-bold tracking-tight text-ink/20 sm:text-3xl">
                <span className="h-2.5 w-2.5 rotate-45" style={{ background: t.color, opacity: 0.5 }} />
                {it}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Process({ s, c }: { s: Service; c: Collection }) {
  const t = c.theme(s);
  return (
    <section className="mx-auto w-full max-w-[1280px] px-5 py-16 sm:px-8 sm:py-20">
      <Heading eyebrow="How we work" title="From idea to launch, step by step" text="A clear, collaborative process with a working demo at the end of every sprint — so you always know where things stand." color={t.color} />
      <ol className="relative mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        <span aria-hidden="true" className="absolute left-0 right-0 top-7 hidden h-0.5 lg:block" style={{ background: `linear-gradient(90deg, ${t.color}, #5b1fa8, #ff7a1a)`, opacity: 0.35 }} />
        {s.process.map((p, i) => (
          <li key={p.title} className="relative">
            <span
              className="relative grid h-14 w-14 place-items-center rounded-2xl text-lg font-bold text-white shadow-[0_16px_30px_-14px_rgba(29,21,48,0.6)]"
              style={{ background: `linear-gradient(135deg, ${t.color}, #5b1fa8)` }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-6 text-xl font-semibold text-ink">{p.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Reasons({ s, c }: { s: Service; c: Collection }) {
  const t = c.theme(s);
  return (
    <section className="px-3 sm:px-5">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[28px] bg-[#120b22] py-16 sm:rounded-[40px] sm:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-96 w-96 rounded-full blur-3xl" style={{ background: `${t.color}55` }} />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 left-10 h-96 w-96 rounded-full bg-brand-purple/30 blur-3xl" />
        <div className="relative mx-auto w-full max-w-[1280px] px-5 sm:px-8">
          <Heading eyebrow="Why Zinopha" title={`Why choose Zinopha for ${s.label.replace(/^IT /, "")}`} color={t.color} light />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {s.reasons.map((r, i) => (
              <div key={r.title} className="rounded-[24px] bg-white/[0.06] p-6 ring-1 ring-white/10 backdrop-blur transition hover:bg-white/[0.1]">
                <span className="text-sm font-semibold" style={{ color: i % 2 ? "#ffb27a" : "#b9a3ff" }}>0{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold text-white">{r.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/65">{r.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-[24px] bg-white/[0.06] p-6 ring-1 ring-white/10 sm:flex-row sm:items-center sm:p-8">
            <p className="max-w-2xl text-lg font-semibold text-white sm:text-xl">
              Have a project in mind? Get a free consultation and a ballpark estimate within 48 hours.
            </p>
            <Link href={`#${CONTACT_ID}`} className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-brand-violet transition hover:-translate-y-0.5">
              Talk to an expert <Arrow className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Related({ s, c }: { s: Service; c: Collection }) {
  const others = c.pages.filter((x) => x.slug !== s.slug);
  const picks = [...others.filter((x) => x.group === s.group), ...others.filter((x) => x.group !== s.group)].slice(0, 3);
  return (
    <section className="mx-auto w-full max-w-[1280px] px-5 pt-16 sm:px-8 sm:pt-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-3xl font-semibold leading-tight text-ink sm:text-[2.5rem]">{c.copy.related}</h2>
        <Link href={c.base} className="inline-flex items-center gap-2 text-[15px] font-semibold text-brand-violet hover:underline">
          All {c.name.toLowerCase()} <Arrow className="h-4 w-4" />
        </Link>
      </div>
      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {picks.map((p) => (
          <li key={p.slug}>
            <ServiceCard s={p} c={c} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/** card used by "related services" and the /services index */
export function ServiceCard({ s, c }: { s: Service; c: Collection }) {
  const t = c.theme(s);
  return (
    <Link
      href={`${c.base}/${s.slug}`}
      className="group flex h-full flex-col rounded-[24px] bg-soft p-6 ring-1 ring-transparent transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_30px_60px_-34px_rgba(29,21,48,0.45)] hover:ring-line"
    >
      <span className="flex items-center justify-between">
        <span className="grid h-11 w-11 place-items-center rounded-2xl" style={{ background: t.soft, color: t.color }}>
          <Glyph name={s.icon} className="h-5 w-5" />
        </span>
        <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-brand-violet transition group-hover:translate-x-0.5" style={{ color: t.color }}>
          <Arrow className="h-4 w-4" />
        </span>
      </span>
      <span className="mt-5 text-[12px] font-semibold uppercase tracking-[0.12em]" style={{ color: t.color }}>{s.group}</span>
      <span className="mt-1 text-lg font-semibold text-ink">{s.label}</span>
      <span className="mt-1.5 text-[14px] leading-relaxed text-muted">{s.tagline}</span>
    </Link>
  );
}

/* ------------------------------------------------------------------ */

export default async function ServicePage({ s, c }: { s: Service; c: Collection }) {
  const siteConfig = (await getContent()).site;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(s, c, siteConfig)) }} />
      <Header />
      <main>
        <Hero s={s} c={c} />
        <Capabilities s={s} c={c} />
        <Challenges s={s} c={c} />
        <Stack s={s} c={c} />
        <Process s={s} c={c} />
        <Reasons s={s} c={c} />
        <Related s={s} c={c} />
        <WorkshopFaq w={{ faq: { title: "Questions You May Have", subtitle: `Common questions about ${s.label}.`, items: s.faq } }} />
        <WorkshopContact
          w={{
            seo: { title: s.title, description: s.description },
            contact: {
              title: "Tell us about your project",
              privacy: "By sending this form I confirm that I have read and accept the",
              privacyLink: { label: "Privacy Policy", href: "#" },
              nda: "Send me an NDA",
              button: "Send message",
            },
          }}
        />
      </main>
      <Footer />
    </>
  );
}
