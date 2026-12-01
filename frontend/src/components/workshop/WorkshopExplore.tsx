import Link from "next/link";
import type { WorkshopContent } from "@/lib/workshop";

export default function WorkshopExplore({ w }: { w: WorkshopContent }) {
  const { explore } = w;
  if (!explore) return null;

  return (
    <section className="mx-auto w-full max-w-[1440px] px-5 pt-12 sm:px-8 sm:pt-16 xl:px-16">
      <div className="grid gap-8 rounded-[28px] bg-soft p-7 sm:rounded-[40px] sm:p-10 lg:grid-cols-[0.8fr_1.6fr] lg:items-center lg:gap-10 xl:p-14">
        <div>
          <h2 className="text-3xl font-semibold leading-tight text-ink sm:text-[2.3rem]">{explore.title}</h2>
          <p className="mt-4 text-base leading-relaxed text-ink/80">{explore.text}</p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {explore.items.map((it) => (
            <li key={it.title}>
              <Link
                href={it.href}
                className="group flex h-full flex-col justify-between gap-6 rounded-[22px] bg-[linear-gradient(120deg,#efe3ff_0%,#e9e7ff_55%,#dfe3ff_100%)] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_44px_-26px_rgba(91,31,168,0.6)] sm:p-7"
              >
                <span className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-ink/80">{it.tag}</span>
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/60 text-brand-violet transition group-hover:bg-brand-violet group-hover:text-white">
                    <svg viewBox="0 0 20 20" className="h-4 w-4 transition group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                      <path d="M4 10h12M11 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </span>
                <span className="text-lg font-medium leading-snug text-ink sm:text-xl">{it.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
