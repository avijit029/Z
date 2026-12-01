import type { WorkshopContent } from "@/lib/workshop";
import ProjectMockup from "../portfolio/ProjectMockup";

export default function WorkshopCases({ w }: { w: WorkshopContent }) {
  const { cases } = w;
  if (!cases) return null;
  return (
    <section className="mx-auto w-full max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16">
      <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
        <h2 className="text-3xl font-semibold leading-tight text-ink sm:text-[2.5rem]">{cases.title}</h2>
        <p className="text-base leading-relaxed text-ink/80 sm:text-lg">{cases.subtitle}</p>
      </div>

      <div className="mt-10 space-y-12">
        {cases.items.map((c) => (
          <article key={c.title} className="grid items-center gap-8 lg:grid-cols-[1fr_1fr] lg:gap-14">
            {/* visual */}
            <div className="relative overflow-hidden rounded-[28px] p-6 sm:p-8" style={{ background: c.tint }}>
              <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full blur-3xl" style={{ background: `${c.mockup.accent}22` }} />
              <div className="relative mx-auto flex max-w-[440px] justify-center transition duration-500 hover:-translate-y-1 hover:rotate-[-0.5deg]">
                <ProjectMockup p={c.mockup} className="!w-full" />
              </div>
            </div>

            {/* copy */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-base text-muted sm:text-lg">{c.label}</span>
                <span className="flex gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-soft px-4 py-1.5 text-sm text-ink/70">
                    <span aria-hidden="true">{c.flag}</span> {c.country}
                  </span>
                  <span className="rounded-full bg-soft px-4 py-1.5 text-sm text-ink/70">{c.industry}</span>
                </span>
              </div>
              <h3 className="mt-4 text-2xl font-semibold leading-tight text-ink sm:text-[2.1rem]">{c.title}</h3>
              <p className="mt-5 text-base font-semibold leading-snug text-ink sm:text-lg">{c.challengesTitle}</p>
              <ul className="mt-4 space-y-3">
                {c.points.map((p) => (
                  <li key={p} className="flex gap-3.5 text-[15px] leading-relaxed text-ink/85 sm:text-base">
                    <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-ink" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
