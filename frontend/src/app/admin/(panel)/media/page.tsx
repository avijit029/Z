"use client";

import { useCallback, useEffect, useState } from "react";
import { uploadFile } from "@/components/admin/MediaPicker";
import { Btn, Empty, PageTitle, Spinner, timeAgo, useToast } from "@/components/admin/ui";
import { api, type Media } from "@/lib/cms/client";

const size = (n: number) => (n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.ceil(n / 1024)} KB`);

export default function MediaLibrary() {
  const toast = useToast();
  const [items, setItems] = useState<Media[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [drag, setDrag] = useState(false);

  const load = useCallback(() => api<Media[]>("media").then(setItems).catch((e) => toast("error", e.message)), [toast]);
  useEffect(() => {
    load();
  }, [load]);

  async function upload(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    for (const f of Array.from(files)) {
      try {
        await uploadFile(f);
        toast("ok", `Uploaded ${f.name}`);
      } catch (e) {
        toast("error", `${f.name}: ${(e as Error).message}`);
      }
    }
    setBusy(false);
    load();
  }

  return (
    <>
      <PageTitle
        title="Media library"
        subtitle="Images and PDFs you can use anywhere on the site. Max 10 MB per file."
        actions={
          <label className="cursor-pointer rounded-xl bg-cta-gradient px-4 py-2 text-sm font-semibold text-white">
            {busy ? "Uploading…" : "Upload files"}
            <input type="file" multiple accept="image/*,application/pdf" className="sr-only" onChange={(e) => upload(e.target.files)} />
          </label>
        }
      />
      <div
        onDragOver={(e) => (e.preventDefault(), setDrag(true))}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => (e.preventDefault(), setDrag(false), upload(e.dataTransfer.files))}
        className={`mb-6 rounded-2xl border-2 border-dashed p-6 text-center text-sm transition ${drag ? "border-brand-violet bg-white text-brand-violet" : "border-line text-muted"}`}
      >
        Drag & drop files here to upload
      </div>
      {!items ? (
        <Spinner />
      ) : items.length === 0 ? (
        <Empty title="No media yet" text="Upload images to use them in your pages." />
      ) : (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((m) => (
            <li key={m.id} className="overflow-hidden rounded-2xl bg-white ring-1 ring-line">
              {m.mime.startsWith("image/") ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={m.url} alt={m.alt} className="aspect-[4/3] w-full bg-soft object-contain p-3" />
              ) : (
                <span className="grid aspect-[4/3] place-items-center bg-soft text-sm font-semibold text-muted">PDF</span>
              )}
              <div className="space-y-2 p-3">
                <p className="truncate text-[13px] font-semibold text-ink" title={m.original_name}>{m.original_name}</p>
                <p className="text-[12px] text-muted">{size(m.size)} · {timeAgo(m.created_at)}</p>
                <input
                  defaultValue={m.alt}
                  placeholder="Alt text (describe the image)"
                  onBlur={(e) => e.target.value !== m.alt && api(`media/${m.id}`, { method: "PATCH", json: { alt: e.target.value } }).then(() => toast("ok", "Alt text saved")).catch((err) => toast("error", err.message))}
                  className="w-full rounded-lg px-2.5 py-1.5 text-[12px] ring-1 ring-line focus:outline-none focus:ring-2 focus:ring-brand-violet"
                />
                <div className="flex gap-2">
                  <Btn size="sm" className="flex-1" onClick={() => navigator.clipboard.writeText(m.url).then(() => toast("ok", "URL copied"))}>Copy URL</Btn>
                  <Btn size="sm" variant="danger" onClick={() => confirm("Delete this file? Pages using it will show a broken image.") && api(`media/${m.id}`, { method: "DELETE" }).then(load).catch((e) => toast("error", e.message))}>Delete</Btn>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
