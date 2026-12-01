"use client";

import { useState } from "react";
import type { Content } from "@/lib/content";
import { icons } from "./icons";

// [icon, left %, top %, size(px), colour]
const orbit: [string, number, number, number, string][] = [
  ["sparkle", 9, 10, 64, "#ff7a1a"],
  ["chart", 14, 34, 72, "#5b1fa8"],
  ["cloud", 3, 51, 60, "#0a4bb5"],
  ["database", 13, 63, 62, "#6d0f87"],
  ["lock", 21, 86, 70, "#1d1530"],
  ["chat", 36, 84, 62, "#8a2be2"],
  ["users", 78, 9, 74, "#0a4bb5"],
  ["doc", 63, 87, 58, "#1d1530"],
  ["mail", 85, 37, 62, "#0a4bb5"],
  ["code", 95, 47, 62, "#1d1530"],
  ["calendar", 85, 70, 64, "#5b1fa8"],
  ["cart", 93, 83, 60, "#ff7a1a"],
];

function OrbitCard({ hero }: { hero: Content["home"]["hero"] }) {
  const { card, videoUrl } = hero;
  const playProps = videoUrl
    ? { href: videoUrl, target: "_blank", rel: "noopener noreferrer" }
    : { href: "/#roles" };

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[28px] bg-[radial-gradient(circle_at_50%_50%,#fff6ef_0%,#ffe4d1_55%,#ffd2b5_100%)] shadow-[0_30px_60px_-35px_rgba(255,122,26,0.55)]">
      {/* concentric rings */}
      {[95, 70, 46].map((s) => (
        <span
          key={s}
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#ff7a1a]/20"
          style={{ width: `${s}%` }}
        />
      ))}

      {/* tool icons */}
      {orbit.map(([name, left, top, size, color]) => (
        <span
          key={name}
          aria-hidden="true"
          className="absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-[0_8px_20px_-8px_rgba(29,21,48,0.35)] ring-4 ring-white/50"
          style={{ left: `${left}%`, top: `${top}%`, width: `${size / 8.5}%`, aspectRatio: "1" }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-[45%] w-[45%]">
            {icons[name]}
          </svg>
        </span>
      ))}

      {/* centre text + play */}
      {/* centre text (sits just above the play button) */}
      <p className="absolute bottom-[calc(50%+clamp(26px,3vw,44px))] left-1/2 w-[52%] -translate-x-1/2 text-center text-[clamp(13px,1.6vw,26px)] font-bold leading-[1.2] text-ink">
        {card.before}{" "}
        <span className="bg-[linear-gradient(90deg,#ff7a1a,#c2378f)] bg-clip-text text-transparent">{card.highlight}</span>{" "}
        {card.after}
      </p>

      {/* play button — exact centre of the card */}
      <a
        {...playProps}
        aria-label={videoUrl ? "Watch the Zinopha overview video" : "See how Zinopha works"}
        className="absolute left-1/2 top-1/2 grid h-[clamp(36px,4vw,60px)] aspect-[1.4] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-xl bg-brand-gradient shadow-lg transition hover:scale-105"
      >
        <svg viewBox="0 0 24 24" className="ml-[6%] h-1/2 w-1/2" fill="#fff" aria-hidden="true">
          <path d="M8 5.5v13l11-6.5z" />
        </svg>
      </a>
    </div>
  );
}

function RadarIcon() {
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16 shrink-0" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#f1ecff" />
      <circle cx="32" cy="32" r="22" stroke="#cbbcf5" strokeDasharray="2 3" />
      <circle cx="32" cy="32" r="12" stroke="#cbbcf5" />
      <path d="M32 2v60M2 32h60" stroke="#ddd3f8" />
      <circle cx="44" cy="20" r="5" fill="#fff" stroke="#5b1fa8" strokeWidth="2.5" />
      <circle cx="44" cy="20" r="1.8" fill="#5b1fa8" />
      <circle cx="18" cy="40" r="2.5" fill="#a58be6" />
      <circle cx="42" cy="44" r="2" fill="#a58be6" />
    </svg>
  );
}

function BadgeIcon({ i }: { i: number }) {
  const paths = [
    <path key="s" d="M12 2l8 3v6c0 5-3.5 9.3-8 11-4.5-1.7-8-6-8-11V5z" />,
    <path key="m" d="M12 21s-7-6.2-7-11.5A7 7 0 0112 2.5a7 7 0 017 7C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />,
    <><circle key="c" cx="12" cy="12" r="9" /><path key="h" d="M12 7v5l3 2" /></>,
  ];
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[i % paths.length]}
    </svg>
  );
}

const logoColors = ["#0a4bb5", "#5b1fa8", "#1d1530", "#ff7a1a", "#6d0f87", "#0a4bb5", "#1d1530", "#8a2be2"];

export default function Hero({ hero, clientLogos }: { hero: Content["home"]["hero"]; clientLogos: string[] }) {
  const [email, setEmail] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Pre-fill the demo form further down the page and scroll to it
    const field = document.querySelector<HTMLInputElement>('#contact input[name="email"]');
    if (field) field.value = email;
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.querySelector<HTMLInputElement>('#contact input[name="name"]')?.focus(), 600);
  }

  return (
    <section className="bg-hero-pastel">
      <div className="mx-auto grid w-full max-w-[1440px] items-start gap-12 px-5 pb-10 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-14 xl:px-16">
        {/* Left */}
        <div>
          <p className="text-sm font-semibold tracking-[0.06em] text-brand-violet">{hero.eyebrow}</p>
          <h1 className="mt-4 text-[2.1rem] font-semibold leading-[1.15] tracking-[-0.01em] text-ink sm:text-5xl xl:text-[3.25rem]">
            {hero.title.map((seg, i) =>
              seg.highlight ? (
                <span key={i} className="text-gradient">{seg.text}</span>
              ) : (
                <span key={i}>{seg.text}</span>
              ),
            )}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/80">{hero.subtitle}</p>

          <form
            onSubmit={onSubmit}
            className="mt-8 flex max-w-xl flex-col gap-2 rounded-2xl border border-brand-violet/25 bg-white p-2 shadow-[0_10px_30px_-20px_rgba(91,31,168,0.5)] sm:flex-row sm:items-center"
          >
            <label htmlFor="hero-email" className="sr-only">Work email</label>
            <input
              id="hero-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={hero.emailPlaceholder}
              autoComplete="email"
              className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-[15px] text-ink outline-none placeholder:text-muted"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-cta-gradient px-6 py-3 text-[15px] font-semibold text-white transition hover:brightness-110"
            >
              {hero.ctaLabel}
              <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M6 14L14 6M7 6h7v7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </form>

          <ul className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            {hero.badges.map((b, i) => (
              <li key={b} className="flex items-center gap-2 text-ink">
                <span className="text-brand-violet"><BadgeIcon i={i} /></span>
                <span className="text-base font-bold tracking-tight">{b}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right */}
        <div className="space-y-5 lg:pt-2">
          <OrbitCard hero={hero} />
          <div className="flex items-center gap-5 rounded-[22px] border border-brand-violet/20 bg-white/60 p-5 backdrop-blur sm:p-6">
            <RadarIcon />
            <p className="text-sm leading-relaxed text-ink sm:text-[15px]">
              {hero.infoCard.before} <strong className="font-semibold text-brand-violet">{hero.infoCard.highlight}</strong>{" "}
              {hero.infoCard.middle} <strong className="font-semibold">{hero.infoCard.bold}</strong> {hero.infoCard.after}
            </p>
          </div>
        </div>
      </div>

      {/* Client logos — scrolls right to left, pauses on hover */}
      <div className="mx-auto w-full max-w-[1440px] px-5 pb-12 pt-6 sm:px-8 xl:px-16">
        <div
          aria-label="Our customers"
          className="group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
        >
          <ul className="animate-marquee flex w-max group-hover:[animation-play-state:paused]">
            {[...clientLogos, ...clientLogos].map((name, i) => {
              const color = logoColors[i % logoColors.length];
              return (
                <li
                  key={i}
                  aria-hidden={i >= clientLogos.length}
                  className="mr-16 flex shrink-0 items-center gap-2 whitespace-nowrap text-lg font-bold tracking-tight sm:mr-24 sm:text-xl"
                  style={{ color }}
                >
                  <span aria-hidden="true" className="h-5 w-5 opacity-80" style={{ background: color, borderRadius: i % 2 ? "999px" : "6px" }} />
                  {name}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
