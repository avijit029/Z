import Link from "next/link";
import { useShared } from "@/lib/content/client";
import { icons } from "./icons";

function Glyph({ name, className = "" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

/* Round seal with a dashed inner ring */
function Seal({ icon, color }: { icon: string; color: string }) {
  return (
    <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white shadow-[0_6px_16px_-8px_rgba(29,21,48,0.45)] ring-1 ring-line">
      <span className="absolute inset-1.5 rounded-full border border-dashed" style={{ borderColor: `${color}66` }} />
      <span className="grid h-8 w-8 place-items-center rounded-full text-white" style={{ background: color }}>
        <Glyph name={icon} className="h-4 w-4" />
      </span>
    </span>
  );
}

export default function CompanyMegaMenu({ onNavigate }: { onNavigate: () => void }) {
  const { companyMenu } = useShared().navigation;
  return (
    <div className="mx-auto max-w-[780px] overflow-hidden rounded-[28px] bg-white shadow-[0_40px_80px_-30px_rgba(29,21,48,0.45)] ring-1 ring-line">
      {/* company links */}
      <ul className="grid grid-cols-2 gap-x-10 gap-y-1 p-8">
        {companyMenu.links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} onClick={onNavigate} className="group -mx-3 flex items-center gap-4 rounded-xl px-3 py-2.5 transition hover:bg-soft">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[linear-gradient(135deg,#e4e9ff_0%,#efe3ff_100%)] text-brand-violet transition group-hover:bg-brand-gradient group-hover:text-white">
                <Glyph name={l.icon} className="h-[18px] w-[18px]" />
              </span>
              <span className="text-lg font-semibold text-ink transition group-hover:text-brand-blue">{l.label}</span>
              {l.tag && <span className="rounded-full bg-[#e8ecff] px-2 py-0.5 text-[11px] font-semibold text-brand-blue">{l.tag}</span>}
            </Link>
          </li>
        ))}
      </ul>

      {/* press releases */}
      <div className="bg-soft px-8 py-7">
        <p className="flex items-center gap-3 text-lg font-semibold text-ink">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-white text-brand-violet ring-1 ring-line">
            <Glyph name="news" className="h-[18px] w-[18px]" />
          </span>
          {companyMenu.pressTitle}
        </p>
        <ul className="mt-5 grid grid-cols-2 gap-x-10 gap-y-4 pl-[52px]">
          {companyMenu.press.map((p) => (
            <li key={p.title}>
              <Link href={p.href} onClick={onNavigate} className="group flex items-center gap-3.5">
                <Seal icon={p.icon} color={p.color} />
                <span>
                  <span className="block text-[15px] font-medium text-ink transition group-hover:text-brand-blue">{p.title}</span>
                  <span className="block text-[13px] text-muted">{p.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
