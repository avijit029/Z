import Link from "next/link";
import { getContent } from "@/lib/content";
import { icons } from "../icons";
import { ArrowIcon } from "../ui";

// circuit traces radiating from the chip: [x1,y1,x2,y2,x3,y3]
const traces = [
  [150, 70, 150, 30, 90, 30], [170, 70, 170, 18, 230, 18], [190, 70, 190, 40, 260, 40],
  [150, 150, 150, 190, 80, 190], [170, 150, 170, 205, 240, 205], [190, 150, 190, 178, 280, 178],
  [130, 90, 70, 90, 40, 60], [130, 130, 60, 130, 30, 160], [210, 95, 270, 95, 300, 70], [210, 125, 280, 125, 310, 150],
];

const orbit = ["globe", "code", "cloud", "database", "lock", "chat"];

export default async function AiBanner() {
  const b = (await getContent()).portfolio.aiBanner;
  return (
    <section className="mx-auto w-full max-w-[1440px] px-5 pt-14 sm:px-8 xl:px-16">
      <div className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(110deg,#2a0d55_0%,#1a1454_45%,#0b2a6b_100%)] px-6 py-10 text-white sm:px-10 lg:py-12">
        {/* left: circuit chip */}
        <svg viewBox="0 0 340 220" className="pointer-events-none absolute -left-10 top-1/2 hidden h-[260px] -translate-y-1/2 opacity-90 md:block" aria-hidden="true">
          <defs>
            <linearGradient id="ai-trace" x1="0" x2="1">
              <stop offset="0%" stopColor="#c08bff" stopOpacity="0" />
              <stop offset="100%" stopColor="#c08bff" stopOpacity="0.8" />
            </linearGradient>
          </defs>
          {traces.map(([x1, y1, x2, y2, x3, y3], i) => (
            <g key={i}>
              <path d={`M${x1} ${y1} L${x2} ${y2} L${x3} ${y3}`} fill="none" stroke="url(#ai-trace)" strokeWidth="1.4" />
              <circle cx={x3} cy={y3} r="2.6" fill="#c08bff" />
            </g>
          ))}
          <rect x="128" y="68" width="84" height="84" rx="12" fill="#2b1170" stroke="#a78bfa" strokeWidth="2" />
          <rect x="140" y="80" width="60" height="60" rx="8" fill="url(#ai-trace)" opacity="0.25" />
          <text x="170" y="122" textAnchor="middle" style={{ fontSize: 34, fontWeight: 600, fill: "#fff" }}>AI</text>
        </svg>

        {/* right: orbit of capabilities */}
        <div className="pointer-events-none absolute -right-16 top-1/2 hidden h-[300px] w-[300px] -translate-y-1/2 lg:block" aria-hidden="true">
          <div className="absolute inset-0 rounded-full border border-dashed border-sky-300/30 cc-spin" />
          <div className="absolute inset-10 rounded-full border border-sky-300/20" />
          <div className="absolute inset-[34%] grid place-items-center rounded-full bg-[radial-gradient(circle,#38bdf8_0%,#1e3a8a_70%)] text-lg font-bold shadow-[0_0_40px_rgba(56,189,248,0.6)]">AI</div>
          {orbit.map((name, i) => {
            const a = (i / orbit.length) * Math.PI * 2 - Math.PI / 2;
            return (
              <span
                key={name}
                className="absolute grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#0b2a6b] text-sky-200 ring-1 ring-sky-300/40"
                style={{ left: `${50 + Math.cos(a) * 40}%`, top: `${50 + Math.sin(a) * 40}%` }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                  {icons[name]}
                </svg>
              </span>
            );
          })}
        </div>

        {/* copy */}
        <div className="relative mx-auto max-w-xl text-center">
          <p className="bg-[linear-gradient(90deg,#7dd3fc,#c4b5fd)] bg-clip-text text-3xl font-bold uppercase tracking-[0.06em] text-transparent sm:text-4xl">{b.eyebrow}</p>
          <p className="mt-2 text-xl font-semibold sm:text-2xl">{b.title}</p>
          <p className="mt-3 text-sm text-white/70 sm:text-base">{b.text}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href={b.primary.href} className="inline-flex items-center gap-2 rounded-full bg-cta-gradient px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5">
              {b.primary.label} <ArrowIcon />
            </Link>
            <Link href={b.secondary.href} className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5">
              {b.secondary.label} <ArrowIcon />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
