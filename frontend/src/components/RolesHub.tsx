"use client";

import Link from "next/link";
import { useState } from "react";
import type { Content } from "@/lib/content";
import { icons } from "./icons";

/* ------------------------------------------------------------------ */
/* Diagram geometry — 1200×512 grid, scaled uniformly with the width.   */
/* Role cards sit directly above in a 5-column grid with no gap, so     */
/* card i is centred at x = (i + 0.5) × 240.                            */
/* ------------------------------------------------------------------ */

const W = 1200;
const H = 512;
const HUB = { x: 600, y: 168, r: 62 };

function hubY(x: number, side: "top" | "bottom") {
  const dy = Math.sqrt(HUB.r ** 2 - (x - HUB.x) ** 2);
  return side === "top" ? HUB.y - dy : HUB.y + dy;
}

// hub → role card paths
const startXs = [556, 578, 600, 622, 644];
function upPath(i: number, count: number) {
  const cx = (i + 0.5) * (W / count);
  const sx = startXs[i];
  const sy = hubY(sx, "top") - 2;
  if (i === 2) return `M${sx} ${sy} V18`;
  const lvl = i === 0 || i === 4 ? 56 : 40;
  const r = 16;
  const dir = cx < sx ? -1 : 1;
  return `M${sx} ${sy} V${lvl + r} Q${sx} ${lvl} ${sx + dir * r} ${lvl} H${cx - dir * r} Q${cx} ${lvl} ${cx} ${lvl - r} V18`;
}

// data source → hub paths (keyed by source label)
const inPaths: Record<string, string> = {
  Devices: `M70 290 V170 Q70 150 90 150 H530`,
  Contracts: `M280 290 V200 Q280 180 300 180 H530`,
  "HR Systems": `M560 290 C560 256 578 248 578 ${hubY(578, "bottom") + 8}`,
  "100+ Business Apps": `M670 428 V270 Q670 238 632 ${hubY(632, "bottom") + 8}`,
  Finance: `M880 290 V200 Q880 180 860 180 H670`,
  "Network Logs": `M1130 290 V170 Q1130 150 1110 150 H670`,
};

function Glyph({ name, x, y, size, color }: { name: string; x: number; y: number; size: number; color: string }) {
  return (
    <svg x={x - size / 2} y={y - size / 2} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  );
}

const glyphColors = ["#0a4bb5", "#5b1fa8", "#ff7a1a", "#6d0f87", "#8a2be2", "#1d1530"];

function SourceGroup({ label, icons: list, x, y, w, i }: { label: string; icons: string[]; x: number; y: number; w: number; i: number }) {
  const tabW = label.length * 9.2 + 30;
  return (
    <g filter="url(#rh-shadow)">
      <rect x={x} y={y} width={tabW} height="36" rx="10" fill="#fff" />
      <rect x={x} y={y + 26} width={w} height="66" rx="14" fill="#fff" />
      <text x={x + 15} y={y + 24} style={{ fontSize: 16, fontWeight: 600, fill: "#1d1530" }}>{label}</text>
      {list.map((name, k) => {
        const cx = x + 32 + k * 50;
        return (
          <g key={`${name}-${k}`}>
            <circle cx={cx} cy={y + 60} r="19" fill={`${glyphColors[(i + k) % glyphColors.length]}12`} />
            <Glyph name={name} x={cx} y={y + 60} size={20} color={glyphColors[(i + k) % glyphColors.length]} />
          </g>
        );
      })}
    </g>
  );
}

function ArrowUpRight() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M6 14L14 6M7 6h7v7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function RolesHub({ roles }: { roles: Content["home"]["roles"] }) {
  const upPaths = roles.items.map((_, i) => upPath(i, roles.items.length));
  const [hover, setHover] = useState<number | null>(null);

  return (
    <section id="roles" className="scroll-mt-24 overflow-hidden bg-hero-pastel py-12 sm:py-14">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 xl:px-16">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold tracking-[0.08em] text-brand-violet sm:text-base">{roles.eyebrow}</p>
          <h2 className="mt-4 text-[1.75rem] font-semibold leading-tight text-ink sm:text-4xl xl:text-[2.6rem]">{roles.title}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">{roles.subtitle}</p>
        </div>

        <div className="mx-auto mt-8 max-w-[1240px]">
          {/* role cards — no grid gap so centres line up with the diagram */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0">
            {roles.items.map((r, i) => {
              const on = hover === i;
              return (
                <div key={r.title} className="lg:px-2" onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
                  <article
                    className={`flex h-full flex-col rounded-[20px] bg-white p-4 ring-1 xl:p-5 transition duration-300 ${
                      on
                        ? "-translate-y-1.5 shadow-[0_24px_50px_-24px_rgba(91,31,168,0.55)] ring-brand-violet/40"
                        : "shadow-[0_18px_40px_-30px_rgba(29,21,48,0.4)] ring-line"
                    }`}
                  >
                    <span
                      className={`grid h-10 w-10 place-items-center rounded-xl transition duration-300 ${
                        on ? "bg-brand-gradient text-white" : "bg-[#eeeafc] text-brand-violet"
                      }`}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                        {icons[r.icon]}
                      </svg>
                    </span>
                    <h3 className="mt-3 text-xl font-semibold text-ink">{r.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/75">{r.text}</p>
                    <Link
                      href="#contact"
                      className="mt-4 inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-lg border border-brand-violet/60 px-3 py-2 text-[13px] font-medium text-brand-violet transition hover:bg-brand-violet hover:text-white"
                    >
                      {roles.cta} <ArrowUpRight />
                    </Link>
                  </article>
                </div>
              );
            })}
          </div>

          {/* data-flow diagram (desktop) */}
          <svg viewBox={`0 0 ${W} ${H}`} className="mt-1 hidden h-auto w-full lg:block" role="img" aria-label="Data from devices, contracts, HR, finance, network logs and business apps flows into Zinopha, which delivers insights to every team.">
            <defs>
              <marker id="rh-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse">
                <path d="M0 0L10 5L0 10z" fill="#3b3fd8" />
              </marker>
              <marker id="rh-arrow-on" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="10" markerHeight="10" orient="auto-start-reverse">
                <path d="M0 0L10 5L0 10z" fill="#ff7a1a" />
              </marker>
              <linearGradient id="rh-up" gradientUnits="userSpaceOnUse" x1="0" y1="168" x2="0" y2="0">
                <stop offset="0%" stopColor="#8a2be2" />
                <stop offset="100%" stopColor="#ff7a1a" />
              </linearGradient>
              <linearGradient id="rh-ring" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0a4bb5" />
                <stop offset="50%" stopColor="#8a2be2" />
                <stop offset="100%" stopColor="#ff7a1a" />
              </linearGradient>
              <radialGradient id="rh-glow">
                <stop offset="0%" stopColor="#8a2be2" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#8a2be2" stopOpacity="0" />
              </radialGradient>
              <filter id="rh-shadow" x="-10%" y="-20%" width="120%" height="150%">
                <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#2b1670" floodOpacity="0.12" />
              </filter>
              <filter id="rh-particle" x="-200%" y="-200%" width="500%" height="500%">
                <feGaussianBlur stdDeviation="2.2" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* hub → cards */}
            {upPaths.map((d, i) => {
              const on = hover === i;
              return (
                <g key={`up-${i}`}>
                  <path d={d} fill="none" stroke={on ? "url(#rh-up)" : "#b8b9f2"} strokeWidth={on ? 3 : 2} markerEnd={`url(#${on ? "rh-arrow-on" : "rh-arrow"})`} className="transition-all duration-300" />
                  <path d={d} fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="2 12" className="rh-flow-up" opacity="0.9" />
                  <circle r={on ? 6 : 4.5} fill={on ? "#ff7a1a" : "#8a2be2"} filter="url(#rh-particle)">
                    <animateMotion dur={on ? "1.1s" : "2.6s"} repeatCount="indefinite" begin={`${i * 0.45}s`} path={d} />
                  </circle>
                </g>
              );
            })}

            {/* sources → hub */}
            {Object.entries(inPaths).map(([label, d], i) => (
              <g key={`in-${label}`}>
                <path d={d} fill="none" stroke="#b8b9f2" strokeWidth="2" markerEnd="url(#rh-arrow)" />
                <path d={d} fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="2 12" className="rh-flow-in" opacity="0.9" />
                <circle r="4.5" fill="#ff7a1a" filter="url(#rh-particle)">
                  <animateMotion dur="2.8s" repeatCount="indefinite" begin={`${0.3 + i * 0.5}s`} path={d} />
                </circle>
              </g>
            ))}

            {/* hub */}
            <circle cx={HUB.x} cy={HUB.y} r={HUB.r * 2} fill="url(#rh-glow)" />
            <circle cx={HUB.x} cy={HUB.y} r={HUB.r} fill="none" stroke="#8a2be2" strokeOpacity="0.35" className="rh-pulse" style={{ transformOrigin: `${HUB.x}px ${HUB.y}px` }} />
            <circle cx={HUB.x} cy={HUB.y} r={HUB.r} fill="#fff" filter="url(#rh-shadow)" />
            <circle
              cx={HUB.x}
              cy={HUB.y}
              r={HUB.r - 7}
              fill="none"
              stroke="url(#rh-ring)"
              strokeWidth="4"
              strokeDasharray="60 18"
              strokeLinecap="round"
              className="cc-spin"
              style={{ transformOrigin: `${HUB.x}px ${HUB.y}px` }}
            />
            <image href="/brand/zinopha-mark.png" x={HUB.x - 30} y={HUB.y - 30} width="60" height="60" style={{ mixBlendMode: "multiply" }} />

            {/* source groups */}
            {roles.sources.map((s, i) => (
              <SourceGroup key={s.label} label={s.label} icons={s.icons} x={s.x} y={s.y} w={s.w} i={i} />
            ))}
          </svg>

          {/* mobile / tablet: sources as chips */}
          <div className="mt-10 lg:hidden">
            <p className="text-center text-sm font-semibold text-muted">Connected to your existing systems</p>
            <ul className="mt-4 flex flex-wrap justify-center gap-2">
              {roles.sources.map((s) => (
                <li key={s.label} className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink shadow-sm">
                  {s.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
