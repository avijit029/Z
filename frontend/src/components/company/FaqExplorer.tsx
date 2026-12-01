"use client";

import { useMemo, useState } from "react";
import type { FaqCategory } from "@/lib/company";
import { Glyph } from "./ui";

export default function FaqExplorer({ categories }: { categories: FaqCategory[] }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("all");
  const [open, setOpen] = useState<string | null>(`${categories[0].id}-0`);

  const q = query.trim().toLowerCase();
  const shown = useMemo(
    () =>
      categories
        .filter((c) => active === "all" || c.id === active)
        .map((c) => ({ ...c, items: c.items.map((it, i) => ({ ...it, key: `${c.id}-${i}` })).filter((it) => !q || `${it.q} ${it.a}`.toLowerCase().includes(q)) }))
        .filter((c) => c.items.length),
    [categories, active, q],
  );
  const total = shown.reduce((n, c) => n + c.items.length, 0);

  return (
    <div className="mx-auto w-full max-w-[1280px] px-5 py-14 sm:px-8 sm:py-16">
      {/* search */}
      <label className="relative mx-auto block max-w-2xl">
        <span className="sr-only">Search questions</span>
        <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
        </svg>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search questions — e.g. pricing, NDA, integrations"
          className="w-full rounded-full bg-white py-4 pl-14 pr-6 text-base text-ink shadow-[0_20px_44px_-30px_rgba(29,21,48,0.6)] outline-none ring-1 ring-line transition placeholder:text-muted focus:ring-2 focus:ring-brand-violet"
        />
      </label>

      <div className="mt-12 grid gap-10 lg:grid-cols-[260px_1fr]">
        {/* categories */}
        <nav aria-label="FAQ categories" className="lg:sticky lg:top-28 lg:self-start">
          <ul className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {[{ id: "all", title: "All questions", icon: "news" }, ...categories].map((c) => {
              const on = active === c.id;
              return (
                <li key={c.id} className="shrink-0">
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setActive(c.id)}
                    className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-[15px] font-semibold transition ${on ? "bg-brand-gradient text-white shadow-[0_14px_30px_-16px_rgba(74,35,176,0.9)]" : "text-ink hover:bg-soft"}`}
                  >
                    <span className={`grid h-8 w-8 place-items-center rounded-xl ${on ? "bg-white/20" : "bg-soft text-brand-violet"}`}>
                      <Glyph name={c.icon} className="h-4 w-4" strokeWidth={2} />
                    </span>
                    <span className="whitespace-nowrap">{c.title}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* questions */}
        <div aria-live="polite">
          <p className="text-sm text-muted">{total} {total === 1 ? "question" : "questions"}</p>
          {shown.length === 0 && (
            <div className="mt-6 rounded-[24px] bg-soft p-10 text-center">
              <p className="text-lg font-semibold text-ink">No matching questions</p>
              <p className="mt-2 text-muted">Try another word, or ask us directly — we&apos;ll get back to you quickly.</p>
            </div>
          )}
          {shown.map((c) => (
            <section key={c.id} className="mt-6 first:mt-4" aria-labelledby={`faq-cat-${c.id}`}>
              <h2 id={`faq-cat-${c.id}`} className="mb-3 text-xl font-semibold text-ink">{c.title}</h2>
              <div className="space-y-3">
                {c.items.map((it) => {
                  const on = open === it.key;
                  return (
                    <div key={it.key} className={`rounded-[22px] ring-1 transition duration-300 ${on ? "bg-white shadow-[0_20px_44px_-28px_rgba(91,31,168,0.55)] ring-brand-violet/25" : "bg-soft ring-transparent hover:ring-brand-violet/15"}`}>
                      <h3>
                        <button
                          type="button"
                          aria-expanded={on}
                          aria-controls={`a-${it.key}`}
                          id={`q-${it.key}`}
                          onClick={() => setOpen(on ? null : it.key)}
                          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-base font-semibold text-ink sm:text-lg"
                        >
                          {it.q}
                          <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition duration-300 ${on ? "rotate-45 bg-brand-gradient text-white" : "bg-white text-brand-violet"}`} aria-hidden="true">
                            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2">
                              <path d="M10 4v12M4 10h12" strokeLinecap="round" />
                            </svg>
                          </span>
                        </button>
                      </h3>
                      <div id={`a-${it.key}`} role="region" aria-labelledby={`q-${it.key}`} className={`grid transition-all duration-300 ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                        <div className="overflow-hidden">
                          <p className="px-6 pb-6 text-[15px] leading-relaxed text-ink/80">{it.a}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
