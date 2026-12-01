import Link from "next/link";
import { useShared } from "@/lib/content/client";
import { icons } from "./icons";

const toolColors = ["#d97757", "#1d1530", "#5b1fa8", "#ff7a1a", "#e0533a", "#0a4bb5"];

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

function Arrow() {
  return (
    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#e8ecff] text-brand-blue transition group-hover:translate-x-0.5 group-hover:bg-brand-blue group-hover:text-white">
      <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
        <path d="M4 10h12M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default function AiMegaMenu({ onNavigate }: { onNavigate: () => void }) {
  const { aiMenu } = useShared().navigation;
  return (
    <div className="overflow-hidden rounded-[28px] bg-white shadow-[0_40px_80px_-30px_rgba(29,21,48,0.45)] ring-1 ring-line">
      {/* service columns */}
      <div className="grid grid-cols-2 gap-8 p-8 xl:grid-cols-4 xl:gap-10 xl:p-10">
        {aiMenu.columns.map((c) => (
          <div key={c.title}>
            <p className="flex items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[linear-gradient(135deg,#e4e9ff_0%,#efe3ff_100%)] text-brand-violet">
                <Icon name={c.icon} className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold uppercase tracking-[0.1em] text-muted">{c.title}</span>
            </p>
            <ul className="mt-4 space-y-3 pl-12">
              {c.links.map((l) => (
                <li key={l}>
                  <Link href={aiMenu.pages[l] ?? "#contact"} onClick={onNavigate} className="text-[15px] text-ink transition hover:text-brand-blue">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* feature cards */}
      <div className="grid gap-4 bg-soft p-6 xl:grid-cols-3 xl:p-8">
        {aiMenu.features.map((f, fi) => (
          <Link
            key={f.title}
            href="#contact"
            onClick={onNavigate}
            className="group rounded-2xl bg-white p-5 ring-1 ring-transparent transition hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-22px_rgba(10,75,181,0.55)] hover:ring-brand-blue/20"
          >
            <span className="flex items-start justify-between gap-3">
              <span className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.08em] text-brand-blue/80">
                {f.title}
                {f.tag && <span className="rounded-full bg-[#e8ecff] px-2 py-0.5 text-[11px] normal-case tracking-normal text-brand-blue">{f.tag}</span>}
              </span>
              <Arrow />
            </span>
            {f.text && <span className="mt-2 block text-[15px] text-ink">{f.text}</span>}
            {f.tools && (
              <span className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                {f.tools.map((t, ti) => {
                  const color = toolColors[(fi * 3 + ti) % toolColors.length];
                  return (
                    <span key={t} className="inline-flex items-center gap-1.5 text-[15px] text-ink">
                      <span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: color }} />
                      {t}
                    </span>
                  );
                })}
              </span>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
