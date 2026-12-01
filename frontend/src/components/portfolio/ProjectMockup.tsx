import type { Project } from "@/lib/portfolio";

/* Abstract app UI drawn with divs — stands in for real screenshots */

function Bars({ color }: { color: string }) {
  const h = [40, 65, 50, 80, 60, 90, 72];
  return (
    <div className="flex h-10 items-end gap-1">
      {h.map((v, i) => (
        <span key={i} className="flex-1 rounded-t-[3px]" style={{ height: `${v}%`, background: color, opacity: i === h.length - 2 ? 1 : 0.35 }} />
      ))}
    </div>
  );
}

function PhoneScreen({ p }: { p: Project }) {
  return (
    <div className="flex h-full flex-col gap-2 p-2.5 text-[7px] text-ink">
      <div className="flex items-center justify-between font-semibold">
        <span>9:41</span>
        <span className="h-1.5 w-6 rounded-full bg-ink/80" />
      </div>
      <p className="text-[10px] font-bold leading-tight" style={{ color: p.accent }}>{p.name}</p>
      <div className="h-16 rounded-lg" style={{ background: `linear-gradient(135deg, ${p.accent}, ${p.accent2})` }}>
        <div className="flex h-full flex-col justify-end p-1.5 text-[7px] font-semibold text-white">{p.tagline}</div>
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        {[0, 1].map((i) => (
          <div key={i} className="rounded-md bg-soft p-1.5">
            <span className="block h-1 w-6 rounded-full bg-ink/20" />
            <span className="mt-1 block h-1.5 w-8 rounded-full" style={{ background: p.accent, opacity: 0.7 }} />
          </div>
        ))}
      </div>
      <div className="rounded-md bg-soft p-1.5">
        <Bars color={p.accent} />
      </div>
      <div className="mt-auto flex justify-around rounded-full bg-soft py-1">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="h-1.5 w-1.5 rounded-full" style={{ background: i === 0 ? p.accent : "#cfc8e0" }} />
        ))}
      </div>
    </div>
  );
}

function BrowserScreen({ p }: { p: Project }) {
  return (
    <div className="flex h-full text-[7px]">
      <aside className="flex w-8 flex-col items-center gap-1.5 border-r border-line bg-soft py-2">
        <span className="h-3.5 w-3.5 rounded" style={{ background: p.accent }} />
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="h-1 w-3.5 rounded-full" style={{ background: i === 0 ? p.accent : "#dcd5ea" }} />
        ))}
      </aside>
      <div className="flex-1 space-y-1.5 p-2">
        <div className="flex items-center justify-between">
          <span className="text-[9px] font-bold" style={{ color: p.accent }}>{p.name}</span>
          <span className="rounded-full px-1.5 py-px font-semibold text-white" style={{ background: p.accent }}>Live</span>
        </div>
        <div className="grid grid-cols-3 gap-1">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded border border-line p-1">
              <span className="block h-0.5 w-5 rounded-full bg-ink/20" />
              <span className="mt-1 block h-1.5 w-7 rounded-full" style={{ background: i === 1 ? p.accent2 : p.accent, opacity: 0.75 }} />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-[1.4fr_1fr] gap-1">
          <div className="rounded border border-line p-1">
            <Bars color={p.accent} />
          </div>
          <div className="grid place-items-center rounded border border-line">
            <span
              className="h-9 w-9 rounded-full"
              style={{ background: `conic-gradient(${p.accent} 0 62%, ${p.accent2} 62% 84%, #ece7f6 84%)`, mask: "radial-gradient(circle, transparent 45%, #000 46%)", WebkitMask: "radial-gradient(circle, transparent 45%, #000 46%)" }}
            />
          </div>
        </div>
        {[0, 1].map((i) => (
          <div key={i} className="flex items-center gap-1 rounded bg-soft px-1 py-0.5">
            <span className="h-1 w-1 rounded-full" style={{ background: p.accent }} />
            <span className="h-0.5 flex-1 rounded-full bg-ink/15" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProjectMockup({ p, className = "" }: { p: Project; className?: string }) {
  if (p.kind === "phone") {
    return (
      <div className={`relative w-[38%] min-w-[120px] ${className}`}>
        <div className="aspect-[9/18.5] rounded-[22px] bg-ink p-[5px] shadow-[0_24px_40px_-18px_rgba(0,0,0,0.6)]">
          <div className="relative h-full overflow-hidden rounded-[18px] bg-white">
            <span className="absolute left-1/2 top-1 h-2 w-10 -translate-x-1/2 rounded-full bg-ink" />
            <div className="h-full pt-2">
              <PhoneScreen p={p} />
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={`relative w-[82%] ${className}`}>
      <div className="overflow-hidden rounded-xl bg-white shadow-[0_24px_40px_-18px_rgba(0,0,0,0.55)] ring-1 ring-black/5">
        <div className="flex items-center gap-1 border-b border-line bg-white px-2 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
          <span className="ml-2 h-2 flex-1 rounded bg-soft" />
        </div>
        <div className="aspect-[16/10]">
          <BrowserScreen p={p} />
        </div>
      </div>
    </div>
  );
}
