"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { api, type Doc, type Revision } from "@/lib/cms/client";
import { publicPath } from "@/lib/cms/registry";
import FieldEditor from "./FieldEditor";
import { useMe } from "./Shell";
import { Btn, Spinner, StatusBadge, timeAgo, useToast } from "./ui";

type Json = Parameters<typeof FieldEditor>[0]["value"];

export default function DocEditor({ id, backHref, backLabel }: { id: number; backHref: string; backLabel: string }) {
  const router = useRouter();
  const toast = useToast();
  const me = useMe();
  const [doc, setDoc] = useState<Doc | null>(null);
  const [data, setData] = useState<Json>(null);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [mode, setMode] = useState<"form" | "json">("form");
  const [jsonText, setJsonText] = useState("");
  const [jsonError, setJsonError] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [revisions, setRevisions] = useState<Revision[] | null>(null);

  const apply = useCallback((d: Doc) => {
    setDoc(d);
    setData(d.data as Json);
    setTitle(d.title);
    setSlug(d.slug);
    setJsonText(JSON.stringify(d.data, null, 2));
    setJsonError("");
  }, []);

  useEffect(() => {
    api<Doc>(`documents/${id}`).then(apply).catch((e) => toast("error", e.message));
  }, [id, apply, toast]);

  const dirty = useMemo(() => !!doc && (title !== doc.title || slug !== doc.slug || JSON.stringify(data) !== JSON.stringify(doc.data)), [doc, title, slug, data]);

  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (dirty) e.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function currentData(): Json | undefined {
    if (mode !== "json") return data;
    try {
      const parsed = JSON.parse(jsonText);
      setJsonError("");
      return parsed;
    } catch (e) {
      setJsonError((e as Error).message);
      toast("error", "The JSON has a syntax error — fix it before saving.");
      return undefined;
    }
  }

  async function run(label: string, fn: () => Promise<void>) {
    setBusy(label);
    try {
      await fn();
    } catch (e) {
      toast("error", (e as Error).message);
    } finally {
      setBusy(null);
    }
  }

  const save = () =>
    run("save", async () => {
      const d = currentData();
      if (d === undefined) return;
      apply(await api<Doc>(`documents/${id}`, { method: "PUT", json: { title, slug, data: d } }));
      toast("ok", "Draft saved");
    });

  const publish = () =>
    run("publish", async () => {
      const d = currentData();
      if (d === undefined) return;
      if (dirty || mode === "json") await api<Doc>(`documents/${id}`, { method: "PUT", json: { title, slug, data: d } });
      apply(await api<Doc>(`documents/${id}/publish`, { method: "POST" }));
      toast("ok", "Published — the website will update in a few seconds");
    });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "s") {
        e.preventDefault();
        if (!busy) save();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  async function openHistory() {
    setShowHistory(true);
    setRevisions(null);
    api<Revision[]>(`documents/${id}/revisions`).then(setRevisions).catch((e) => toast("error", e.message));
  }

  if (!doc) return <Spinner />;
  const isSingleton = doc.type === "singleton";
  const viewHref = publicPath(doc.type, doc.slug, doc.published_data ?? doc.data);

  return (
    <>
      <div className="mb-4 text-sm">
        <Link href={backHref} className="text-muted hover:text-brand-violet">← {backLabel}</Link>
      </div>

      {/* header */}
      <div className="sticky top-[61px] z-10 -mx-5 mb-6 border-b border-line bg-[#f6f5fa]/90 px-5 py-3 backdrop-blur">
        <div className="flex flex-wrap items-center gap-3">
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-xl font-semibold text-ink">{title || "Untitled"}</h1>
            <p className="mt-0.5 flex flex-wrap items-center gap-2 text-[13px] text-muted">
              <StatusBadge status={doc.status} changes={doc.has_changes} />
              {dirty && <span className="font-semibold text-[#b54708]">● Unsaved edits</span>}
              <span>Saved {timeAgo(doc.updated_at)}</span>
              {doc.published_at && <span>· Published {timeAgo(doc.published_at)}</span>}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {viewHref && doc.status === "published" && (
              <a href={viewHref} target="_blank" rel="noopener noreferrer" className="rounded-xl px-3 py-2 text-sm font-semibold text-brand-violet hover:bg-white">View ↗</a>
            )}
            <Btn onClick={openHistory}>History</Btn>
            <Btn onClick={save} loading={busy === "save"} disabled={!dirty && mode === "form"}>Save draft</Btn>
            <Btn variant="primary" onClick={publish} loading={busy === "publish"} disabled={!dirty && !doc.has_changes && doc.status === "published" && mode === "form"}>
              {doc.status === "published" ? "Save & publish" : "Publish"}
            </Btn>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_280px]">
        <div className="min-w-0 space-y-4">
          {/* title / slug */}
          <section className="grid gap-4 rounded-2xl bg-white p-5 ring-1 ring-line md:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-[12px] font-semibold uppercase tracking-[0.06em] text-ink/70">Title (admin only)</span>
              <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-lg px-3 py-2 text-[14px] ring-1 ring-line focus:outline-none focus:ring-2 focus:ring-brand-violet" />
            </label>
            <label className="block">
              <span className="mb-1 block text-[12px] font-semibold uppercase tracking-[0.06em] text-ink/70">URL slug</span>
              <input
                value={slug}
                onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"))}
                disabled={isSingleton}
                className="w-full rounded-lg px-3 py-2 font-mono text-[14px] ring-1 ring-line focus:outline-none focus:ring-2 focus:ring-brand-violet disabled:bg-soft disabled:text-muted"
              />
            </label>
            {!isSingleton && slug !== doc.slug && (
              <p className="text-[12px] text-[#b54708] md:col-span-2">
                Changing the slug changes the page URL. If the content also contains a slug field, update it to match.
              </p>
            )}
          </section>

          {/* mode switch */}
          <div className="flex items-center justify-between">
            <div className="inline-flex rounded-xl bg-white p-1 ring-1 ring-line" role="tablist">
              {(["form", "json"] as const).map((m) => (
                <button
                  key={m}
                  role="tab"
                  aria-selected={mode === m}
                  onClick={() => {
                    if (m === "json") setJsonText(JSON.stringify(data, null, 2));
                    if (m === "form") {
                      const d = currentData();
                      if (d === undefined) return;
                      setData(d);
                    }
                    setMode(m);
                  }}
                  className={`rounded-lg px-4 py-1.5 text-sm font-semibold transition ${mode === m ? "bg-brand-gradient text-white" : "text-muted hover:text-ink"}`}
                >
                  {m === "form" ? "Form" : "JSON"}
                </button>
              ))}
            </div>
            <p className="text-[12px] text-muted">Tip: ⌘/Ctrl + S saves a draft</p>
          </div>

          {mode === "form" ? (
            <FieldEditor value={data} original={(doc.published_data ?? doc.data) as Json} onChange={setData} />
          ) : (
            <div>
              <textarea
                value={jsonText}
                onChange={(e) => {
                  setJsonText(e.target.value);
                  try {
                    setData(JSON.parse(e.target.value));
                    setJsonError("");
                  } catch (err) {
                    setJsonError((err as Error).message);
                  }
                }}
                spellCheck={false}
                className="h-[65vh] w-full rounded-2xl bg-[#120b22] p-5 font-mono text-[13px] leading-relaxed text-white/90 outline-none ring-2 ring-transparent focus:ring-brand-violet"
              />
              {jsonError && <p className="mt-2 text-sm text-[#b42318]">JSON error: {jsonError}</p>}
            </div>
          )}
        </div>

        {/* side panel */}
        <aside className="space-y-4 xl:sticky xl:top-[140px] xl:self-start">
          <div className="rounded-2xl bg-white p-5 ring-1 ring-line">
            <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-ink/70">Publishing</p>
            <p className="mt-2 text-[13px] leading-relaxed text-muted">
              Drafts are private. Visitors see the last published version until you publish again.
            </p>
            <div className="mt-4 grid gap-2">
              {doc.has_changes && doc.status === "published" && (
                <Btn
                  size="sm"
                  loading={busy === "discard"}
                  onClick={() => confirm("Discard all unpublished changes and go back to the live version?") && run("discard", async () => (apply(await api<Doc>(`documents/${id}/discard`, { method: "POST" })), toast("ok", "Changes discarded")))}
                >
                  Discard unpublished changes
                </Btn>
              )}
              {doc.status === "published" && (
                <Btn
                  size="sm"
                  loading={busy === "unpublish"}
                  onClick={() => confirm("Unpublish? Visitors will see the built-in default content instead (or a 404 for new items).") && run("unpublish", async () => (apply(await api<Doc>(`documents/${id}/unpublish`, { method: "POST" })), toast("ok", "Unpublished")))}
                >
                  Unpublish
                </Btn>
              )}
              {!isSingleton && (
                <Btn
                  size="sm"
                  loading={busy === "duplicate"}
                  onClick={() => run("duplicate", async () => {
                    const copy = await api<Doc>(`documents/${id}/duplicate`, { method: "POST" });
                    toast("ok", "Duplicated as a draft");
                    router.push(`/admin/content/${copy.type}/${copy.id}`);
                  })}
                >
                  Duplicate
                </Btn>
              )}
              {(!isSingleton || me?.role === "admin") && (
                <Btn
                  size="sm"
                  variant="danger"
                  loading={busy === "delete"}
                  onClick={() => confirm(`Delete “${doc.title}” permanently? This cannot be undone.`) && run("delete", async () => {
                    await api(`documents/${id}`, { method: "DELETE" });
                    toast("ok", "Deleted");
                    router.push(backHref);
                  })}
                >
                  Delete
                </Btn>
              )}
            </div>
          </div>
        </aside>
      </div>

      {/* history drawer */}
      {showHistory && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/30" onClick={() => setShowHistory(false)}>
          <div className="h-full w-full max-w-sm overflow-y-auto bg-white p-5 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-ink">Revision history</h2>
              <Btn size="sm" variant="ghost" onClick={() => setShowHistory(false)}>Close</Btn>
            </div>
            <p className="mt-1 text-[13px] text-muted">Restoring loads that version as a draft — publish to make it live.</p>
            {!revisions ? (
              <Spinner />
            ) : (
              <ul className="mt-4 space-y-2">
                {revisions.map((r) => (
                  <li key={r.id} className="flex items-center justify-between gap-3 rounded-xl bg-soft p-3">
                    <span>
                      <span className="block text-[14px] font-semibold capitalize text-ink">{r.action}</span>
                      <span className="block text-[12px] text-muted">{timeAgo(r.created_at)}{r.user_name ? ` · ${r.user_name}` : ""}</span>
                    </span>
                    <Btn
                      size="sm"
                      loading={busy === `restore-${r.id}`}
                      onClick={() => confirm("Load this version as a draft?") && run(`restore-${r.id}`, async () => {
                        apply(await api<Doc>(`documents/${id}/restore/${r.id}`, { method: "POST" }));
                        toast("ok", "Version restored as a draft");
                        setShowHistory(false);
                      })}
                    >
                      Restore
                    </Btn>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </>
  );
}
