/* Lightweight, code-drawn product illustrations (no image files needed).
   Replace with real screenshots later if you like. */

function Frame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-line bg-white p-5 shadow-[0_30px_60px_-30px_rgba(91,31,168,0.45)] ${className}`}
    >
      <div className="mb-4 flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff7a1a]/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-brand-purple/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-brand-blue/50" />
      </div>
      {children}
    </div>
  );
}

function ChartVisual() {
  return (
    <Frame>
      <p className="text-xs font-semibold text-ink">Live business health</p>
      <svg viewBox="0 0 300 140" className="mt-3 w-full" aria-hidden="true">
        <defs>
          <linearGradient id="area" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#8a2be2" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#8a2be2" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="line" x1="0" x2="1">
            <stop offset="0%" stopColor="#0a4bb5" />
            <stop offset="60%" stopColor="#6d0f87" />
            <stop offset="100%" stopColor="#ff7a1a" />
          </linearGradient>
        </defs>
        <path d="M0 110 C40 90 60 100 90 80 S150 40 180 55 S240 20 300 15 L300 140 L0 140Z" fill="url(#area)" />
        <path d="M0 110 C40 90 60 100 90 80 S150 40 180 55 S240 20 300 15" fill="none" stroke="url(#line)" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-soft p-3"><p className="text-[11px] text-muted">Growth</p><p className="font-bold">+32%</p></div>
        <div className="rounded-xl bg-soft p-3"><p className="text-[11px] text-muted">Costs</p><p className="font-bold">−14%</p></div>
      </div>
    </Frame>
  );
}

function FlowVisual() {
  const steps = ["New request received", "Manager approval", "Update records", "Notify team"];
  return (
    <Frame>
      <p className="mb-4 text-xs font-semibold text-ink">Workflow: Purchase approval</p>
      <ol className="space-y-3">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-3">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-mark-gradient text-xs font-bold text-white">
              {i + 1}
            </span>
            <span className="flex-1 rounded-xl border border-line px-3 py-2 text-sm">{s}</span>
            <span className="text-xs font-semibold text-brand-violet">✓</span>
          </li>
        ))}
      </ol>
    </Frame>
  );
}

function ShieldVisual() {
  const rows = [
    ["Finance app", "12 users", "Reviewed"],
    ["CRM", "48 users", "Reviewed"],
    ["HR portal", "9 users", "Pending"],
  ];
  return (
    <Frame>
      <div className="mb-4 flex items-center justify-between">
        <p className="text-xs font-semibold text-ink">Access reviews</p>
        <span className="rounded-full bg-brand-violet/10 px-2 py-0.5 text-[10px] font-semibold text-brand-violet">Audit ready</span>
      </div>
      <div className="space-y-2">
        {rows.map(([app, users, status]) => (
          <div key={app} className="flex items-center justify-between rounded-xl bg-soft px-3 py-2.5 text-sm">
            <span className="font-medium">{app}</span>
            <span className="text-xs text-muted">{users}</span>
            <span className={`text-xs font-semibold ${status === "Pending" ? "text-brand-orange" : "text-brand-violet"}`}>{status}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function GridVisual() {
  const apps = ["CRM", "ERP", "Mail", "Chat", "Docs", "Pay", "HR", "Ads", "Drive"];
  return (
    <Frame>
      <p className="mb-4 text-xs font-semibold text-ink">Connected apps</p>
      <div className="grid grid-cols-3 gap-3">
        {apps.map((a, i) => (
          <div
            key={a}
            className={`grid h-16 place-items-center rounded-2xl text-sm font-semibold ${
              i === 4 ? "bg-brand-gradient text-white" : "bg-soft text-ink"
            }`}
          >
            {i === 4 ? "Z" : a}
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function ModuleVisual({ type }: { type: "chart" | "flow" | "shield" | "grid" }) {
  switch (type) {
    case "chart":
      return <ChartVisual />;
    case "flow":
      return <FlowVisual />;
    case "shield":
      return <ShieldVisual />;
    default:
      return <GridVisual />;
  }
}
