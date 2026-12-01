"use client";

import { useEffect, useState } from "react";
import type { WorkshopContent } from "@/lib/workshop";
import { icons } from "../icons";

function Check() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 text-brand-blue" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
      <path d="M4 12.5l5 5L20 6.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function StatCarousel({ stats }: { stats: NonNullable<WorkshopContent["why"]["stats"]> }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((x) => (x + 1) % stats.length), 4500);
    return () => clearInterval(id);
  }, [paused, stats.length]);

  return (
    <div
      className="relative flex min-h-[300px] flex-col overflow-hidden rounded-[28px] bg-soft p-7 sm:p-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-purple/15 blur-3xl" />
      <div className="relative flex-1" aria-live="polite">
        {stats.map((s, k) => (
          <div key={s.title} hidden={k !== i} className="cc-card-in">
            <p className="text-5xl font-medium tracking-tight text-gradient sm:text-6xl">{s.value}</p>
            <p className="mt-4 text-xl font-semibold text-ink">{s.title}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink/75">{s.text}</p>
          </div>
        ))}
      </div>
      <div className="relative mt-6 flex justify-center gap-2.5">
        {stats.map((s, k) => (
          <button
            key={s.title}
            type="button"
            aria-label={`Show highlight ${k + 1}`}
            aria-current={k === i}
            onClick={() => setI(k)}
            className={`h-2.5 rounded-full transition-all ${k === i ? "w-7 bg-brand-violet" : "w-2.5 bg-brand-violet/25"}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function WorkshopWhy({ w }: { w: WorkshopContent }) {
  const { intro, why } = w;
  return (
    <>
      {/* intro + checklist */}
      {intro && (
      <section className="mx-auto grid w-full max-w-[1280px] gap-8 px-5 pt-12 sm:px-8 sm:pt-14 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <p className="text-base leading-relaxed text-ink/85 sm:text-lg sm:leading-[1.75]">{intro.text}</p>
        <ul className="space-y-4 self-center">
          {intro.checks.map((c) => (
            <li key={c} className="flex items-center gap-4 text-base text-ink sm:text-lg">
              <Check /> {c}
            </li>
          ))}
        </ul>
      </section>
      )}

      {/* why */}
      {why.variant === "cards" ? (
        <section className="mx-auto w-full max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16">
          <h2 className="max-w-3xl text-3xl font-semibold leading-tight text-ink sm:text-[2.5rem]">{why.title}</h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink/80 sm:text-lg">{why.subtitle}</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {why.points.map((p) => (
              <article
                key={p.title}
                className="group relative overflow-hidden rounded-[24px] bg-[linear-gradient(135deg,#f6f3ff_0%,#f2f6ff_100%)] p-7 ring-1 ring-transparent transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_44px_-26px_rgba(91,31,168,0.55)] hover:ring-brand-violet/20 sm:p-8"
              >
                {p.icon && (
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-6 -top-6 h-36 w-36 text-brand-violet/[0.08] transition duration-500 group-hover:rotate-6 group-hover:text-brand-violet/[0.14]"
                  >
                    {icons[p.icon]}
                  </svg>
                )}
                <h3 className="relative text-xl font-semibold text-ink sm:text-[1.35rem]">{p.title}</h3>
                <p className="relative mt-3 text-[15px] leading-relaxed text-ink/80 sm:text-base">{p.text}</p>
              </article>
            ))}
          </div>
        </section>
      ) : (

      <section className="mx-auto w-full max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 className="text-3xl font-semibold leading-tight text-ink sm:text-[2.5rem]">{why.title}</h2>
          <p className="text-base leading-relaxed text-ink/80 sm:text-lg">{why.subtitle}</p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.45fr_0.75fr] lg:items-center lg:gap-10">
          <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {why.points.map((p) => (
              <article key={p.title}>
                <h3 className="flex items-center gap-4 text-lg font-semibold text-ink sm:text-xl">
                  <span className="h-3.5 w-3.5 shrink-0 rounded-full bg-brand-gradient" />
                  {p.title}
                </h3>
                <p className="mt-3 pl-[30px] text-[15px] leading-relaxed text-ink/80">{p.text}</p>
              </article>
            ))}
          </div>
          {why.stats && <StatCarousel stats={why.stats} />}
        </div>
      </section>
      )}
    </>
  );
}
