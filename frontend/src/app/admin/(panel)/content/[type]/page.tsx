"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { blank } from "@/components/admin/FieldEditor";
import { Btn, Empty, PageTitle, Spinner, StatusBadge, timeAgo, useToast } from "@/components/admin/ui";
import { api, type Doc, type DocSummary } from "@/lib/cms/client";
import { publicPath, typeInfo } from "@/lib/cms/registry";

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function CollectionList() {
  const { type } = useParams<{ type: string }>();
  const info = typeInfo(type);
  const router = useRouter();
  const toast = useToast();
  const [items, setItems] = useState<DocSummary[] | null>(null);
  const [q, setQ] = useState("");
  const [creating, setCreating] = useState(false);
  const [reordering, setReordering] = useState(false);

  const load = useCallback(() => api<DocSummary[]>(`documents?type=${encodeURIComponent(type)}`).then(setItems).catch((e) => toast("error", e.message)), [type, toast]);
  useEffect(() => {
    load();
  }, [load]);

  const shown = useMemo(() => (items ?? []).filter((i) => !q || `${i.title} ${i.slug}`.toLowerCase().includes(q.toLowerCase())), [items, q]);

  async function create() {
    const title = prompt(`Name of the new ${info?.singular ?? "item"}:`);
    if (!title) return;
    setCreating(true);
    try {
      // use an existing item as the template so the new one has the same fields
      let data: Record<string, unknown> = {};
      if (items?.length) {
        const first = await api<Doc>(`documents/${items[0].id}`);
        data = blank(first.data as never) as Record<string, unknown>;
      }
      const slug = slugify(title);
      for (const k of ["title", "label", "name"]) if (k in data) data[k] = title;
      if ("slug" in data) data.slug = slug;
      if ("id" in data && typeof data.id === "string") data.id = slug;
      const doc = await api<Doc>("documents", { method: "POST", json: { type, slug, title, data } });
      router.push(`/admin/content/${type}/${doc.id}`);
    } catch (e) {
      toast("error", (e as Error).message);
      setCreating(false);
    }
  }

  async function move(i: number, d: number) {
    if (!items) return;
    const next = [...items];
    [next[i], next[i + d]] = [next[i + d], next[i]];
    setItems(next);
    setReordering(true);
    try {
      await api("documents/reorder", { method: "PUT", json: { type, ids: next.map((x) => x.id) } });
      toast("ok", "Order saved and published");
    } catch (e) {
      toast("error", (e as Error).message);
      load();
    } finally {
      setReordering(false);
    }
  }

  return (
    <>
      <PageTitle
        title={info?.label ?? type}
        subtitle={items ? `${items.length} ${items.length === 1 ? "item" : "items"} · order here is the order on the website` : undefined}
        actions={<Btn variant="primary" onClick={create} loading={creating}>+ New {info?.singular ?? "item"}</Btn>}
      />
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…" className="mb-4 w-full max-w-sm rounded-xl bg-white px-4 py-2.5 text-sm outline-none ring-1 ring-line focus:ring-2 focus:ring-brand-violet" />
      {!items ? (
        <Spinner />
      ) : shown.length === 0 ? (
        <Empty title={q ? "Nothing matches your search" : "Nothing here yet"} text={q ? undefined : "Create the first item with the button above."} />
      ) : (
        <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-line">
          <table className="w-full text-left text-sm">
            <thead className="bg-soft text-[12px] uppercase tracking-[0.06em] text-muted">
              <tr>
                <th className="px-4 py-3 font-semibold">Title</th>
                <th className="hidden px-4 py-3 font-semibold md:table-cell">Status</th>
                <th className="hidden px-4 py-3 font-semibold lg:table-cell">Updated</th>
                <th className="px-4 py-3 text-right font-semibold">Order</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((d) => {
                const i = items.indexOf(d);
                const href = publicPath(type, d.slug, null);
                return (
                  <tr key={d.id} className="border-t border-line hover:bg-soft/50">
                    <td className="px-4 py-3">
                      <Link href={`/admin/content/${type}/${d.id}`} className="font-semibold text-ink hover:text-brand-violet">{d.title}</Link>
                      <p className="text-[12px] text-muted">
                        /{d.slug}
                        {href && d.status === "published" && (
                          <a href={href} target="_blank" rel="noopener noreferrer" className="ml-2 text-brand-violet hover:underline">view ↗</a>
                        )}
                      </p>
                    </td>
                    <td className="hidden px-4 py-3 md:table-cell"><StatusBadge status={d.status} changes={d.has_changes} /></td>
                    <td className="hidden px-4 py-3 text-muted lg:table-cell">{timeAgo(d.updated_at)}</td>
                    <td className="px-4 py-3 text-right">
                      <span className="inline-flex gap-1">
                        <Btn size="sm" variant="ghost" aria-label="Move up" disabled={!!q || i === 0 || reordering} onClick={() => move(i, -1)}>↑</Btn>
                        <Btn size="sm" variant="ghost" aria-label="Move down" disabled={!!q || i === items.length - 1 || reordering} onClick={() => move(i, 1)}>↓</Btn>
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
