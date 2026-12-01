import Image from "next/image";
import Link from "next/link";
import { useShared } from "@/lib/content/client";
import { icons } from "./icons";

function Icon({ name, className = "", color = "currentColor" }: { name: string; className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

function Group({ icon, title, href, links, onNavigate }: { icon: string; title: string; href: string; links: string[]; onNavigate: () => void }) {
  return (
    <div>
      <Link href={href} onClick={onNavigate} className="group flex items-center gap-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-soft text-brand-violet transition group-hover:bg-brand-violet group-hover:text-white">
          <Icon name={icon} className="h-5 w-5" />
        </span>
        <span className="text-xl font-medium text-ink transition group-hover:text-brand-violet">{title}</span>
      </Link>
      <ul className="mt-4 space-y-3 pl-12">
        {links.map((l) => (
          <li key={l}>
            <Link href={href} onClick={onNavigate} className="text-[15px] text-ink/80 transition hover:text-brand-violet">
              {l}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function MegaMenu({ onNavigate }: { onNavigate: () => void }) {
  const { columns, panels, promo } = useShared().navigation.productsMenu;

  return (
    <div className="grid gap-8 rounded-[24px] bg-white p-8 shadow-[0_40px_80px_-30px_rgba(29,21,48,0.45)] ring-1 ring-line xl:grid-cols-[1fr_1fr_1fr_0.95fr] xl:gap-10 xl:p-10">
      {/* product groups */}
      {columns.map((col, i) => (
        <div key={i} className="space-y-9">
          {col.map((g) => (
            <Group key={g.title} {...g} onNavigate={onNavigate} />
          ))}
        </div>
      ))}

      {/* lavender panels */}
      <div className="space-y-5">
        {panels.map((p) => (
          <div key={p.title} className="rounded-2xl bg-[#f4f2fd] p-5">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-white text-brand-violet shadow-sm">
                <Icon name={p.icon} className="h-5 w-5" />
              </span>
              <p className="text-xl font-medium text-ink">{p.title}</p>
            </div>
            <ul className="mt-4 space-y-2.5">
              {p.items.map((it) => (
                <li key={it.title}>
                  <Link
                    href="/#roles"
                    onClick={onNavigate}
                    className="flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3 transition hover:-translate-y-0.5 hover:border-brand-violet/40 hover:shadow-[0_10px_24px_-16px_rgba(91,31,168,0.6)]"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full" style={{ background: `${it.color}18` }}>
                      <Icon name={it.icon} className="h-[18px] w-[18px]" color={it.color} />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-ink">{it.title}</span>
                      {it.subtitle && <span className="block text-xs text-muted">{it.subtitle}</span>}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* promo */}
      <div className="self-start rounded-2xl bg-[#f4f2fd] p-5">
        <div className="relative overflow-hidden rounded-xl bg-[linear-gradient(135deg,#1d0b4f_0%,#4a1fa8_55%,#8a2be2_100%)] p-5 text-white">
          <div aria-hidden="true" className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-brand-orange/40 blur-2xl" />
          <div aria-hidden="true" className="absolute -bottom-10 left-10 h-28 w-28 rounded-full bg-brand-blue/50 blur-2xl" />
          <div className="relative flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-white">
              <Image src="/brand/zinopha-mark.png" alt="" width={500} height={500} className="h-4 w-4 mix-blend-multiply" />
            </span>
            <span className="text-xs font-semibold tracking-wide text-white/80">zinopha</span>
          </div>
          <p className="relative mt-4 text-lg font-bold leading-snug">{promo.banner}</p>
          <span className="relative mt-5 inline-flex items-center gap-1.5 rounded-md bg-white px-3 py-1.5 text-xs font-semibold text-brand-violet">
            {promo.cta.label} ↗
          </span>
        </div>
        <span className="mt-5 inline-block rounded-md bg-cta-gradient px-3 py-1 text-xs font-semibold text-white">{promo.tag}</span>
        <p className="mt-3 text-lg text-ink">{promo.title}</p>
        <Link href={promo.cta.href} onClick={onNavigate} className="mt-2 inline-flex items-center gap-1.5 font-semibold text-brand-violet hover:gap-2.5 transition-all">
          {promo.cta.label}
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M8 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
