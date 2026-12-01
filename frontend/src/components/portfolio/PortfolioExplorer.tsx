"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { platformFilters, type Platform, type Project } from "@/lib/portfolio";
import type { Content } from "@/lib/content";
import { ArrowIcon } from "../ui";
import ProjectMockup from "./ProjectMockup";

/* ------------------------------------------------------------------ */
/* Small pieces                                                        */
/* ------------------------------------------------------------------ */

function PlatformBadge({ p }: { p: Platform }) {
  const path =
    p === "iOS" ? (
      <path d="M16.5 12.6c0-2.2 1.8-3.2 1.9-3.3-1-1.5-2.6-1.7-3.2-1.7-1.4-.1-2.7.8-3.4.8-.7 0-1.8-.8-2.9-.8A4.4 4.4 0 005.2 10c-1.6 2.7-.4 6.7 1.1 8.9.7 1.1 1.6 2.3 2.7 2.2 1.1 0 1.5-.7 2.8-.7s1.7.7 2.9.7 1.9-1.1 2.6-2.2c.8-1.2 1.1-2.4 1.2-2.5-.1 0-2-.8-2-3.8zM14.3 6.1c.6-.7 1-1.7.9-2.7-.9 0-2 .6-2.6 1.3-.6.6-1.1 1.6-.9 2.6 1 .1 2-.5 2.6-1.2z" fill="currentColor" />
    ) : p === "Android" ? (
      <path d="M7 9.5h10v7.5a1 1 0 01-1 1h-1v2.5a1 1 0 01-2 0V18h-2v2.5a1 1 0 01-2 0V18H8a1 1 0 01-1-1zM5 10a1 1 0 012 0v5a1 1 0 01-2 0zm12 0a1 1 0 012 0v5a1 1 0 01-2 0zM7.2 8.5a4.8 4.8 0 019.6 0zM9 4.5l1 1.6M15 4.5l-1 1.6" fill="currentColor" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" />
    ) : (
      <>
        <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M3.5 12h17M12 3.5c2.3 2.4 3.4 5.2 3.4 8.5s-1.1 6.1-3.4 8.5c-2.3-2.4-3.4-5.2-3.4-8.5s1.1-6.1 3.4-8.5z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      </>
    );
  return (
    <span title={p} className="grid h-8 w-8 place-items-center rounded-full bg-white/95 text-ink shadow-[0_6px_14px_-6px_rgba(0,0,0,0.5)]">
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">{path}</svg>
      <span className="sr-only">{p}</span>
    </span>
  );
}

function Check({ checked, label, count, onChange }: { checked: boolean; label: string; count: number; onChange: () => void }) {
  return (
    <label className="group flex cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 text-[15px] text-ink/85 transition hover:bg-soft">
      <input type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" />
      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md border-2 border-line bg-white transition peer-checked:border-brand-violet peer-checked:bg-brand-violet peer-focus-visible:ring-2 peer-focus-visible:ring-brand-violet/40">
        <svg viewBox="0 0 20 20" className={`h-3 w-3 text-white ${checked ? "" : "opacity-0"}`} fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
          <path d="M4.5 10.5l3.5 3.5 7.5-8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="flex-1">{label}</span>
      <span className="text-xs text-muted">{count}</span>
    </label>
  );
}

function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-[22px] border border-line bg-white p-2.5 shadow-[0_18px_40px_-30px_rgba(29,21,48,0.5)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-28px_rgba(91,31,168,0.5)]">
      {/* visual */}
      <div
        className={`relative flex aspect-[4/3] justify-center overflow-hidden rounded-[16px] ${p.kind === "phone" ? "items-start pt-14" : "items-end pt-12"}`}
        style={{ background: `radial-gradient(circle at 30% 20%, ${p.accent2}55, transparent 55%), linear-gradient(150deg, ${p.accent}22, ${p.accent2}33)` }}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff80_1px,transparent_1px)] bg-[size:14px_14px] opacity-40" />
        <div className="absolute right-3 top-3 z-10 flex gap-1.5">
          {p.platforms.map((pl) => (
            <PlatformBadge key={pl} p={pl} />
          ))}
        </div>
        <span className="absolute left-3 top-3 z-10 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-ink">{p.industry}</span>
        <ProjectMockup
          p={p}
          className={`transition duration-500 ${p.kind === "phone" ? "!w-[34%] group-hover:-translate-y-2 group-hover:rotate-[-3deg]" : "translate-y-3 group-hover:-translate-y-1 group-hover:scale-[1.03]"}`}
        />
      </div>

      {/* copy */}
      <div className="flex flex-1 flex-col px-2.5 pb-2 pt-4">
        <p className="text-xs font-semibold uppercase tracking-[0.1em]" style={{ color: p.accent === "#1d1530" ? "#5b1fa8" : p.accent }}>{p.tagline}</p>
        <h3 className="mt-1 text-xl font-semibold text-ink">{p.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">{p.summary}</p>
        <div className="mt-4 flex items-end justify-between gap-3">
          <ul className="flex flex-wrap gap-1.5">
            {p.tech.map((t) => (
              <li key={t} className="rounded-full bg-soft px-2.5 py-1 text-[11px] font-medium text-ink/80">{t}</li>
            ))}
          </ul>
          <Link href="#contact" aria-label={`Ask about ${p.name}`} className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-white transition group-hover:bg-brand-gradient">
            <ArrowIcon className="-rotate-45" />
          </Link>
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Explorer                                                            */
/* ------------------------------------------------------------------ */

const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

export default function PortfolioExplorer({ projects, showcaseIntro }: { projects: Project[]; showcaseIntro: Content["portfolio"]["showcaseIntro"] }) {
  const techFilters = Array.from(new Set(projects.flatMap((p) => p.tech))).sort();
  const industryFilters = Array.from(new Set(projects.map((p) => p.industry))).sort();
  const [tech, setTech] = useState<string | null>(null);
  const [industries, setIndustries] = useState<string[]>([]);
  const [platforms, setPlatforms] = useState<Platform[]>([]);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const visible = useMemo(
    () =>
      projects.filter(
        (p) =>
          (!tech || p.tech.includes(tech)) &&
          (industries.length === 0 || industries.includes(p.industry)) &&
          (platforms.length === 0 || platforms.some((pl) => p.platforms.includes(pl)))
      ),
    [projects, tech, industries, platforms]
  );

  const activeCount = (tech ? 1 : 0) + industries.length + platforms.length;
  const reset = () => {
    setTech(null);
    setIndustries([]);
    setPlatforms([]);
  };

  const sidebar = (
    <div className="space-y-6">
      <div>
        <p className="text-lg font-semibold text-gradient">Industry</p>
        <div className="mt-3 h-px bg-line" />
        <div className="mt-3 max-h-[340px] space-y-0.5 overflow-y-auto pr-1">
          {industryFilters.map((i) => (
            <Check key={i} label={i} checked={industries.includes(i)} count={projects.filter((p) => p.industry === i).length} onChange={() => setIndustries((l) => toggle(l, i))} />
          ))}
        </div>
      </div>
      <div>
        <p className="text-lg font-semibold text-gradient">Platform</p>
        <div className="mt-3 h-px bg-line" />
        <div className="mt-3 space-y-0.5">
          {platformFilters.map((pl) => (
            <Check key={pl} label={pl} checked={platforms.includes(pl)} count={projects.filter((p) => p.platforms.includes(pl)).length} onChange={() => setPlatforms((l) => toggle(l, pl))} />
          ))}
        </div>
      </div>
      {activeCount > 0 && (
        <button type="button" onClick={reset} className="w-full rounded-xl border-2 border-brand-violet/30 py-2 text-sm font-semibold text-brand-violet transition hover:bg-soft">
          Clear all filters ({activeCount})
        </button>
      )}
    </div>
  );

  return (
    <section id="projects" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 xl:px-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold leading-tight text-ink sm:text-4xl xl:text-[2.75rem]">
            {showcaseIntro.title} <span className="text-gradient">{showcaseIntro.highlight}</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink/70 sm:text-lg">{showcaseIntro.text}</p>
        </div>

        {/* technology pills */}
        <div role="group" aria-label="Filter by technology" className="-mx-5 mt-10 flex gap-2.5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">
          {[null, ...techFilters].map((t) => {
            const on = tech === t;
            return (
              <button
                key={t ?? "all"}
                type="button"
                aria-pressed={on}
                onClick={() => setTech(t)}
                className={`shrink-0 whitespace-nowrap rounded-full border-2 px-5 py-2 text-sm font-medium transition ${
                  on ? "border-transparent bg-cta-gradient text-white shadow-[0_10px_24px_-12px_rgba(74,35,176,0.8)]" : "border-brand-blue/25 bg-white text-ink hover:border-brand-blue/60"
                }`}
              >
                {t ?? "All"}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[270px_1fr]">
          {/* sidebar (desktop) */}
          <aside className="hidden self-start rounded-[22px] border border-line bg-white p-5 shadow-[0_18px_40px_-32px_rgba(29,21,48,0.5)] lg:sticky lg:top-28 lg:block">{sidebar}</aside>

          <div>
            {/* toolbar */}
            <div className="mb-5 flex items-center justify-between gap-3">
              <p className="text-sm text-muted" aria-live="polite">
                Showing <strong className="text-ink">{visible.length}</strong> of {projects.length} projects
                {tech && (
                  <>
                    {" "}in <strong className="text-ink">{tech}</strong>
                  </>
                )}
              </p>
              <button
                type="button"
                onClick={() => setFiltersOpen((v) => !v)}
                aria-expanded={filtersOpen}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink lg:hidden"
              >
                Filters {activeCount > 0 && <span className="rounded-full bg-brand-violet px-1.5 text-xs text-white">{activeCount}</span>}
              </button>
            </div>
            {filtersOpen && <div className="mb-6 rounded-[22px] border border-line bg-white p-5 lg:hidden">{sidebar}</div>}

            {visible.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {visible.map((p) => (
                  <ProjectCard key={p.name} p={p} />
                ))}
              </div>
            ) : (
              <div className="grid place-items-center rounded-[22px] border border-dashed border-line bg-soft px-6 py-16 text-center">
                <p className="text-lg font-semibold text-ink">No projects match these filters yet</p>
                <p className="mt-2 max-w-sm text-sm text-muted">Try another combination — or tell us what you&apos;re building and we&apos;ll show you relevant work.</p>
                <div className="mt-5 flex gap-3">
                  <button type="button" onClick={reset} className="rounded-full border-2 border-brand-violet px-5 py-2 text-sm font-semibold text-brand-violet">Clear filters</button>
                  <Link href="#contact" className="rounded-full bg-cta-gradient px-5 py-2 text-sm font-semibold text-white">Talk to us</Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
