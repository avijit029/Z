import Link from "next/link";
import { useShared } from "@/lib/content/client";
import { icons } from "./icons";

export default function BlogMegaMenu({ onNavigate }: { onNavigate: () => void }) {
  const { blogMenu } = useShared().navigation;
  return (
    <div className="mx-auto grid max-w-[780px] overflow-hidden rounded-[28px] bg-white shadow-[0_40px_80px_-30px_rgba(29,21,48,0.45)] ring-1 ring-line sm:grid-cols-2">
      {blogMenu.columns.map((col, ci) => (
        <ul key={ci} className={`space-y-1 p-6 xl:p-8 ${ci === 1 ? "bg-soft" : ""}`}>
          {col.map((it) => (
            <li key={it.title}>
              <Link href={it.href} onClick={onNavigate} className="group flex gap-4 rounded-2xl p-3 transition hover:bg-white hover:shadow-[0_12px_28px_-20px_rgba(29,21,48,0.55)]">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[linear-gradient(135deg,#e4e9ff_0%,#efe3ff_100%)] text-brand-violet transition group-hover:bg-brand-gradient group-hover:text-white">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                    {icons[it.icon]}
                  </svg>
                </span>
                <span>
                  <span className="block text-lg font-semibold text-ink transition group-hover:text-brand-blue">{it.title}</span>
                  <span className="mt-0.5 block text-[13px] leading-relaxed text-muted">{it.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
