"use client";

import Link from "next/link";
import { useState } from "react";
import type { WorkshopContent } from "@/lib/workshop";

export default function WorkshopApproach({ w }: { w: WorkshopContent }) {
  const { approach } = w;
  const [active, setActive] = useState(0);
  const step = approach.steps[active];

  return (
    <section className="bg-[linear-gradient(180deg,#fff_0%,#faf8ff_100%)]">
      <div className="mx-auto w-full max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 className="text-3xl font-semibold leading-tight text-ink sm:text-[2.5rem]">{approach.title}</h2>
          <p className="text-base leading-relaxed text-ink/80 sm:text-lg">{approach.subtitle}</p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-14">
          {/* step list */}
          <ol role="tablist" aria-label="Workshop stages" className="relative">
            <span aria-hidden="true" className="absolute bottom-9 left-[31px] top-9 w-px bg-line" />
            {approach.steps.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.title} className="relative py-2">
                  <button
                    type="button"
                    role="tab"
                    id={`step-tab-${i}`}
                    aria-selected={on}
                    aria-controls="step-panel"
                    onClick={() => setActive(i)}
                    className="group flex w-full items-center gap-5 text-left"
                  >
                    <span
                      className={`relative grid h-16 w-16 shrink-0 place-items-center rounded-full text-2xl font-semibold transition duration-300 ${
                        on ? "bg-brand-gradient text-white shadow-[0_14px_30px_-12px_rgba(138,43,226,0.7)]" : "bg-soft text-ink/50 group-hover:text-brand-violet"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={`text-base font-semibold transition sm:text-lg ${on ? "text-brand-violet" : "text-ink group-hover:text-brand-violet"}`}>{s.title}</span>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* detail panel */}
          <div
            id="step-panel"
            role="tabpanel"
            aria-labelledby={`step-tab-${active}`}
            className="relative min-h-[260px] overflow-hidden rounded-[28px] bg-soft p-7 sm:p-10"
          >
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-brand-orange/10 blur-3xl" />
            <div key={active} className="cc-card-in relative">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-violet">
                Stage {String(active + 1).padStart(2, "0")} / {String(approach.steps.length).padStart(2, "0")}
              </p>
              <h3 className="mt-3 text-2xl font-semibold text-ink sm:text-[1.8rem]">{step.title}</h3>
              {step.text.split("\n\n").map((para) => (
                <p key={para.slice(0, 24)} className="mt-4 text-[15px] leading-[1.75] text-ink/80 sm:text-base">
                  {para}
                </p>
              ))}
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setActive((a) => Math.max(0, a - 1))}
                  disabled={active === 0}
                  className="rounded-full border border-line bg-white px-5 py-2 text-sm font-medium text-ink transition hover:border-brand-violet/50 disabled:opacity-40"
                >
                  ← Previous
                </button>
                <button
                  type="button"
                  onClick={() => setActive((a) => Math.min(approach.steps.length - 1, a + 1))}
                  disabled={active === approach.steps.length - 1}
                  className="rounded-full bg-cta-gradient px-5 py-2 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-40"
                >
                  Next stage →
                </button>
                {approach.cta && (
                  <Link
                    href={approach.cta.href}
                    className="ml-auto inline-flex items-center gap-2 rounded-full bg-[#ece7ff] px-5 py-2 text-sm font-semibold text-brand-violet transition hover:bg-brand-violet hover:text-white"
                  >
                    {approach.cta.label} <span aria-hidden="true">→</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
