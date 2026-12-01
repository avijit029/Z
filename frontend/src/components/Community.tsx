import Link from "next/link";
import { getContent } from "@/lib/content";
import { icons } from "./icons";

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

export default async function Community() {
  const { community } = (await getContent()).home;
  return (
    <section id="community" className="relative scroll-mt-24 overflow-hidden bg-hero-pastel py-16 sm:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 xl:px-16">
        <div className="text-center">
          <p className="text-sm font-semibold tracking-[0.08em] text-brand-violet sm:text-base">{community.eyebrow}</p>
          <h2 className="mx-auto mt-4 max-w-4xl text-[1.75rem] font-semibold leading-tight text-ink sm:text-4xl xl:text-[2.6rem]">
            {community.title}
          </h2>
        </div>

        <div className="relative mt-10 grid overflow-hidden rounded-[24px] bg-white shadow-[0_30px_70px_-45px_rgba(91,31,168,0.5)] ring-1 ring-line sm:mt-12 lg:grid-cols-2">
          <span aria-hidden="true" className="absolute bottom-12 left-1/2 top-12 hidden w-[2px] -translate-x-1/2 rounded-full bg-brand-gradient opacity-40 lg:block" />
          {community.items.map((item, i) => (
            <article
              key={item.label}
              className={`p-7 sm:p-10 xl:p-12 ${
                i === 1 ? "border-t border-line lg:border-t-0" : ""
              }`}
            >
              <p className="flex items-center gap-3 text-lg font-medium uppercase tracking-wide text-brand-violet sm:text-xl">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-cta-gradient text-white">
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                {item.label}
              </p>
              <h3 className="mt-6 text-2xl font-semibold leading-tight text-ink sm:text-3xl xl:text-[2.2rem]">{item.title}</h3>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/80">{item.text}</p>
              <Link
                href={item.cta.href}
                className={`mt-7 inline-flex items-center justify-center gap-2.5 rounded-xl px-7 py-3.5 text-[15px] font-semibold transition hover:-translate-y-0.5 ${
                  item.cta.style === "primary"
                    ? "bg-cta-gradient text-white shadow-[0_12px_26px_-14px_rgba(74,35,176,0.8)]"
                    : "border-2 border-brand-violet/40 bg-white text-ink hover:border-brand-violet"
                }`}
              >
                {item.cta.style === "outline" && (
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-gradient text-white">
                    <svg viewBox="0 0 24 24" className="ml-0.5 h-3 w-3" fill="currentColor" aria-hidden="true">
                      <path d="M8 5.5v13l11-6.5z" />
                    </svg>
                  </span>
                )}
                {item.cta.label}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
