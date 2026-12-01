"use client";

import { useState } from "react";
import type { WorkshopContent } from "@/lib/workshop";

export default function WorkshopFaq({ w }: { w: Pick<WorkshopContent, "faq"> }) {
  const [open, setOpen] = useState<number | null>(0);
  const { faq } = w;
  if (!faq) return null;

  return (
    <section className="mx-auto w-full max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16">
      <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
        <h2 className="text-3xl font-semibold leading-tight text-ink sm:text-[2.5rem]">{faq.title}</h2>
        <p className="text-base leading-relaxed text-ink/80 sm:text-lg">{faq.subtitle}</p>
      </div>

      <div className="mt-10 grid items-start gap-4 lg:grid-cols-2">
        {faq.items.map((item, i) => {
          const on = open === i;
          return (
            <div
              key={item.q}
              className={`rounded-[22px] ring-1 transition duration-300 ${
                on ? "bg-white shadow-[0_20px_44px_-28px_rgba(91,31,168,0.55)] ring-brand-violet/25" : "bg-soft ring-transparent hover:ring-brand-violet/15"
              }`}
            >
              <h3>
                <button
                  type="button"
                  id={`faq-q-${i}`}
                  aria-expanded={on}
                  aria-controls={`faq-a-${i}`}
                  onClick={() => setOpen(on ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-base font-semibold text-ink sm:text-lg"
                >
                  {item.q}
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition duration-300 ${
                      on ? "rotate-45 bg-brand-gradient text-white" : "bg-white text-brand-violet"
                    }`}
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M10 4v12M4 10h12" strokeLinecap="round" />
                    </svg>
                  </span>
                </button>
              </h3>
              <div
                id={`faq-a-${i}`}
                role="region"
                aria-labelledby={`faq-q-${i}`}
                className={`grid transition-all duration-300 ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 text-[15px] leading-relaxed text-ink/80">{item.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
