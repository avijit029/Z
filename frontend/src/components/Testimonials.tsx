"use client";

import { useEffect, useState } from "react";
import { testimonials } from "@/lib/site";
import { Container, SectionHeading } from "./ui";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 6000);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section id="testimonials" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="Customers" title="Trusted by Teams That Move Fast" />
        <div
          className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-line bg-soft"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="flex transition-transform duration-700 ease-out" style={{ transform: `translateX(-${index * 100}%)` }}>
            {testimonials.map((t, i) => (
              <figure key={t.name} className="w-full shrink-0 p-8 sm:p-14" aria-hidden={i !== index}>
                <svg viewBox="0 0 32 32" className="h-10 w-10 text-brand-purple/40" fill="currentColor" aria-hidden="true">
                  <path d="M10 8C5.6 8 2 11.6 2 16v8h8v-8H6c0-2.2 1.8-4 4-4V8zm16 0c-4.4 0-8 3.6-8 8v8h8v-8h-4c0-2.2 1.8-4 4-4V8z" />
                </svg>
                <blockquote className="mt-5 text-xl font-medium leading-relaxed text-ink sm:text-2xl">“{t.quote}”</blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-mark-gradient font-bold text-white">
                    {t.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                  <span>
                    <span className="block font-semibold">{t.name}</span>
                    <span className="block text-sm text-muted">
                      {t.role}, {t.company}
                    </span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="flex justify-center gap-2 pb-8">
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                type="button"
                aria-label={`Show testimonial ${i + 1}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className={`h-2.5 rounded-full transition-all ${i === index ? "w-8 bg-brand-violet" : "w-2.5 bg-brand-violet/25"}`}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
