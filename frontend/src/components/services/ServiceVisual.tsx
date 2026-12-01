import type { Service } from "@/lib/services";
import { icons } from "../icons";

/* Decorative hero illustrations for service pages — pure markup, no images. */

function Glyph({ name, className = "" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

function Badge({ text, color, className, delay = "0s" }: { text: string; color: string; className: string; delay?: string }) {
  return (
    <div
      className={`animate-float absolute z-20 flex items-center gap-2 rounded-2xl bg-white/95 px-4 py-2.5 text-[13px] font-semibold text-ink shadow-[0_18px_40px_-18px_rgba(29,21,48,0.55)] ring-1 ring-white backdrop-blur ${className}`}
      style={{ animationDelay: delay }}
    >
      <span className="grid h-6 w-6 place-items-center rounded-full text-white" style={{ background: color }}>
        <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
          <path d="M5 10.5l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      {text}
    </div>
  );
}

const bars = [38, 62, 46, 80, 58, 92, 70];

function Phone({ s, color }: { s: Service; color: string }) {
  return (
    <div className="relative mx-auto w-[230px] sm:w-[250px]">
      {/* ghost card behind */}
      <div aria-hidden="true" className="absolute -right-16 top-14 h-[380px] w-[210px] rotate-[10deg] rounded-[40px] bg-white/40 ring-1 ring-white/70 backdrop-blur" />
      <div className="relative rounded-[44px] bg-ink p-2.5 shadow-[0_50px_90px_-40px_rgba(29,21,48,0.9)]">
        <div className="relative h-[470px] overflow-hidden rounded-[36px] bg-white sm:h-[500px]">
          <div className="mx-auto mt-2 h-6 w-24 rounded-full bg-ink" />
          <div className="px-5 pt-4">
            <p className="text-[11px] font-medium text-muted">Good morning 👋</p>
            <p className="text-lg font-semibold text-ink">{s.label.replace(/^Hire /, "").replace(/ (App )?(Development|Developers)$/, "")} app</p>

            <div className="mt-4 rounded-3xl p-4 text-white" style={{ background: `linear-gradient(135deg, ${color}, #5b1fa8)` }}>
              <p className="text-[11px] opacity-80">Weekly active users</p>
              <p className="text-2xl font-bold">48,210</p>
              <div className="mt-3 flex h-14 items-end gap-1.5">
                {bars.map((h, i) => (
                  <span key={i} className="flex-1 rounded-t-md bg-white/80" style={{ height: `${h}%`, opacity: 0.45 + i * 0.08 }} />
                ))}
              </div>
            </div>

            <ul className="mt-4 space-y-2.5">
              {s.capabilities.slice(0, 3).map((c) => (
                <li key={c.title} className="flex items-center gap-3 rounded-2xl bg-soft p-2.5">
                  <span className="grid h-8 w-8 place-items-center rounded-xl text-white" style={{ background: color }}>
                    <Glyph name={c.icon} className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[12px] font-semibold text-ink">{c.title}</span>
                    <span className="block h-1.5 w-16 rounded-full bg-line" />
                  </span>
                </li>
              ))}
            </ul>
          </div>
          {/* tab bar */}
          <div className="absolute inset-x-4 bottom-4 flex justify-around rounded-2xl bg-soft py-2.5">
            {["globe", "chart", "bell", "user"].map((n, i) => (
              <span key={n} style={{ color: i === 0 ? color : "#b5aec6" }}>
                <Glyph name={n} className="h-5 w-5" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Browser({ s, color }: { s: Service; color: string }) {
  return (
    <div className="relative mx-auto w-full max-w-[520px] pb-16">
      <div className="overflow-hidden rounded-[24px] bg-white shadow-[0_50px_90px_-40px_rgba(29,21,48,0.75)] ring-1 ring-white">
        <div className="flex items-center gap-2 border-b border-line bg-soft px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 flex-1 truncate rounded-full bg-white px-3 py-1 text-[11px] text-muted ring-1 ring-line">
            🔒 app.yourcompany.com/{s.slug.split("-")[0]}
          </span>
        </div>
        <div className="grid grid-cols-[88px_1fr] gap-4 p-4">
          <div className="space-y-2.5">
            <span className="block h-7 w-7 rounded-lg" style={{ background: color }} />
            {[70, 55, 80, 50, 65].map((w, i) => (
              <span key={i} className="block h-2 rounded-full" style={{ width: `${w}%`, background: i === 1 ? color : "#e9e3f3" }} />
            ))}
          </div>
          <div>
            <div className="grid grid-cols-3 gap-2.5">
              {["Uptime", "Latency", "Users"].map((l, i) => (
                <div key={l} className="rounded-xl bg-soft p-2.5">
                  <p className="text-[10px] text-muted">{l}</p>
                  <p className="text-sm font-bold text-ink">{["99.9%", "84ms", "12.4k"][i]}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 flex h-28 items-end gap-2 rounded-xl bg-soft p-3">
              {[...bars, 66, 88].map((h, i) => (
                <span key={i} className="flex-1 rounded-t-md" style={{ height: `${h}%`, background: i % 3 === 2 ? "#5b1fa8" : color, opacity: 0.55 + (i % 4) * 0.12 }} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* code card */}
      <div className="absolute -bottom-2 left-4 w-[78%] rounded-2xl bg-[#140c26] p-4 font-mono text-[11px] leading-relaxed text-white/85 shadow-[0_30px_60px_-25px_rgba(20,12,38,0.9)] sm:left-8 sm:text-[12px]">
        <p><span className="text-[#c792ea]">const</span> project = <span className="text-[#82aaff]">zinopha</span>.<span className="text-[#ffcb6b]">build</span>({"{"}</p>
        <p className="pl-4">service: <span className="text-[#c3e88d]">&quot;{s.label}&quot;</span>,</p>
        <p className="pl-4">secure: <span style={{ color }}>true</span>, scalable: <span style={{ color }}>true</span>,</p>
        <p>{"}"});</p>
        <p className="mt-1 text-white/45">{"// ✓ deployed to production"}</p>
      </div>
    </div>
  );
}

const lanes = [
  { title: "To do", tags: ["#ff7a1a", "#0a4bb5"] },
  { title: "In progress", tags: ["#5b1fa8", "#ff7a1a", "#0a4bb5"] },
  { title: "Done", tags: ["#28a86b", "#28a86b"] },
];

function Board({ s, color }: { s: Service; color: string }) {
  return (
    <div className="relative mx-auto w-full max-w-[500px] pb-10">
      <div className="rounded-[26px] bg-white p-5 shadow-[0_50px_90px_-40px_rgba(29,21,48,0.75)] ring-1 ring-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl text-white" style={{ background: color }}>
              <Glyph name={s.icon} className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-ink">{s.title}</span>
              <span className="block text-[11px] text-muted">Sprint 4 · on track</span>
            </span>
          </div>
          <div className="flex -space-x-2">
            {["AK", "MS", "RD", "+3"].map((a, i) => (
              <span key={a} className="grid h-8 w-8 place-items-center rounded-full text-[10px] font-bold text-white ring-2 ring-white" style={{ background: ["#0a4bb5", "#5b1fa8", "#ff7a1a", "#1d1530"][i] }}>
                {a}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          {lanes.map((l) => (
            <div key={l.title} className="rounded-2xl bg-soft p-2.5">
              <p className="mb-2 text-[11px] font-semibold text-muted">{l.title}</p>
              <div className="space-y-2">
                {l.tags.map((t, i) => (
                  <div key={i} className="rounded-xl bg-white p-2 shadow-[0_6px_14px_-10px_rgba(29,21,48,0.4)]">
                    <span className="block h-1.5 w-8 rounded-full" style={{ background: t }} />
                    <span className="mt-2 block h-1.5 w-full rounded-full bg-line" />
                    <span className="mt-1 block h-1.5 w-2/3 rounded-full bg-line" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* progress card */}
      <div className="absolute -bottom-2 -left-2 flex items-center gap-3 rounded-2xl bg-[#140c26] px-4 py-3 text-white shadow-[0_30px_60px_-25px_rgba(20,12,38,0.9)] sm:-left-6">
        <svg viewBox="0 0 36 36" className="h-11 w-11 -rotate-90" aria-hidden="true">
          <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="4" />
          <circle cx="18" cy="18" r="15" fill="none" stroke={color} strokeWidth="4" strokeDasharray="94" strokeDashoffset="20" strokeLinecap="round" />
        </svg>
        <span>
          <span className="block text-lg font-bold leading-none">78%</span>
          <span className="block text-[11px] text-white/60">Roadmap complete</span>
        </span>
      </div>
    </div>
  );
}

export default function ServiceVisual({ s, color }: { s: Service; color: string }) {
  const Art = { mobile: Phone, web: Browser, board: Board }[s.visual];
  return (
    <div className="relative min-w-0 pb-6 pt-14">
      <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl" style={{ background: `${color}40` }} />
      <Art s={s} color={color} />
      <Badge text={s.badges[0]} color={color} className="left-0 top-0 sm:left-4" />
      <Badge text={s.badges[1]} color="#5b1fa8" className="bottom-24 right-0 sm:-right-2" delay="-3s" />
    </div>
  );
}
