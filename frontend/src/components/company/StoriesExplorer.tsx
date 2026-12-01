"use client";

import { useState } from "react";
import type { Content } from "@/lib/content";

type Story = Content["home"]["showcase"]["stories"][number];

function Sparkline({ points, color, id }: { points: number[]; color: string; id: string }) {
  const w = 300;
  const h = 90;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const xy = points.map((p, i) => [(i / (points.length - 1)) * w, h - 6 - ((p - min) / (max - min || 1)) * (h - 12)]);
  const line = xy.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.35" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${line} L${w},${h} L0,${h} Z`} fill={`url(#${id})`} />
      <path d={line} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function industryOf(s: Story) {
  return s.industry.split(" · ")[0];
}

function Featured({ s }: { s: Story }) {
  return (
    <article className="grid overflow-hidden rounded-[32px] bg-[#120b22] text-white lg:grid-cols-[1.1fr_1fr]">
      <div className="p-8 sm:p-12">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/60">Featured story · {s.industry}</p>
        <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-[2.4rem]">{s.headline}</h2>
        <blockquote className="mt-6 border-l-2 pl-5 text-lg leading-relaxed text-white/80" style={{ borderColor: s.accent }}>
          “{s.quote}”
          <footer className="mt-3 text-sm font-semibold text-white">{s.client}</footer>
        </blockquote>
        <dl className="mt-8 grid grid-cols-2 gap-4">
          {s.stats.map(([k, v]) => (
            <div key={k} className="rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10">
              <dd className="text-2xl font-bold">{v}</dd>
              <dt className="mt-1 text-sm text-white/60">{k}</dt>
            </div>
          ))}
        </dl>
      </div>
      <div className="relative flex flex-col justify-end p-8 sm:p-12" style={{ background: `linear-gradient(160deg, ${s.accent}, #1a0b3a)` }}>
        <p className="text-6xl font-bold sm:text-7xl">{s.metric}</p>
        <p className="mt-2 text-lg text-white/80">{s.metricLabel}</p>
        <div className="mt-8 h-40">
          <Sparkline points={s.points} color="#ffffff" id="spark-featured" />
        </div>
      </div>
    </article>
  );
}

function Card({ s, i }: { s: Story; i: number }) {
  return (
    <article className="cc-card-in group flex h-full flex-col overflow-hidden rounded-[28px] bg-white ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-34px_rgba(29,21,48,0.5)]">
      <div className="relative p-7 pb-0" style={{ background: `linear-gradient(180deg, ${s.accent}14, transparent)` }}>
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold" style={{ color: s.accent }}>{s.client}</span>
          <span className="rounded-full bg-white px-3 py-1 text-[12px] font-medium text-muted ring-1 ring-line">{industryOf(s)}</span>
        </div>
        <p className="mt-6 text-4xl font-bold text-ink">{s.metric}</p>
        <p className="text-sm text-muted">{s.metricLabel}</p>
        <div className="mt-4 h-20">
          <Sparkline points={s.points} color={s.accent} id={`spark-${i}`} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-7">
        <h3 className="text-xl font-semibold text-ink">{s.headline}</h3>
        <p className="mt-3 flex-1 text-[15px] italic leading-relaxed text-muted">“{s.quote}”</p>
        <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-line pt-5">
          {s.stats.map(([k, v]) => (
            <div key={k}>
              <dd className="text-lg font-bold text-ink">{v}</dd>
              <dt className="text-[13px] text-muted">{k}</dt>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}

export default function StoriesExplorer({ stories }: { stories: Story[] }) {
  const all = stories;
  const industries = ["All", ...Array.from(new Set(all.map(industryOf)))];
  const [filter, setFilter] = useState("All");
  const [featured, ...rest] = all;
  const list = filter === "All" ? rest : all.filter((s) => industryOf(s) === filter);

  return (
    <div className="mx-auto w-full max-w-[1280px] px-5 py-16 sm:px-8 sm:py-20">
      {filter === "All" && <Featured s={featured} />}

      <div className={`${filter === "All" ? "mt-14" : ""} flex flex-wrap items-center gap-2`} role="group" aria-label="Filter stories by industry">
        {industries.map((ind) => (
          <button
            key={ind}
            type="button"
            aria-pressed={filter === ind}
            onClick={() => setFilter(ind)}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${filter === ind ? "bg-brand-gradient text-white shadow-[0_10px_24px_-12px_rgba(74,35,176,0.8)]" : "bg-soft text-ink hover:bg-[#ece5f8]"}`}
          >
            {ind}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {list.map((s, i) => (
          <Card key={`${filter}-${s.client}`} s={s} i={i} />
        ))}
      </div>
    </div>
  );
}
