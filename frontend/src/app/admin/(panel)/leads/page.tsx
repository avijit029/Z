"use client";

import { useCallback, useEffect, useState } from "react";
import { useMe } from "@/components/admin/Shell";
import { Btn, Empty, PageTitle, Spinner, timeAgo, useToast } from "@/components/admin/ui";
import { api, type Submission } from "@/lib/cms/client";

const kinds: Record<string, string> = { contact: "Contact", trial: "Free trial", demo: "Demo", partner: "Partner" };
const statusStyle = { new: "bg-[#fff4e5] text-[#b54708]", read: "bg-soft text-muted", archived: "bg-soft text-muted/70" };

export default function Leads() {
  const toast = useToast();
  const me = useMe();
  const [items, setItems] = useState<Submission[] | null>(null);
  const [status, setStatus] = useState("");
  const [kind, setKind] = useState("");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<number | null>(null);

  const query = new URLSearchParams(Object.entries({ status, kind, q }).filter(([, v]) => v)).toString();
  const load = useCallback(() => api<Submission[]>(`submissions${query ? `?${query}` : ""}`).then(setItems).catch((e) => toast("error", e.message)), [query, toast]);
  useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
  }, [load]);

  async function setItemStatus(s: Submission, next: Submission["status"]) {
    try {
      await api(`submissions/${s.id}`, { method: "PATCH", json: { status: next } });
      setItems((l) => l?.map((x) => (x.id === s.id ? { ...x, status: next } : x)) ?? null);
    } catch (e) {
      toast("error", (e as Error).message);
    }
  }

  function toggle(s: Submission) {
    setOpen(open === s.id ? null : s.id);
    if (s.status === "new") setItemStatus(s, "read");
  }

  const sel = "rounded-xl bg-white px-3 py-2 text-sm ring-1 ring-line focus:outline-none focus:ring-2 focus:ring-brand-violet";

  return (
    <>
      <PageTitle
        title="Leads"
        subtitle="Messages from the contact forms, the Free Trial / Book a demo popup and the partner form."
        actions={<a href={`/api/cms/submissions/export.csv${query ? `?${query}` : ""}`} className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-ink ring-1 ring-line hover:bg-soft">Export CSV</a>}
      />
      <div className="mb-4 flex flex-wrap gap-2">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, email, company…" className={`${sel} w-64`} />
        <select value={status} onChange={(e) => setStatus(e.target.value)} className={sel} aria-label="Status">
          <option value="">All statuses</option>
          <option value="new">New</option>
          <option value="read">Read</option>
          <option value="archived">Archived</option>
        </select>
        <select value={kind} onChange={(e) => setKind(e.target.value)} className={sel} aria-label="Type">
          <option value="">All types</option>
          {Object.entries(kinds).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </div>
      {!items ? (
        <Spinner />
      ) : items.length === 0 ? (
        <Empty title="No leads yet" text="Form submissions from the website will appear here." />
      ) : (
        <ul className="space-y-2">
          {items.map((s) => (
            <li key={s.id} className="rounded-2xl bg-white ring-1 ring-line">
              <button onClick={() => toggle(s)} aria-expanded={open === s.id} className="flex w-full flex-wrap items-center gap-x-4 gap-y-1 px-5 py-4 text-left">
                <span className={`rounded-full px-2.5 py-0.5 text-[12px] font-semibold capitalize ${statusStyle[s.status]}`}>{s.status}</span>
                <span className="rounded-full bg-[#e8ecff] px-2.5 py-0.5 text-[12px] font-semibold text-brand-blue">{kinds[s.kind] ?? s.kind}</span>
                <span className={`flex-1 truncate ${s.status === "new" ? "font-semibold text-ink" : "text-ink"}`}>
                  {s.name} <span className="text-muted">· {s.email}{s.company ? ` · ${s.company}` : ""}</span>
                </span>
                <span className="text-[13px] text-muted">{timeAgo(s.created_at)}</span>
              </button>
              {open === s.id && (
                <div className="border-t border-line px-5 py-4">
                  <p className="whitespace-pre-wrap text-[14px] leading-relaxed text-ink">{s.message}</p>
                  {s.meta && Object.keys(s.meta).length > 0 && (
                    <dl className="mt-3 grid gap-x-6 gap-y-1 text-[13px] sm:grid-cols-2">
                      {Object.entries(s.meta).map(([k, v]) => (
                        <div key={k} className="flex gap-2"><dt className="text-muted">{k}:</dt><dd className="text-ink">{String(v)}</dd></div>
                      ))}
                    </dl>
                  )}
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a href={`mailto:${s.email}`} className="rounded-xl bg-cta-gradient px-4 py-2 text-sm font-semibold text-white">Reply by email</a>
                    {s.status !== "archived" ? <Btn onClick={() => setItemStatus(s, "archived")}>Archive</Btn> : <Btn onClick={() => setItemStatus(s, "read")}>Unarchive</Btn>}
                    {s.status !== "new" && <Btn onClick={() => setItemStatus(s, "new")}>Mark as new</Btn>}
                    {me?.role === "admin" && (
                      <Btn variant="danger" onClick={() => confirm("Delete this lead permanently?") && api(`submissions/${s.id}`, { method: "DELETE" }).then(load).catch((e) => toast("error", e.message))}>Delete</Btn>
                    )}
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
