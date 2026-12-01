import Link from "next/link";
import { getContent } from "@/lib/content";
import { ArrowIcon } from "../ui";
import ProjectMockup from "./ProjectMockup";


export default async function PortfolioHero() {
  const { portfolio, projects } = await getContent();
  const h = portfolio.portfolioHero;
  const collage = [projects[1], projects[0], projects[3]].filter(Boolean); // browser · phone · browser
  const industryFilters = Array.from(new Set(projects.map((p) => p.industry)));
  const techFilters = Array.from(new Set(projects.flatMap((p) => p.tech)));
  // counts are derived from the page's own data, not marketing claims
  const facts = [
    { value: projects.length, label: "Featured projects" },
    { value: industryFilters.length, label: "Industries" },
    { value: techFilters.length, label: "Technologies" },
  ];

  return (
    <section className="relative overflow-hidden bg-[#0d0820] text-white">
      {/* grid + glows */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_30%_40%,#000_20%,transparent_75%)]" />
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-brand-blue/40 blur-[120px]" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-[28rem] w-[28rem] rounded-full bg-brand-purple/35 blur-[130px]" />

      <div className="relative mx-auto grid w-full max-w-[1440px] items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_1fr] xl:px-16">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" /> {h.eyebrow}
          </span>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.1] sm:text-5xl xl:text-6xl">
            {h.title}
            <span className="mt-2 block bg-[linear-gradient(90deg,#7aa2ff,#c08bff_50%,#ff9a4d)] bg-clip-text text-transparent">{h.highlight}</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">{h.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={h.primary.href} className="inline-flex items-center gap-2 rounded-full bg-cta-gradient px-7 py-3.5 text-sm font-semibold shadow-[0_12px_30px_-12px_rgba(74,35,176,0.9)] transition hover:-translate-y-0.5">
              {h.primary.label} <ArrowIcon />
            </Link>
            <Link href={h.secondary.href} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10">
              {h.secondary.label}
            </Link>
          </div>
          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <span className="block text-3xl font-semibold">{f.value}</span>
                  <span className="text-sm text-white/55">{f.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* floating collage of project mock-ups */}
        <div className="relative hidden h-[420px] lg:block" aria-hidden="true">
          <div className="absolute left-[2%] top-[6%] w-[72%] -rotate-6 animate-float [animation-delay:-2s]">
            <div className="flex justify-center rounded-3xl bg-white/[0.06] p-5 ring-1 ring-white/10 backdrop-blur">
              <ProjectMockup p={collage[0]} className="!w-full" />
            </div>
          </div>
          <div className="absolute bottom-[2%] right-[4%] w-[62%] rotate-3 animate-float [animation-delay:-4s]">
            <div className="flex justify-center rounded-3xl bg-white/[0.06] p-5 ring-1 ring-white/10 backdrop-blur">
              <ProjectMockup p={collage[2]} className="!w-full" />
            </div>
          </div>
          <div className="absolute left-[40%] top-[20%] w-[30%] rotate-[8deg] animate-float">
            <ProjectMockup p={collage[1]} className="!w-full !min-w-0" />
          </div>
        </div>
      </div>
    </section>
  );
}
