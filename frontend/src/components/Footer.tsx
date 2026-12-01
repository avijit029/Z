"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { insightHrefs } from "@/lib/blog";
import { aiMenu, footer, siteConfig } from "@/lib/site";
import { icons } from "./icons";
import { ArrowIcon } from "./ui";

/** footer industry chips → industry pages */
const footerIndustryHref: Record<string, string> = {
  Healthcare: "/industries/ehr-emr-patient-portals",
  Logistics: "/industries/warehouse-management",
  FinTech: "/industries/fintech",
  Marketplace: "/industries/marketplaces",
  Retail: "/industries/retail",
  Travel: "/industries/travel",
  Education: "/industries/education",
};

function Icon({ name, className = "h-4 w-4" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

const heading = "text-[13px] font-semibold uppercase tracking-[0.14em] text-white/45";
const link = "text-sm text-white/65 transition hover:text-white";

/* ------------------------------------------------------------------ */
/* Services explorer — every link stays in the DOM, one group visible  */
/* ------------------------------------------------------------------ */

function ServicesExplorer() {
  const [active, setActive] = useState(0);
  const group = footer.services[active];

  return (
    <div className="grid overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] lg:grid-cols-[1.35fr_1fr]">
      {/* categories */}
      <div className="border-b border-white/10 p-5 sm:p-6 lg:border-b-0 lg:border-r">
        <p className={heading}>Services</p>
        <div role="tablist" aria-label="Service categories" className="-mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          {footer.services.map((s, i) => {
            const on = i === active;
            return (
              <button
                key={s.title}
                type="button"
                role="tab"
                id={`svc-tab-${i}`}
                aria-selected={on}
                aria-controls={`svc-panel-${i}`}
                onClick={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-2 text-[13px] font-medium transition ${
                  on
                    ? "border-transparent bg-brand-gradient text-white shadow-[0_10px_24px_-12px_rgba(138,43,226,0.9)]"
                    : "border-white/15 text-white/70 hover:border-white/30 hover:text-white"
                }`}
              >
                <Icon name={s.icon} className="h-3.5 w-3.5" />
                {s.title}
                <span className={`rounded-full px-1.5 text-[10px] ${on ? "bg-white/25" : "bg-white/10 text-white/50"}`}>{s.links.length}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* links of the active category */}
      <div className="relative p-5 sm:p-6">
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-purple/25 blur-3xl" />
        {footer.services.map((s, i) => (
          <div key={s.title} role="tabpanel" id={`svc-panel-${i}`} aria-labelledby={`svc-tab-${i}`} hidden={i !== active} className="relative">
            <p className="flex items-center gap-2 text-lg font-semibold text-white">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/10 text-brand-orange">
                <Icon name={s.icon} />
              </span>
              {s.title}
            </p>
            <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {s.links.map((l) => (
                <li key={l}>
                  <Link href={aiMenu.pages[l] ?? "#"} className="group/l inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-white">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-brand-orange transition-all group-hover/l:w-3" />
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="relative mt-5 text-xs text-white/40">
          {active + 1} / {footer.services.length} · {group.title}
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export default function Footer() {
  return (
    <footer id="contact" className="relative scroll-mt-24 overflow-hidden bg-[#120b22] text-white">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-brand-blue/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-brand-plum/30 blur-[120px]" />

      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 xl:px-16">
        {/* top: brand · emails · CTA */}
        <div className="flex flex-col gap-8 py-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <span className="w-fit rounded-2xl bg-white px-4 py-2.5">
              <Image src="/brand/zinopha-logo.png" alt="Zinopha" width={900} height={188} className="h-7 w-auto" />
            </span>
            <p className="max-w-xs text-sm leading-relaxed text-white/60">{footer.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {footer.emails.map((e) => (
              <a key={e.email} href={`mailto:${e.email}`} className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2.5 transition hover:border-white/30">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-white/45">{e.label}</span>
                <span className="mt-0.5 flex items-center gap-1.5 text-sm font-medium text-white">
                  <Icon name="mail" className="h-3.5 w-3.5 text-brand-orange" /> {e.email}
                </span>
              </a>
            ))}
            <a href={footer.cta.href} className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3.5 text-sm font-semibold text-brand-violet transition hover:-translate-y-0.5">
              {footer.cta.label} <ArrowIcon />
            </a>
          </div>
        </div>

        <ServicesExplorer />

        {/* compact info row */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-10 md:grid-cols-4">
          <nav aria-label="Insights">
            <p className={heading}>Insights</p>
            <ul className="mt-4 space-y-2">
              {footer.insights.map((l) => (
                <li key={l}><Link href={insightHrefs[l] ?? "/blog"} className={link}>{l}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Industries">
            <p className={heading}>Industries</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {footer.industries.map((l) => (
                <li key={l}>
                  <Link href={footerIndustryHref[l] ?? "/industries"} className="inline-block rounded-full border border-white/15 px-3 py-1 text-[13px] text-white/70 transition hover:border-brand-orange hover:text-white">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className={heading}>Offices</p>
            <ul className="mt-4 space-y-4">
              {footer.offices.map((o) => (
                <li key={o.city}>
                  <a href={`tel:${o.phone.replace(/\s/g, "")}`} className="block text-sm font-medium text-white transition hover:text-brand-orange">{o.phone}</a>
                  <span className="mt-0.5 flex items-center gap-1.5 text-sm text-white/60">
                    <Icon name="globe" className="h-3.5 w-3.5" /> {o.city}
                  </span>
                </li>
              ))}
              <li>
                <a href={`mailto:${siteConfig.email}`} className="text-sm text-white/60 transition hover:text-white">{siteConfig.email}</a>
              </li>
            </ul>
          </div>

          <nav aria-label="Social">
            <p className={heading}>Follow us</p>
            <ul className="mt-4 flex flex-wrap gap-2 lg:grid lg:grid-cols-2">
              {footer.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="flex items-center justify-between gap-1.5 whitespace-nowrap rounded-xl bg-white/[0.05] px-3 py-2 text-[13px] text-white/75 transition hover:bg-white/10 hover:text-white">
                    {s.label}
                    <svg viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M6 14L14 6M7 6h7v7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* bottom bar */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-[13px] text-white/50 md:flex-row md:items-center md:justify-between">
          <p className="flex items-center gap-3">
            <span>© {new Date().getFullYear()} Zinopha™. All rights reserved.</span>
            <span className="inline-flex items-center gap-1 rounded-full border border-white/15 px-2 py-0.5 text-white/60">
              <Icon name="globe" className="h-3 w-3" /> EN
            </span>
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {footer.legal.map((l) => (
              <Link key={l.label} href={l.href} className="transition hover:text-white">{l.label}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
