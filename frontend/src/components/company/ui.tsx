import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { icons } from "../icons";

/* Shared building blocks for the Company pages (About, FAQ, Press, Partners, Careers, Stories). */

export function Glyph({ name, className = "", strokeWidth = 1.8 }: { name: string; className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="M4 10h12M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
      <path d="M5 10.5l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PageShell({ children, jsonLd }: { children: React.ReactNode; jsonLd?: object | object[] }) {
  return (
    <>
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1280px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Heading({
  eyebrow,
  title,
  text,
  color = "#5b1fa8",
  light,
  center,
}: {
  eyebrow: string;
  title: React.ReactNode;
  text?: string;
  color?: string;
  light?: boolean;
  center?: boolean;
}) {
  const eyebrowEl = (
    <p className={`flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] ${center ? "justify-center" : ""}`} style={{ color: light ? "#fff" : color }}>
      <span className="h-4 w-1 rounded-full" style={{ background: color }} />
      {eyebrow}
    </p>
  );
  if (center)
    return (
      <div className="mx-auto max-w-3xl text-center">
        {eyebrowEl}
        <h2 className={`mt-3 text-3xl font-semibold leading-tight sm:text-[2.6rem] ${light ? "text-white" : "text-ink"}`}>{title}</h2>
        {text && <p className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? "text-white/70" : "text-ink/75"}`}>{text}</p>}
      </div>
    );
  return (
    <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
      <div>
        {eyebrowEl}
        <h2 className={`mt-3 text-3xl font-semibold leading-tight sm:text-[2.6rem] ${light ? "text-white" : "text-ink"}`}>{title}</h2>
      </div>
      {text && <p className={`text-base leading-relaxed sm:text-lg ${light ? "text-white/70" : "text-ink/75"}`}>{text}</p>}
    </div>
  );
}

type Cta = { label: string; href: string };

/** Gradient hero with breadcrumb; optional right-hand visual via `aside`. */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  subtitle,
  primary,
  secondary,
  aside,
  gradient = "linear-gradient(110deg,#eef1ff 0%,#e3d1ff 38%,#f3d9f0 70%,#ffe6d4 100%)",
  children,
}: {
  crumbs: { label: string; href?: string }[];
  eyebrow?: { icon: string; label: string };
  title: React.ReactNode;
  subtitle: string;
  primary?: Cta;
  secondary?: Cta;
  aside?: React.ReactNode;
  gradient?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="relative overflow-hidden rounded-[28px] sm:rounded-[40px]" style={{ background: gradient }}>
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-white/50 blur-3xl" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_75%_40%,#000_10%,transparent_70%)]"
          style={{ backgroundImage: "radial-gradient(#5b1fa855 1px, transparent 1px)", backgroundSize: "22px 22px" }}
        />
        <div className={`relative mx-auto grid w-full max-w-[1440px] grid-cols-[minmax(0,1fr)] items-center gap-10 px-5 pb-12 pt-7 sm:px-10 sm:pb-14 sm:pt-9 xl:px-16 ${aside ? "lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]" : ""}`}>
          <div className="min-w-0">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-ink/60 sm:text-[15px]">
                {crumbs.map((c, i) => (
                  <li key={c.label} className="flex items-center gap-2">
                    {c.href ? <Link href={c.href} className="transition hover:text-brand-violet">{c.label}</Link> : <span aria-current="page" className="text-ink">{c.label}</span>}
                    {i < crumbs.length - 1 && <span aria-hidden="true">→</span>}
                  </li>
                ))}
              </ol>
            </nav>
            {eyebrow && (
              <p className="mt-7 inline-flex items-center gap-2 rounded-full bg-white/70 py-1.5 pl-1.5 pr-4 text-[13px] font-semibold text-brand-violet ring-1 ring-white backdrop-blur">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-gradient text-white">
                  <Glyph name={eyebrow.icon} className="h-4 w-4" strokeWidth={2} />
                </span>
                {eyebrow.label}
              </p>
            )}
            <h1 className={`${eyebrow ? "mt-5" : "mt-7"} max-w-4xl text-[2.4rem] font-semibold leading-[1.05] tracking-[-0.02em] text-ink sm:text-[3.4rem] xl:text-[4rem]`}>{title}</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink/80 sm:text-lg">{subtitle}</p>
            {(primary || secondary) && (
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                {primary && (
                  <Link href={primary.href} className="inline-flex items-center justify-center gap-2 rounded-full bg-cta-gradient px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_14px_30px_-14px_rgba(74,35,176,0.9)] transition hover:-translate-y-0.5">
                    {primary.label} <Arrow className="h-4 w-4" />
                  </Link>
                )}
                {secondary && (
                  <Link href={secondary.href} className="inline-flex items-center justify-center rounded-full bg-white/55 px-6 py-3.5 text-[15px] font-semibold text-ink ring-1 ring-white/80 backdrop-blur transition hover:bg-white/80">
                    {secondary.label}
                  </Link>
                )}
              </div>
            )}
            {children}
          </div>
          {aside && <div className="min-w-0">{aside}</div>}
        </div>
      </div>
    </section>
  );
}

/** Dark call-to-action band used at the bottom of company pages. */
export function CtaBand({ title, text, primary, secondary }: { title: string; text: string; primary: Cta; secondary?: Cta }) {
  return (
    <section className="px-3 py-16 sm:px-5 sm:py-20">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[28px] bg-[#120b22] px-6 py-14 text-center sm:rounded-[40px] sm:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute -left-20 -top-24 h-96 w-96 rounded-full bg-brand-blue/40 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-brand-orange/25 blur-3xl" />
        <div className="relative mx-auto max-w-3xl">
          <h2 className="text-3xl font-semibold leading-tight text-white sm:text-[2.8rem]">{title}</h2>
          <p className="mt-4 text-base leading-relaxed text-white/70 sm:text-lg">{text}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href={primary.href} className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-brand-violet transition hover:-translate-y-0.5">
              {primary.label} <Arrow className="h-4 w-4" />
            </Link>
            {secondary && (
              <Link href={secondary.href} className="inline-flex items-center justify-center rounded-full px-7 py-3.5 text-[15px] font-semibold text-white ring-1 ring-white/30 transition hover:bg-white/10">
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
