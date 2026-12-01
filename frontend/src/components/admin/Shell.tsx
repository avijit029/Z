"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import { api, type Me } from "@/lib/cms/client";
import { collections, pages, settings } from "@/lib/cms/registry";
import { Glyph, ToastProvider } from "./ui";

const MeCtx = createContext<Me | null>(null);
export const useMe = () => useContext(MeCtx);

function NavLink({ href, icon, label, badge }: { href: string; icon: string; label: string; badge?: number }) {
  const path = usePathname();
  const on = href === "/admin" ? path === "/admin" : path === href || path.startsWith(`${href}/`);
  return (
    <Link href={href} className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-[14px] transition ${on ? "bg-white/15 font-semibold text-white" : "text-white/70 hover:bg-white/10 hover:text-white"}`}>
      <Glyph name={icon} />
      <span className="flex-1 truncate">{label}</span>
      {!!badge && <span className="rounded-full bg-brand-orange px-1.5 text-[11px] font-bold text-white">{badge}</span>}
    </Link>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-5">
      <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/40">{title}</p>
      <div className="mt-1.5 space-y-0.5">{children}</div>
    </div>
  );
}

export default function Shell({ children }: { children: React.ReactNode }) {
  const [me, setMe] = useState<Me | null>(null);
  const [newLeads, setNewLeads] = useState(0);
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const path = usePathname();

  useEffect(() => {
    api<Me>("me").then(setMe).catch(() => {});
    api<{ submissions_new: number }>("summary").then((s) => setNewLeads(s.submissions_new)).catch(() => {});
  }, [path]);
  useEffect(() => setOpen(false), [path]);

  async function logout() {
    await fetch("/api/cms-auth/logout", { method: "POST" });
    router.replace("/admin/login");
  }

  return (
    <MeCtx.Provider value={me}>
      <ToastProvider>
        <div className="min-h-screen bg-[#f6f5fa] lg:grid lg:grid-cols-[260px_1fr]">
          <aside className={`fixed inset-y-0 left-0 z-40 w-[260px] overflow-y-auto bg-[#120b22] px-3 py-5 transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
            <Link href="/admin" className="flex items-center gap-2.5 px-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-white">
                <Image src="/brand/zinopha-mark.png" alt="" width={24} height={24} />
              </span>
              <span>
                <span className="block text-[15px] font-semibold text-white">Zinopha CMS</span>
                <span className="block text-[11px] text-white/50">Content admin</span>
              </span>
            </Link>
            <div className="mt-5 space-y-0.5">
              <NavLink href="/admin" icon="chart" label="Dashboard" />
              <NavLink href="/admin/leads" icon="mail" label="Leads" badge={newLeads} />
              <NavLink href="/admin/media" icon="folder" label="Media library" />
            </div>
            <Section title="Pages">
              {pages.map((p) => (
                <NavLink key={p.slug} href={`/admin/page/${p.slug}`} icon={p.icon} label={p.label} />
              ))}
            </Section>
            {collections.map((g) => (
              <Section key={g.group} title={g.group}>
                {g.types.map((t) => (
                  <NavLink key={t.type} href={`/admin/content/${t.type}`} icon={t.icon} label={t.label} />
                ))}
              </Section>
            ))}
            <Section title="Settings">
              {settings.map((p) => (
                <NavLink key={p.slug} href={`/admin/page/${p.slug}`} icon={p.icon} label={p.label} />
              ))}
              {me?.role === "admin" && <NavLink href="/admin/users" icon="users" label="Users" />}
            </Section>
          </aside>
          {open && <button aria-label="Close menu" className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setOpen(false)} />}

          <div className="min-w-0">
            <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-line bg-white/85 px-5 py-3 backdrop-blur">
              <button className="rounded-lg p-2 text-ink hover:bg-soft lg:hidden" aria-label="Open menu" onClick={() => setOpen(true)}>
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" /></svg>
              </button>
              <a href="/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-brand-violet">
                <Glyph name="globe" /> View website
              </a>
              <div className="flex items-center gap-3">
                {me && (
                  <span className="hidden text-right sm:block">
                    <span className="block text-[13px] font-semibold text-ink">{me.name}</span>
                    <span className="block text-[11px] capitalize text-muted">{me.role}</span>
                  </span>
                )}
                <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-gradient text-[13px] font-bold text-white">{me?.name?.[0]?.toUpperCase() ?? "·"}</span>
                <button onClick={logout} className="rounded-lg px-3 py-1.5 text-sm font-medium text-muted hover:bg-soft hover:text-ink">Sign out</button>
              </div>
            </header>
            <main className="mx-auto max-w-[1200px] px-5 py-8">{children}</main>
          </div>
        </div>
      </ToastProvider>
    </MeCtx.Provider>
  );
}
