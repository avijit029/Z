"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { api, type Media } from "@/lib/cms/client";

/** Upload helper shared by the picker and the media library page. */
export async function uploadFile(file: File, alt = ""): Promise<Media> {
  const fd = new FormData();
  fd.append("file", file);
  if (alt) fd.append("alt", alt);
  return api<Media>("media", { method: "POST", body: fd });
}

export default function MediaPicker({ onSelect, onClose }: { onSelect: (url: string) => void; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [items, setItems] = useState<Media[] | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => api<Media[]>("media").then(setItems).catch((e) => setError(e.message)), []);
  useEffect(() => {
    ref.current?.showModal();
    load();
  }, [load]);

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const m = await uploadFile(file);
      onSelect(m.url);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} className="m-auto w-[min(860px,calc(100vw-24px))] rounded-2xl bg-white p-0 backdrop:bg-black/40">
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <h2 className="text-lg font-semibold text-ink">Choose media</h2>
        <div className="flex items-center gap-2">
          <label className="cursor-pointer rounded-xl bg-cta-gradient px-4 py-2 text-sm font-semibold text-white">
            {busy ? "Uploading…" : "Upload new"}
            <input type="file" accept="image/*,application/pdf" className="sr-only" onChange={onFile} disabled={busy} />
          </label>
          <button type="button" onClick={onClose} className="rounded-xl px-3 py-2 text-sm font-medium text-muted hover:bg-soft">Close</button>
        </div>
      </div>
      <div className="max-h-[60vh] overflow-y-auto p-5">
        {error && <p className="mb-3 rounded-lg bg-[#fdecea] px-3 py-2 text-sm text-[#b42318]">{error}</p>}
        {!items ? (
          <p className="text-sm text-muted">Loading…</p>
        ) : items.length === 0 ? (
          <p className="text-sm text-muted">No media yet — upload your first file.</p>
        ) : (
          <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5">
            {items.map((m) => (
              <li key={m.id}>
                <button type="button" onClick={() => onSelect(m.url)} className="group block w-full overflow-hidden rounded-xl bg-soft ring-1 ring-line transition hover:ring-2 hover:ring-brand-violet">
                  {m.mime.startsWith("image/") ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={m.url} alt={m.alt} className="aspect-square w-full object-contain p-2" />
                  ) : (
                    <span className="grid aspect-square place-items-center text-sm font-semibold text-muted">PDF</span>
                  )}
                  <span className="block truncate px-2 pb-2 text-left text-[11px] text-muted">{m.original_name}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </dialog>
  );
}
