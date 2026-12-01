import Link from "next/link";
import { icons } from "./icons";

type Item = { icon: string; title: string; text: string; href?: string };
export type ColumnsMenuData = {
  // accent: coloured title · tag: small pill after the title · shaded: grey column background
  columns: { title: string; color: string; items: Item[]; accent?: boolean; tag?: string; shaded?: boolean }[];
  // bottom strip: plain highlight links, or icon items in a 3-column grid
  highlights?: { title: string; text: string; href?: string }[];
  bottom?: (Item & { color: string })[];
};

function Icon({ name, color }: { name: string; color: string }) {
  return (
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl transition group-hover:scale-110" style={{ background: `${color}14`, color }}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]" aria-hidden="true">
        {icons[name]}
      </svg>
    </span>
  );
}

function Row({ it, color, onNavigate }: { it: Item; color: string; onNavigate: () => void }) {
  return (
    <Link href={it.href ?? "#contact"} onClick={onNavigate} className="group -mx-3 flex gap-3.5 rounded-xl px-3 py-2.5 transition hover:bg-white hover:shadow-[0_10px_24px_-18px_rgba(29,21,48,0.5)]">
      <Icon name={it.icon} color={color} />
      <span>
        <span className="block text-[15px] font-medium text-ink transition group-hover:text-brand-blue">{it.title}</span>
        <span className="block text-[13px] text-muted">{it.text}</span>
      </span>
    </Link>
  );
}

export default function ColumnsMegaMenu({ data, onNavigate }: { data: ColumnsMenuData; onNavigate: () => void }) {
  return (
    <div className="overflow-hidden rounded-[28px] bg-white shadow-[0_40px_80px_-30px_rgba(29,21,48,0.45)] ring-1 ring-line">
      {/* columns */}
      <div className="grid lg:grid-cols-3">
        {data.columns.map((c) => (
          <div key={c.title} className={`p-8 xl:p-10 ${c.shaded ? "bg-soft" : ""}`}>
            <p className="flex items-center gap-2 text-xl font-semibold" style={{ color: c.accent ? c.color : "#1d1530" }}>
              <span className="h-5 w-1 rounded-full" style={{ background: c.color }} />
              {c.title}
              {c.tag && (
                <span className="ml-1 rounded-full bg-[#e8ecff] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-brand-blue">{c.tag}</span>
              )}
            </p>
            <ul className="mt-5 space-y-1">
              {c.items.map((it) => (
                <li key={it.title}>
                  <Row it={it} color={c.color} onNavigate={onNavigate} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* bottom: icon grid */}
      {data.bottom && (
        <ul className="grid gap-y-1 bg-soft py-5 lg:grid-cols-3">
          {data.bottom.map((it) => (
            <li key={it.title} className="px-8 xl:px-10">
              <Row it={it} color={it.color} onNavigate={onNavigate} />
            </li>
          ))}
        </ul>
      )}

      {/* bottom: highlight links */}
      {data.highlights && (
        <div className="grid gap-y-2 bg-soft py-6 lg:grid-cols-3">
          {data.highlights.map((h) => (
            <Link key={h.title} href={h.href ?? "#contact"} onClick={onNavigate} className="group mx-5 flex xl:mx-7 items-start justify-between gap-4 rounded-2xl p-3 transition hover:bg-white">
              <span>
                <span className="block text-lg font-semibold text-ink transition group-hover:text-brand-blue">{h.title}</span>
                <span className="mt-0.5 block text-[13px] text-muted">{h.text}</span>
              </span>
              <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#e8ecff] text-brand-blue opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100">
                <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M4 10h12M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
