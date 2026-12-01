import Link from "next/link";
import type { WorkshopContent } from "@/lib/workshop";
import { icons } from "../icons";
import { Sparkle } from "./WorkshopHero";

function DeliverableCards({ d }: { d: WorkshopContent["deliverables"] }) {
  return (
    <section className="mx-auto w-full max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16">
      <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
        <h2 className="text-3xl font-semibold leading-tight text-ink sm:text-[2.5rem]">{d.title}</h2>
        <p className="text-base leading-relaxed text-ink/80 sm:text-lg">{d.subtitle}</p>
      </div>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {d.items.map((it, i) => (
          <article
            key={it.title}
            className="group relative overflow-hidden rounded-[24px] bg-[linear-gradient(135deg,#f6f3ff_0%,#f2f6ff_100%)] p-7 ring-1 ring-transparent transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_44px_-26px_rgba(91,31,168,0.55)] hover:ring-brand-violet/20"
          >
            {/* watermark icon */}
            {it.icon && (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="pointer-events-none absolute -right-5 -top-5 h-32 w-32 text-brand-violet/[0.08] transition duration-500 group-hover:rotate-6 group-hover:text-brand-violet/[0.14]"
              >
                {icons[it.icon]}
              </svg>
            )}
            <span className="relative text-xs font-semibold text-brand-violet/60">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="relative mt-2 text-xl font-semibold text-ink">{it.title}</h3>
            {it.text && <p className="relative mt-3 text-[15px] leading-relaxed text-ink/80">{it.text}</p>}
          </article>
        ))}
      </div>
    </section>
  );
}

function DeliverableChecks({ d }: { d: WorkshopContent["deliverables"] }) {
  return (
    <section className="mx-auto w-full max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16">
      <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
        <h2 className="text-3xl font-semibold leading-tight text-ink sm:text-[2.5rem]">{d.title}</h2>
        <p className="text-base leading-relaxed text-ink/80 sm:text-lg">{d.subtitle}</p>
      </div>
      <div className="mt-10 grid gap-x-14 gap-y-10 md:grid-cols-2">
        {d.items.map((it) => (
          <article key={it.title} className="group flex gap-4">
            <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-gradient text-white shadow-[0_8px_18px_-8px_rgba(138,43,226,0.8)] transition group-hover:scale-110">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div>
              <h3 className="text-xl font-semibold leading-snug text-ink transition group-hover:text-brand-violet sm:text-[1.45rem]">{it.title}</h3>
              {it.text && <p className="mt-3 text-[15px] leading-relaxed text-ink/80 sm:text-base">{it.text}</p>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function WorkshopDeliverables({ w }: { w: WorkshopContent }) {
  const { deliverables } = w;
  if (deliverables.variant === "cards") return <DeliverableCards d={deliverables} />;
  if (deliverables.variant === "checks") return <DeliverableChecks d={deliverables} />;
  return (
    <section className="mx-auto w-full max-w-[1280px] px-5 py-12 sm:px-8 sm:py-16">
      <h2 className="text-3xl font-semibold leading-tight text-ink sm:text-[2.5rem]">{deliverables.title}</h2>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink/80 sm:text-lg">{deliverables.subtitle}</p>

      <div className="mt-6">
        {deliverables.items.map((d, i) => (
          <article
            key={d.title}
            className={`group grid gap-4 py-7 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 ${i > 0 ? "border-t-[6px] border-soft" : ""}`}
          >
            <div className="flex items-start gap-5">
              <span className="mt-1 text-sm font-semibold text-brand-violet/60">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-xl font-semibold leading-tight text-ink transition group-hover:text-brand-violet sm:text-[1.7rem]">{d.title}</h3>
            </div>
            <ul className="space-y-3 self-center">
              {(d.points ?? []).map((p) => (
                <li key={p} className="flex gap-4 text-[15px] leading-relaxed text-ink/85 sm:text-base">
                  <span className="mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full bg-brand-gradient" />
                  {p}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export function WorkshopCta({ w }: { w: WorkshopContent }) {
  const { cta } = w;
  return (
    <section className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 xl:px-16">
      <div className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(100deg,#d6b3ff_0%,#e6cdfa_32%,#c9b4ff_60%,#9fb2f5_100%)] px-7 py-10 sm:rounded-[40px] sm:px-14 sm:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.2] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
          }}
        />
        {/* decorative sparkles */}
        <Sparkle className="cc-spin pointer-events-none absolute -bottom-10 right-[4%] hidden h-52 w-52 text-brand-purple/30 [animation-duration:40s] sm:block" />
        <Sparkle className="pointer-events-none absolute bottom-10 right-[22%] hidden h-14 w-14 animate-pulse text-brand-blue/30 sm:block" />
        <Sparkle className="pointer-events-none absolute bottom-28 right-[25%] hidden h-6 w-6 text-brand-purple/40 sm:block" />

        <div className="relative grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-16">
          <p className="order-2 max-w-xl text-base leading-relaxed text-ink/85 sm:text-lg lg:order-1">{cta.text}</p>
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl font-semibold leading-tight text-ink sm:text-[2.5rem]">{cta.title}</h2>
            <Link
              href={cta.button.href}
              className="mt-5 inline-flex items-center justify-center rounded-full bg-cta-gradient px-9 py-3.5 text-[15px] font-semibold text-white shadow-[0_14px_30px_-14px_rgba(74,35,176,0.9)] transition hover:-translate-y-0.5"
            >
              {cta.button.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
