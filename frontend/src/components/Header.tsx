"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useShared } from "@/lib/content/client";
import AiMegaMenu from "./AiMegaMenu";
import MegaMenu from "./MegaMenu";
import ColumnsMegaMenu from "./ColumnsMegaMenu";
import BlogMegaMenu from "./BlogMegaMenu";
import CompanyMegaMenu from "./CompanyMegaMenu";
import { icons } from "./icons";
import { openQuery } from "./QueryModal";

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`h-4 w-4 ${className}`} fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="M5.5 8l4.5 4.5L14.5 8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Sparkles() {
  return (
    <svg viewBox="0 0 24 24" className="pointer-events-none absolute -left-2.5 -top-2.5 h-5 w-5 text-brand-blue" fill="currentColor" aria-hidden="true">
      <path d="M10 3l1.6 5.4L17 10l-5.4 1.6L10 17l-1.6-5.4L3 10l5.4-1.6z" />
      <path d="M18 2l.7 2.3L21 5l-2.3.7L18 8l-.7-2.3L15 5l2.3-.7z" opacity="0.8" />
    </svg>
  );
}

export default function Header() {
  const { nav, servicesMenu, industriesMenu, expertiseMenu } = useShared().navigation;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [megaOpen, setMegaOpen] = useState<null | "products" | "ai" | "services" | "industries" | "expertise" | "company" | "blog">(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openMega = (kind: "products" | "ai" | "services" | "industries" | "expertise" | "company" | "blog") => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(kind);
  };
  const keepMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };
  const closeMegaSoon = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMegaOpen(null), 150);
  };
  const closeMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(null);
  };

  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMegaOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [megaOpen]);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-[0_1px_0_rgba(29,21,48,0.06)]">
      <div className="mx-auto flex h-[76px] w-full max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 xl:px-16">
        <Link href="/" aria-label="Zinopha home" className="shrink-0">
          <Image
            src="/brand/zinopha-logo.png"
            alt="Zinopha"
            width={900}
            height={188}
            priority
            className="h-9 w-auto mix-blend-multiply"
          />
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-3">
            {nav.map((item) => (
              <li key={item.label} className="group relative">
                {item.mega ? (
                  <button
                    type="button"
                    onMouseEnter={() => openMega(item.mega!)}
                    onMouseLeave={closeMegaSoon}
                    onClick={() => (megaOpen === item.mega ? closeMega() : openMega(item.mega!))}
                    aria-expanded={megaOpen === item.mega}
                    aria-controls={`${item.mega}-menu`}
                    className={
                      item.highlight
                        ? `relative ml-1 mr-2 flex items-center gap-1 rounded-full bg-[linear-gradient(135deg,#dfe6ff_0%,#ece2ff_100%)] px-4 py-1.5 text-[15px] font-semibold text-brand-blue transition ${megaOpen === item.mega ? "shadow-[0_8px_20px_-10px_rgba(10,75,181,0.6)]" : ""}`
                        : `relative flex items-center gap-1.5 rounded-lg px-3 py-2 text-[15px] transition ${megaOpen === item.mega ? "text-brand-violet" : "text-ink hover:text-brand-violet"}`
                    }
                  >
                    {item.highlight && <Sparkles />}
                    {item.label}
                    {!item.highlight && <Chevron className={`transition ${megaOpen === item.mega ? "rotate-180" : ""}`} />}
                    {megaOpen === item.mega && (
                      <span className={`absolute left-1/2 ${item.highlight ? "top-[calc(100%+30px)]" : "top-[calc(100%+26px)]"} z-20 h-4 w-4 -translate-x-1/2 rotate-45 rounded-[3px] bg-white`} />
                    )}
                  </button>
                ) : item.children ? (
                  <>
                    <button
                      type="button"
                      className={
                        item.highlight
                          ? "relative ml-1 mr-2 flex items-center gap-1 rounded-full bg-[linear-gradient(135deg,#dfe6ff_0%,#ece2ff_100%)] px-4 py-1.5 text-[15px] font-semibold text-brand-blue transition hover:shadow-[0_8px_20px_-10px_rgba(10,75,181,0.6)]"
                          : "flex items-center gap-1.5 px-3 py-2 text-[15px] text-ink transition hover:text-brand-violet"
                      }
                      aria-haspopup="true"
                    >
                      {item.highlight && <Sparkles />}
                      {item.label}
                      {!item.highlight && <Chevron className="transition group-hover:rotate-180" />}
                    </button>
                    <div
                      className={`invisible absolute top-full pt-3 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 ${
                        item.wide ? "left-1/2 w-[620px] -translate-x-1/2" : item.highlight ? "left-0 w-80" : "left-1/2 w-80 -translate-x-1/2"
                      }`}
                    >
                      <ul className={`rounded-2xl border border-line bg-white p-3 shadow-[0_24px_50px_-20px_rgba(29,21,48,0.3)] ${item.wide ? "grid grid-cols-2 gap-1" : ""}`}>
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <Link href={child.href} className="flex gap-3 rounded-xl px-3 py-2.5 transition hover:bg-soft">
                              {child.icon && (
                                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-soft text-brand-violet">
                                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                                    {icons[child.icon]}
                                  </svg>
                                </span>
                              )}
                              <span>
                                <span className="block text-sm font-semibold text-ink">{child.label}</span>
                                {child.description && <span className="block text-xs text-muted">{child.description}</span>}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                ) : (
                  <Link href={item.href!} className="block px-3 py-2 text-[15px] text-ink transition hover:text-brand-violet">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <button type="button" onClick={() => openQuery("trial")} className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-brand-violet bg-white font-semibold text-brand-violet transition hover:-translate-y-0.5 hover:bg-soft px-5 py-2.5 text-[15px]">
            Free Trial
          </button>
          <button type="button" onClick={() => openQuery("demo")} className="inline-flex items-center justify-center gap-2 rounded-xl bg-cta-gradient font-semibold text-white shadow-[0_10px_24px_-12px_rgba(74,35,176,0.7)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-12px_rgba(74,35,176,0.8)] px-6 py-3 text-[15px]">
            Book a demo
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="rounded-lg p-2 text-ink lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen ? <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />}
          </svg>
        </button>
      </div>

      {/* Products mega menu (desktop) */}
      {megaOpen && (
        <>
          <div aria-hidden="true" className="fixed inset-x-0 bottom-0 top-[76px] z-0 hidden bg-ink/35 backdrop-blur-[2px] lg:block" onClick={closeMega} />
          <div
            id={`${megaOpen}-menu`}
            className="cc-card-in absolute inset-x-0 top-full z-10 hidden max-h-[calc(100vh-96px)] overflow-y-auto px-5 pt-4 sm:px-8 lg:block xl:px-16"
            onMouseEnter={keepMega}
            onMouseLeave={closeMegaSoon}
          >
            <div className="mx-auto max-w-[1312px] pb-6">
              {megaOpen === "ai" ? (
                <AiMegaMenu onNavigate={closeMega} />
              ) : megaOpen === "services" ? (
                <ColumnsMegaMenu data={servicesMenu} onNavigate={closeMega} />
              ) : megaOpen === "industries" ? (
                <ColumnsMegaMenu data={industriesMenu} onNavigate={closeMega} />
              ) : megaOpen === "expertise" ? (
                <ColumnsMegaMenu data={expertiseMenu} onNavigate={closeMega} />
              ) : megaOpen === "company" ? (
                <CompanyMegaMenu onNavigate={closeMega} />
              ) : megaOpen === "blog" ? (
                <BlogMegaMenu onNavigate={closeMega} />
              ) : (
                <MegaMenu onNavigate={closeMega} />
              )}
            </div>
          </div>
        </>
      )}

      {/* Mobile menu */}
      {mobileOpen && (
        <nav aria-label="Mobile" className="max-h-[calc(100vh-76px)] overflow-y-auto border-t border-line bg-white lg:hidden">
          <div className="px-5 py-4 sm:px-8">
            <ul className="space-y-1">
              {nav.map((item) => (
                <li key={item.label}>
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setOpenGroup(openGroup === item.label ? null : item.label)}
                        className="flex w-full items-center justify-between px-3 py-3 text-left font-medium text-ink"
                        aria-expanded={openGroup === item.label}
                      >
                        <span className={item.highlight ? "rounded-full bg-[linear-gradient(135deg,#dfe6ff_0%,#ece2ff_100%)] px-3 py-0.5 font-semibold text-brand-blue" : ""}>{item.label}</span>
                        <Chevron className={`transition ${openGroup === item.label ? "rotate-180" : ""}`} />
                      </button>
                      {openGroup === item.label && (
                        <ul className="mb-2 ml-3 border-l border-line pl-3">
                          {item.children.map((child) => (
                            <li key={child.label}>
                              <Link href={child.href} onClick={() => setMobileOpen(false)} className="block px-3 py-2 text-sm text-muted">
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <Link href={item.href!} onClick={() => setMobileOpen(false)} className="block px-3 py-3 font-medium text-ink">
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-4 grid gap-3">
              <button type="button" onClick={() => { setMobileOpen(false); openQuery("trial"); }} className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-brand-violet bg-white font-semibold text-brand-violet transition hover:-translate-y-0.5 hover:bg-soft px-6 py-3 text-sm">Free Trial</button>
              <button type="button" onClick={() => { setMobileOpen(false); openQuery("demo"); }} className="inline-flex items-center justify-center gap-2 rounded-xl bg-cta-gradient font-semibold text-white shadow-[0_10px_24px_-12px_rgba(74,35,176,0.7)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-12px_rgba(74,35,176,0.8)] px-6 py-3 text-sm">Book a demo</button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
