"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Content } from "@/lib/content";
import { icons } from "./icons";

/* ------------------------------------------------------------------ */
/* Orbit geometry (percent of a square stage)                          */
/* ------------------------------------------------------------------ */

function nodePos(i: number) {
  const angle = (-90 + i * 60) * (Math.PI / 180);
  const r = i % 2 === 0 ? 40 : 33;
  return { x: 50 + r * Math.cos(angle), y: 50 + r * Math.sin(angle) };
}

/* Timeline for one event (ms) */
const T = { card: 800, press: 2600, resolved: 3200, next: 6200 };
type Stage = 0 | 1 | 2 | 3; // 0 beam, 1 card, 2 button pressed, 3 resolved

function Icon({ name, className = "", color = "currentColor" }: { name: string; className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.7-9.3a1 1 0 00-1.4-1.4L9 10.6 7.7 9.3a1 1 0 00-1.4 1.4l2 2a1 1 0 001.4 0z" clipRule="evenodd" />
    </svg>
  );
}

export default function LiveFeed({ liveFeed }: { liveFeed: Content["home"]["liveFeed"] }) {
  const eventCount = Math.max(liveFeed.events.length, 1);
  const [active, setActive] = useState(0);
  const [stage, setStage] = useState<Stage>(0);
  const [cycle, setCycle] = useState(0);
  const [paused, setPaused] = useState(false);
  const [count, setCount] = useState(liveFeed.counterStart);
  const [history, setHistory] = useState<number[]>([]);
  const activeRef = useRef(active);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    setStage(0);
    timers.push(setTimeout(() => setStage(1), T.card));
    timers.push(setTimeout(() => setStage(2), T.press));
    timers.push(
      setTimeout(() => {
        setStage(3);
        setCount((c) => c + 1);
      }, T.resolved),
    );
    if (!paused) {
      timers.push(
        setTimeout(() => {
          const done = activeRef.current;
          setHistory((h) => [done, ...h.filter((x) => x !== done)].slice(0, 2));
          setActive((a) => (a + 1) % eventCount);
          setCycle((c) => c + 1);
        }, T.next),
      );
    }
    return () => timers.forEach(clearTimeout);
  }, [cycle, paused, eventCount]);

  function select(i: number) {
    if (i === active) return;
    if (stage === 3) setHistory((h) => [active, ...h.filter((x) => x !== active)].slice(0, 2));
    setActive(i);
    setCycle((c) => c + 1);
  }

  const ev = liveFeed.events[active];
  const node = nodePos(active);

  return (
    <section className="mx-auto w-full max-w-[1440px] px-5 pb-10 pt-6 sm:px-8 sm:pb-14 xl:px-16">
      <div className="relative overflow-hidden rounded-[28px] border border-line bg-white py-12 text-ink shadow-[0_30px_70px_-40px_rgba(91,31,168,0.35)] sm:rounded-[36px] sm:py-14">
      {/* ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-brand-purple/10 blur-[120px]" />
        <div className="absolute -right-32 bottom-0 h-[460px] w-[460px] rounded-full bg-brand-orange/10 blur-[120px]" />
        <div className="absolute left-1/2 top-0 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-brand-blue/[0.07] blur-[120px]" />
        <div className="absolute inset-0 opacity-[0.22] [background-image:radial-gradient(rgba(91,31,168,0.35)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]" />
      </div>

      <div className="relative mx-auto w-full px-5 sm:px-10 xl:px-14">
        {/* heading */}
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-soft px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-violet">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3ee08f] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#3ee08f]" />
            </span>
            {liveFeed.eyebrow}
          </span>
          <h2 className="mt-4 text-[1.7rem] font-semibold leading-tight sm:text-3xl xl:text-[2.3rem]">
            {liveFeed.title}{" "}
            <span className="text-gradient">{liveFeed.highlight}</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">{liveFeed.subtitle}</p>
        </div>

        <div
          className="mt-8 grid items-center gap-8 lg:grid-cols-[1fr_1fr] lg:gap-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* ---------------- radar stage ---------------- */}
          <div className="relative mx-auto aspect-square w-full max-w-[430px]">
            {/* rings */}
            <div aria-hidden="true" className="absolute inset-[6%] rounded-full border border-brand-violet/15" />
            <div aria-hidden="true" className="cc-spin absolute inset-[14%] rounded-full border border-dashed border-brand-violet/20" />
            <div aria-hidden="true" className="absolute inset-[24%] rounded-full border border-brand-violet/15" />
            <div aria-hidden="true" className="cc-spin-rev absolute inset-[32%] rounded-full border border-dashed border-brand-purple/30" />
            {/* radar sweep */}
            <div
              aria-hidden="true"
              className="cc-sweep absolute inset-[6%] rounded-full [background:conic-gradient(from_0deg,transparent_0deg,transparent_290deg,rgba(166,60,245,0.12)_350deg,rgba(166,60,245,0.28)_360deg)]"
            />

            {/* beam from active node to core */}
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <defs>
                <linearGradient id="cc-beam" gradientUnits="userSpaceOnUse" x1={node.x} y1={node.y} x2="50" y2="50">
                  <stop offset="0%" stopColor="#ff9a4d" />
                  <stop offset="100%" stopColor="#c08bff" />
                </linearGradient>
              </defs>
              <line key={`beam-${cycle}`} x1={node.x} y1={node.y} x2="50" y2="50" pathLength={1} stroke="url(#cc-beam)" strokeWidth="0.9" strokeLinecap="round" className="cc-beam" />
              <line x1={node.x} y1={node.y} x2="50" y2="50" stroke="#5b1fa8" strokeOpacity="0.7" strokeWidth="0.35" strokeLinecap="round" className="cc-flow" />
            </svg>

            {/* core */}
            <div className="absolute left-1/2 top-1/2 h-[24%] w-[24%] -translate-x-1/2 -translate-y-1/2">
              <span key={`ping-${cycle}`} aria-hidden="true" className="cc-ping absolute inset-0 rounded-full bg-brand-purple/50" />
              <span aria-hidden="true" className="cc-spin absolute -inset-[6%] rounded-full [background:conic-gradient(#0a4bb5,#8a2be2,#ff7a1a,#0a4bb5)] blur-[2px]" />
              <span className="absolute inset-0 grid place-items-center rounded-full bg-white shadow-[0_0_50px_6px_rgba(138,43,226,0.3)]">
                <Image src="/brand/zinopha-mark.png" alt="Zinopha" width={500} height={500} className="h-[60%] w-[60%] mix-blend-multiply" />
              </span>
            </div>

            {/* event nodes */}
            {liveFeed.events.map((e, i) => {
              const on = i === active;
              const n = nodePos(i);
              return (
                <button
                  key={e.short}
                  type="button"
                  onClick={() => select(i)}
                  aria-pressed={on}
                  aria-label={e.event}
                  className="group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5"
                  style={{ left: `${n.x}%`, top: `${n.y}%` }}
                >
                  <span
                    className={`relative grid h-11 w-11 place-items-center rounded-xl border backdrop-blur-md transition-all duration-500 sm:h-12 sm:w-12 ${
                      on
                        ? "scale-110 border-transparent bg-brand-gradient shadow-[0_10px_30px_-6px_rgba(255,122,26,0.55)]"
                        : "border-line bg-white shadow-[0_6px_16px_-8px_rgba(29,21,48,0.25)] group-hover:border-brand-violet/40"
                    }`}
                  >
                    <Icon name={e.icon} className="h-5 w-5" color={on ? "#fff" : "#5b1fa8"} />
                    {on && <span className="absolute -right-1 -top-1 h-3 w-3 animate-ping rounded-full bg-brand-orange" />}
                  </span>
                  <span
                    className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-[10px] font-semibold transition sm:text-[11px] ${
                      on ? "bg-brand-violet text-white" : "bg-soft text-muted"
                    }`}
                  >
                    {e.short}
                  </span>
                </button>
              );
            })}
          </div>

          {/* ---------------- action feed ---------------- */}
          <div className="mx-auto w-full max-w-[480px]">
            {/* counter */}
            <div className="mb-3 flex items-center justify-between rounded-2xl border border-line bg-soft px-4 py-2.5">
              <span className="flex items-center gap-2 text-sm text-muted">
                <Icon name="sparkle" className="h-4 w-4" color="#ff9a4d" />
                <span>
                  <strong className="font-bold tabular-nums text-ink">{count.toLocaleString("en-IN")}</strong> {liveFeed.counterLabel}
                </span>
              </span>
              <span className="text-xs text-muted">{liveFeed.integrationsLabel}</span>
            </div>

            {/* active card */}
            <div className="relative min-h-[262px]" aria-live="polite">
              {stage >= 1 ? (
                <article
                  key={`card-${cycle}`}
                  className={`cc-card-in overflow-hidden rounded-3xl border bg-white p-5 shadow-[0_24px_50px_-28px_rgba(91,31,168,0.45)] transition-colors duration-500 ${
                    stage === 3 ? "border-[#22c07a]/50" : "border-line"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#fff1e6] px-3 py-1 text-xs font-semibold text-[#c2560f]">
                      <Icon name={ev.icon} className="h-3.5 w-3.5" color="#e86a10" />
                      {ev.panelTitle}
                    </span>
                    <span className="text-xs text-muted">just now</span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold leading-snug">{ev.event}</h3>

                  <div className="mt-3 flex gap-3 rounded-2xl bg-soft p-3.5">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white ring-2 ring-brand-violet/15">
                      <Image src="/brand/zinopha-mark.png" alt="" width={500} height={500} className="h-5 w-5 mix-blend-multiply" />
                    </span>
                    <p className="text-sm leading-relaxed text-ink/80">{ev.message}</p>
                  </div>

                  {stage < 3 ? (
                    <div className="mt-4 flex gap-3">
                      <span
                        className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-gradient px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 ${
                          stage === 2 ? "scale-95 ring-4 ring-brand-purple/25 brightness-110" : ""
                        }`}
                      >
                        {ev.action}
                      </span>
                      <span className="inline-flex items-center justify-center rounded-xl border border-line px-4 py-2.5 text-sm font-medium text-muted">
                        Dismiss
                      </span>
                    </div>
                  ) : (
                    <p className="cc-card-in mt-4 flex items-center gap-2 rounded-xl bg-[#eaf8f0] px-4 py-2.5 text-sm font-medium text-[#0a6b40]">
                      <Check className="h-4 w-4 shrink-0" />
                      {ev.done}
                    </p>
                  )}
                </article>
              ) : (
                <div className="flex h-[262px] items-center justify-center gap-3 rounded-3xl border border-dashed border-brand-violet/25 bg-soft/50 text-sm text-muted">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-brand-orange" />
                  Analysing new event…
                </div>
              )}
            </div>

            {/* history */}
            <ul className="mt-3 space-y-2">
              {history.map((h) => {
                const e = liveFeed.events[h];
                return (
                  <li key={`${h}-${e.short}`} className="cc-card-in flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-2 text-sm">
                    <Icon name={e.icon} className="h-4 w-4 shrink-0" color="#5b1fa8" />
                    <span className="flex-1 truncate text-ink/80">{e.panelTitle}</span>
                    <span className="flex items-center gap-1 text-xs font-semibold text-[#0a8a50]">
                      <Check className="h-3.5 w-3.5" /> Resolved
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

      </div>
      </div>
    </section>
  );
}
