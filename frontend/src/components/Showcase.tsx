import Link from "next/link";
import { getContent, type Content } from "@/lib/content";
import { ArrowIcon } from "./ui";

type Work = Content["home"]["showcase"]["work"][number];
type Story = Content["home"]["showcase"]["stories"][number];

/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */

function BrowserBar({ dark = false, label }: { dark?: boolean; label: string }) {
  return (
    <div className={`flex items-center gap-2 px-3 py-2 ${dark ? "bg-ink" : "border-b border-line bg-white"}`}>
      <span className="flex gap-1">
        <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
        <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
        <span className="h-2 w-2 rounded-full bg-[#28c840]" />
      </span>
      <span
        className={`ml-2 flex-1 truncate rounded-md px-2 py-0.5 text-[10px] ${dark ? "bg-white/10 text-white/70" : "bg-soft text-muted"}`}
      >
        {label}
      </span>
    </div>
  );
}

function slug(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

/* ------------------------------------------------------------------ */
/* Row 1 — workspace mockups                                           */
/* ------------------------------------------------------------------ */

function WorkCard({ w }: { w: Work }) {
  const max = Math.max(...w.bars);
  return (
    <figure className="group relative w-[260px] shrink-0 overflow-hidden rounded-2xl border border-white bg-white shadow-[0_18px_40px_-24px_rgba(29,21,48,0.45)] transition duration-300 hover:-translate-y-1.5 sm:w-[290px]">
      <BrowserBar label={`${slug(w.client)}.zinopha.app`} />

      {/* mock workspace */}
      <div className="flex h-[300px] text-[10px]">
        <aside className="flex w-10 flex-col items-center gap-2.5 border-r border-line bg-soft py-3">
          <span className="h-5 w-5 rounded-md" style={{ background: w.accent }} />
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className={`h-1.5 w-5 rounded-full ${i === 1 ? "" : "bg-line"}`} style={i === 1 ? { background: w.accent } : undefined} />
          ))}
        </aside>

        <div className="flex-1 space-y-3 p-3">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-ink">{w.module} Overview</span>
            <span className="rounded-full px-2 py-0.5 font-medium text-white" style={{ background: w.accent }}>
              Live
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {w.kpis.map(([label, value]) => (
              <div key={label} className="rounded-lg border border-line p-2">
                <p className="text-muted">{label}</p>
                <p className="mt-0.5 text-sm font-bold text-ink">{value}</p>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-line p-2">
            <p className="text-muted">Last 7 weeks</p>
            <div className="mt-2 flex h-16 items-end gap-1.5">
              {w.bars.map((b, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-t-sm"
                  style={{ height: `${(b / max) * 100}%`, background: w.accent, opacity: i === w.bars.length - 1 ? 1 : 0.35 }}
                />
              ))}
            </div>
          </div>

          <ul className="space-y-1.5">
            {w.rows.map((r) => (
              <li key={r} className="flex items-center gap-2 rounded-md bg-soft px-2 py-1.5 text-ink/80">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: w.accent }} />
                <span className="truncate">{r}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* hover caption */}
      <figcaption className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-ink/95 to-ink/70 px-4 py-3 text-white transition duration-300 group-hover:translate-y-0">
        <p className="text-sm font-semibold">{w.client}</p>
        <p className="text-xs text-white/70">
          {w.industry} · Zinopha {w.module}
        </p>
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Row 2 — success-story dashboards                                    */
/* ------------------------------------------------------------------ */

function AreaChart({ points, color, id }: { points: number[]; color: string; id: string }) {
  const W = 300;
  const H = 90;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const xy = points.map((p, i) => [(i / (points.length - 1)) * W, H - 8 - ((p - min) / (max - min || 1)) * (H - 20)] as const);
  const line = xy.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const [lx, ly] = xy[xy.length - 1];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-16 w-full" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.28" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={f} x1="0" x2={W} y1={H * f} y2={H * f} stroke="#e9e3f3" strokeDasharray="3 4" />
      ))}
      <path d={`${line} L${W} ${H} L0 ${H} Z`} fill={`url(#${id})`} />
      <path d={line} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <circle cx={lx} cy={ly} r="4" fill="#fff" stroke={color} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function StoryCard({ s, copy, href }: { s: Story; copy: number; href: string }) {
  return (
    <article className="group relative w-[260px] shrink-0 overflow-hidden rounded-2xl border border-white bg-white shadow-[0_18px_40px_-24px_rgba(29,21,48,0.45)] transition duration-300 hover:-translate-y-1.5 sm:w-[290px]">
      <BrowserBar dark label={`${slug(s.client)}.zinopha.app/results`} />

      {/* same footprint as the workspace cards above */}
      <div className="flex h-[300px] flex-col p-3 text-[10px]">
        <div className="flex items-center justify-between">
          <span className="rounded-full border-[1.5px] border-brand-orange/70 px-2 py-0.5 font-medium text-ink">Last 6 months</span>
          <span className="truncate pl-2 text-muted">{s.industry}</span>
        </div>

        {/* highlighted result — ring echoes an annotated report */}
        <div className="mt-3 inline-flex w-fit flex-col rounded-lg border-[1.5px] border-brand-orange/70 px-2.5 py-1.5">
          <span className="text-xl font-bold leading-tight tracking-tight" style={{ color: s.accent }}>
            {s.metric}
          </span>
          <span className="font-medium text-muted">{s.metricLabel}</span>
        </div>

        <div className="mt-2">
          <AreaChart points={s.points} color={s.accent} id={`sc-${slug(s.client)}-${copy}`} />
        </div>

        <dl className="mt-1 grid grid-cols-2 gap-2">
          {s.stats.map(([label, value]) => (
            <div key={label} className="rounded-lg border border-line px-2 py-1.5">
              <dt className="text-muted">{label}</dt>
              <dd className="mt-0.5 text-sm font-bold text-ink">{value}</dd>
            </div>
          ))}
        </dl>

        <h4 className="mt-3 line-clamp-2 text-[13px] font-semibold leading-snug text-ink">{s.headline}</h4>

        <div className="mt-auto flex items-center justify-between border-t border-line pt-2">
          <span className="text-[11px] font-semibold text-ink">{s.client}</span>
          <Link href={href} className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-violet">
            Read story <ArrowIcon className="h-3 w-3 transition group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>

      {/* hover caption with the client quote */}
      <figure className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-ink/95 to-ink/75 px-4 py-3 text-white transition duration-300 group-hover:translate-y-0">
        <blockquote className="text-xs leading-relaxed">“{s.quote}”</blockquote>
        <figcaption className="mt-1.5 text-[11px] font-semibold text-white/70">{s.client}</figcaption>
      </figure>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export default async function Showcase() {
  const { showcase } = (await getContent()).home;
  return (
    <section id="showcase" className="scroll-mt-24 bg-[linear-gradient(180deg,#fff_0%,#faf6f2_18%,#f6f1fb_100%)] py-12 sm:py-16">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 xl:px-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-base font-semibold tracking-[0.06em] text-brand-violet">{showcase.eyebrow}</p>
          <h2 className="mt-2 text-3xl font-semibold leading-tight text-ink sm:text-4xl xl:text-[2.75rem]">{showcase.title}</h2>
          <p className="mt-3 text-base leading-relaxed text-ink/80 sm:text-lg">{showcase.subtitle}</p>
        </div>

        <h3 className="mt-8 text-center text-xl font-semibold text-ink sm:text-2xl">{showcase.workTitle}</h3>
      </div>

      {/* auto-scrolling strip, pauses on hover */}
      <div className="relative mt-3 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
        <div className="flex w-max animate-marquee py-4 hover:[animation-play-state:paused] motion-reduce:animate-none" style={{ animationDuration: "48s" }}>
          {[0, 1].map((copy) => (
            <div key={copy} className="flex gap-6 pr-6" aria-hidden={copy === 1}>
              {showcase.work.map((w) => (
                <WorkCard key={`${copy}-${w.client}`} w={w} />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 xl:px-16">
        <div className="mt-10 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <h3 className="text-2xl font-semibold text-ink sm:text-3xl">{showcase.storiesTitle}</h3>
          <Link
            href={showcase.storiesCta.href}
            className="inline-flex items-center gap-2 rounded-full border-2 border-brand-violet bg-white px-5 py-2.5 text-sm font-semibold text-brand-violet transition hover:bg-soft"
          >
            {showcase.storiesCta.label} <ArrowIcon />
          </Link>
        </div>
      </div>

      {/* auto-scrolling strip, moves left → right, pauses on hover */}
      <div className="relative mt-3 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_5%,#000_95%,transparent)]">
        <div
          className="flex w-max animate-marquee py-4 hover:[animation-play-state:paused] motion-reduce:animate-none"
          style={{ animationDuration: "60s", animationDirection: "reverse" }}
        >
          {[0, 1].map((copy) => (
            <div key={copy} className="flex gap-6 pr-6" aria-hidden={copy === 1} inert={copy === 1}>
              {showcase.stories.map((s) => (
                <StoryCard key={`${copy}-${s.client}`} s={s} copy={copy} href={showcase.storiesCta.href} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
