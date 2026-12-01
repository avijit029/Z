import Link from "next/link";
import { getContent } from "@/lib/content";
import type { WorkshopContent } from "@/lib/workshop";
import { icons } from "../icons";

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

export function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2c.6 4.6 2.4 7.4 10 10-7.6 2.6-9.4 5.4-10 10-.6-4.6-2.4-7.4-10-10 7.6-2.6 9.4-5.4 10-10z" />
    </svg>
  );
}

const logoColors = ["#0a4bb5", "#5b1fa8", "#1d1530", "#ff7a1a", "#6d0f87", "#0a4bb5", "#1d1530", "#8a2be2"];

export default async function WorkshopHero({ w }: { w: WorkshopContent }) {
  const { clientLogos } = (await getContent()).home;
  const h = w.hero;
  return (
    <>
      <section className="px-3 pt-3 sm:px-5 sm:pt-4">
        <div className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(105deg,#f1e8ff_0%,#e3d1ff_30%,#c9b1ff_52%,#d7defc_75%,#ffe5d3_100%)] sm:rounded-[40px]">
          {/* soft glows + grain */}
          <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-white/50 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 bottom-0 h-96 w-96 rounded-full bg-brand-blue/20 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-72 w-[34rem] -translate-x-1/2 rounded-full bg-brand-purple/20 blur-3xl" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.18] mix-blend-overlay"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
            }}
          />

          <div className="relative mx-auto w-full max-w-[1440px] px-5 pb-8 pt-7 sm:px-10 sm:pb-10 sm:pt-9 xl:px-16">
            {/* breadcrumb */}
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-ink/60 sm:text-[15px]">
                {h.breadcrumb.map((b, i) => (
                  <li key={b.label} className="flex items-center gap-2">
                    {b.href ? (
                      <Link href={b.href} className="transition hover:text-brand-violet">{b.label}</Link>
                    ) : (
                      <span aria-current="page" className="text-ink">{b.label}</span>
                    )}
                    {i < h.breadcrumb.length - 1 && <span aria-hidden="true">→</span>}
                  </li>
                ))}
              </ol>
            </nav>

            <h1 className="mt-6 text-[2.4rem] font-semibold leading-[1.05] tracking-[-0.02em] text-ink sm:mt-8 sm:text-[3.4rem] xl:text-[4.2rem]">
              {h.title}
            </h1>
            <p className="mt-4 max-w-4xl text-base leading-relaxed text-ink/85 sm:text-lg">{h.subtitle}</p>

            <div className="mt-7 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                <Link
                  href={h.primary.href}
                  className="inline-flex items-center justify-center rounded-full bg-cta-gradient px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_14px_30px_-14px_rgba(74,35,176,0.9)] transition hover:-translate-y-0.5"
                >
                  {h.primary.label}
                </Link>
                <Link
                  href={h.secondary.href}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white/45 px-6 py-3.5 text-[15px] font-semibold text-brand-violet ring-1 ring-white/70 backdrop-blur transition hover:bg-white/70"
                >
                  <Sparkle className="h-5 w-5 text-brand-blue" />
                  {h.secondary.label}
                </Link>
              </div>

              {h.tiles && (
              <ul className="flex gap-3">
                {h.tiles.map((t) => (
                  <li
                    key={t.label}
                    className="grid h-[92px] w-[92px] place-items-center rounded-2xl bg-white/90 p-2 text-center shadow-[0_12px_30px_-20px_rgba(29,21,48,0.5)] sm:h-[100px] sm:w-[100px]"
                  >
                    <Icon name={t.icon} className="h-8 w-8 text-brand-violet" />
                    <span className="whitespace-pre-line text-[12px] font-semibold leading-tight text-ink sm:text-[13px]">{t.label}</span>
                  </li>
                ))}
              </ul>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* partners strip */}
      <section aria-label={w.partnersLabel} className="mx-auto w-full max-w-[1440px] px-5 pt-4 sm:px-8 xl:px-16">
        <div className="flex items-center gap-8 overflow-hidden rounded-[24px] bg-soft px-6 py-4 sm:px-10">
          <p className="shrink-0 text-lg font-medium text-ink sm:text-xl">{w.partnersLabel}</p>
          <div className="relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
            <ul className="animate-marquee flex w-max">
              {[...clientLogos, ...clientLogos].map((name, i) => (
                <li
                  key={i}
                  aria-hidden={i >= clientLogos.length}
                  className="mr-14 flex shrink-0 items-center gap-2 whitespace-nowrap text-lg font-bold tracking-tight opacity-60 sm:text-xl"
                  style={{ color: logoColors[i % logoColors.length] }}
                >
                  <span className="h-4 w-4" style={{ background: logoColors[i % logoColors.length], borderRadius: i % 2 ? 999 : 5 }} />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
