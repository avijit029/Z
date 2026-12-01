"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useMe } from "@/components/admin/Shell";
import { Glyph, PageTitle, Spinner } from "@/components/admin/ui";
import { api, type Summary } from "@/lib/cms/client";
import { collections, pages } from "@/lib/cms/registry";

export default function Dashboard() {
  const me = useMe();
  const [s, setS] = useState<Summary | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    api<Summary>("summary").then(setS).catch((e) => setError(e.message));
  }, []);
  const count = (type: string) => s?.types.find((t) => t.type === type);
  const totalDrafts = s?.types.reduce((n, t) => n + t.drafts, 0) ?? 0;

  return (
    <>
      <PageTitle title={`Welcome${me ? `, ${me.name.split(" ")[0]}` : ""}`} subtitle="Edit any page of the website. Changes go live when you publish them." />
      {error && <p className="mb-6 rounded-xl bg-[#fdecea] px-4 py-3 text-sm text-[#b42318]">{error}</p>}
      {!s && !error && <Spinner />}
      {s && (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "New leads", value: s.submissions_new, href: "/admin/leads", icon: "mail", accent: "#ff7a1a" },
              { label: "Unpublished changes", value: totalDrafts, href: "#content", icon: "pen", accent: "#5b1fa8" },
              { label: "Media files", value: s.media, href: "/admin/media", icon: "folder", accent: "#0a4bb5" },
              { label: "Team members", value: s.users, href: me?.role === "admin" ? "/admin/users" : "#", icon: "users", accent: "#6d0f87" },
            ].map((c) => (
              <Link key={c.label} href={c.href} className="rounded-2xl bg-white p-5 ring-1 ring-line transition hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-28px_rgba(29,21,48,0.5)]">
                <span className="grid h-10 w-10 place-items-center rounded-xl text-white" style={{ background: c.accent }}>
                  <Glyph name={c.icon} className="h-5 w-5" />
                </span>
                <p className="mt-4 text-3xl font-bold text-ink">{c.value}</p>
                <p className="text-sm text-muted">{c.label}</p>
              </Link>
            ))}
          </div>

          <h2 id="content" className="mt-10 text-lg font-semibold text-ink">Pages</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {pages.map((p) => (
              <Link key={p.slug} href={`/admin/page/${p.slug}`} className="flex items-center gap-3 rounded-xl bg-white p-4 ring-1 ring-line transition hover:ring-brand-violet/40">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-soft text-brand-violet"><Glyph name={p.icon} /></span>
                <span className="font-medium text-ink">{p.label}</span>
              </Link>
            ))}
          </div>

          {collections.map((g) => (
            <div key={g.group}>
              <h2 className="mt-10 text-lg font-semibold text-ink">{g.group}</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {g.types.map((t) => {
                  const c = count(t.type);
                  return (
                    <Link key={t.type} href={`/admin/content/${t.type}`} className="flex items-center gap-3 rounded-xl bg-white p-4 ring-1 ring-line transition hover:ring-brand-violet/40">
                      <span className="grid h-9 w-9 place-items-center rounded-lg bg-soft text-brand-violet"><Glyph name={t.icon} /></span>
                      <span className="flex-1">
                        <span className="block font-medium text-ink">{t.label}</span>
                        <span className="block text-[13px] text-muted">
                          {c?.count ?? 0} items{c?.drafts ? ` · ${c.drafts} with unpublished changes` : ""}
                        </span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </>
      )}
    </>
  );
}
