"use client";

import { useState } from "react";
import { icons } from "../icons";
import MediaPicker from "./MediaPicker";
import { Glyph } from "./ui";

/* A schema-less form editor: renders any JSON value as a form, inferring the right input from its shape. */

type Json = string | number | boolean | null | Json[] | { [k: string]: Json };
type Path = (string | number)[];

const LONG_KEYS = /^(text|subtitle|description|lead|intro|excerpt|summary|quote|a|boilerplate|message|paragraphs|body|answer|tagline)$/i;
const MEDIA_KEYS = /(image|img|src|logo|photo|cover|avatar|thumbnail|banner|file)$/i;
const MEDIA_VALUE = /\.(png|jpe?g|webp|gif|svg|pdf)(\?.*)?$/i;
const iconNames = Object.keys(icons).sort();

export const humanize = (k: string) =>
  k
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .replace(/^\w/, (c) => c.toUpperCase());

/** an empty value with the same shape */
export function blank(v: Json): Json {
  if (typeof v === "string") return "";
  if (typeof v === "number") return 0;
  if (typeof v === "boolean") return false;
  if (v === null) return null;
  if (Array.isArray(v)) return v.length && Array.isArray(v[0]) ? [] : [];
  return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, blank(x)]));
}

/** a short label for a list item card */
function summarize(v: Json, i: number): string {
  if (v && typeof v === "object" && !Array.isArray(v)) {
    for (const k of ["title", "label", "name", "heading", "q", "question", "client", "value", "text", "slug", "id"]) {
      const x = (v as Record<string, Json>)[k];
      if (typeof x === "string" && x.trim()) return x.length > 70 ? `${x.slice(0, 70)}…` : x;
    }
  }
  if (Array.isArray(v)) return v.filter((x) => typeof x === "string").join(" · ").slice(0, 70) || `Item ${i + 1}`;
  if (typeof v === "string") return v.slice(0, 70);
  return `Item ${i + 1}`;
}

/** find an example item for an array at `path` in the original data, to use as a template for new items */
function exampleAt(root: Json, path: Path): Json | undefined {
  let nodes: Json[] = [root];
  for (const seg of path) {
    const next: Json[] = [];
    for (const n of nodes) {
      if (typeof seg === "number" && Array.isArray(n)) next.push(...n);
      else if (n && typeof n === "object" && !Array.isArray(n) && seg in n) next.push((n as Record<string, Json>)[seg as string]);
    }
    nodes = next;
  }
  for (const arr of nodes) if (Array.isArray(arr) && arr.length) return arr[0];
  return undefined;
}

const input =
  "w-full rounded-lg bg-white px-3 py-2 text-[14px] text-ink outline-none ring-1 ring-line transition placeholder:text-muted/70 focus:ring-2 focus:ring-brand-violet";

function Label({ text, hint }: { text: string; hint?: string }) {
  return (
    <span className="mb-1 flex items-baseline justify-between gap-2">
      <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-ink/70">{text}</span>
      {hint && <span className="text-[11px] text-muted">{hint}</span>}
    </span>
  );
}

function StringField({ k, value, onChange }: { k: string; value: string; onChange: (v: string) => void }) {
  const [picking, setPicking] = useState(false);
  if (k === "icon")
    return (
      <span className="flex items-center gap-2">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-soft text-brand-violet ring-1 ring-line">
          <Glyph name={value} />
        </span>
        <select value={value} onChange={(e) => onChange(e.target.value)} className={input}>
          {!iconNames.includes(value) && <option value={value}>{value || "(none)"}</option>}
          {iconNames.map((n) => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
      </span>
    );
  if (/^#[0-9a-f]{3,8}$/i.test(value))
    return (
      <span className="flex items-center gap-2">
        <input type="color" value={value.length === 4 || value.length === 7 ? value : value.slice(0, 7)} onChange={(e) => onChange(e.target.value)} className="h-9 w-12 cursor-pointer rounded-lg ring-1 ring-line" aria-label="Pick colour" />
        <input value={value} onChange={(e) => onChange(e.target.value)} className={`${input} font-mono`} />
      </span>
    );
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return <input type="date" value={value} onChange={(e) => onChange(e.target.value)} className={input} />;
  if (MEDIA_KEYS.test(k) || MEDIA_VALUE.test(value))
    return (
      <span className="flex items-center gap-2">
        {MEDIA_VALUE.test(value) && !value.endsWith(".pdf") && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="h-9 w-9 shrink-0 rounded-lg bg-soft object-contain ring-1 ring-line" />
        )}
        <input value={value} onChange={(e) => onChange(e.target.value)} className={input} placeholder="/path/to/image.png or media URL" />
        <button type="button" onClick={() => setPicking(true)} className="shrink-0 rounded-lg bg-soft px-3 py-2 text-[13px] font-semibold text-brand-violet ring-1 ring-line hover:bg-white">
          Choose
        </button>
        {picking && <MediaPicker onClose={() => setPicking(false)} onSelect={(url) => (onChange(url), setPicking(false))} />}
      </span>
    );
  const long = LONG_KEYS.test(k) || value.length > 70 || value.includes("\n");
  return long ? (
    <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={Math.min(8, Math.max(2, Math.ceil(value.length / 90)))} className={`${input} resize-y leading-relaxed`} />
  ) : (
    <input value={value} onChange={(e) => onChange(e.target.value)} className={input} />
  );
}

function Primitive({ k, value, onChange }: { k: string; value: Json; onChange: (v: Json) => void }) {
  if (typeof value === "string") return <StringField k={k} value={value} onChange={onChange} />;
  if (typeof value === "number") return <input type="number" value={Number.isFinite(value) ? value : 0} onChange={(e) => onChange(e.target.value === "" ? 0 : Number(e.target.value))} className={input} />;
  if (typeof value === "boolean")
    return (
      <button type="button" role="switch" aria-checked={value} onClick={() => onChange(!value)} className={`relative h-6 w-11 rounded-full transition ${value ? "bg-brand-violet" : "bg-line"}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${value ? "left-[22px]" : "left-0.5"}`} />
      </button>
    );
  return <input value="" placeholder="(empty)" onChange={(e) => onChange(e.target.value)} className={input} />;
}

function IconBtn({ label, icon, onClick, disabled, danger }: { label: string; icon: React.ReactNode; onClick: () => void; disabled?: boolean; danger?: boolean }) {
  return (
    <button type="button" aria-label={label} title={label} onClick={onClick} disabled={disabled} className={`grid h-7 w-7 place-items-center rounded-md transition disabled:opacity-30 ${danger ? "text-[#b42318] hover:bg-[#fdecea]" : "text-muted hover:bg-soft hover:text-ink"}`}>
      {icon}
    </button>
  );
}

const Up = <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12l5-5 5 5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const Down = <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 8l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const Copy = <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="7" y="7" width="10" height="10" rx="2" /><path d="M4 13V5a1 1 0 011-1h8" /></svg>;
const Trash = <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 6h12M8 6V4h4v2M6 6l1 10h6l1-10" strokeLinecap="round" strokeLinejoin="round" /></svg>;

function ArrayField({ k, value, path, root, onChange }: { k: string; value: Json[]; path: Path; root: Json; onChange: (v: Json[]) => void }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const example = value[0] ?? exampleAt(root, path);
  const simple = example === undefined || typeof example !== "object" || example === null || (Array.isArray(example) && example.every((x) => typeof x !== "object"));

  const move = (i: number, d: number) => {
    const next = [...value];
    [next[i], next[i + d]] = [next[i + d], next[i]];
    onChange(next);
    if (openIdx === i) setOpenIdx(i + d);
  };
  const add = () => {
    const item: Json = example === undefined ? "" : blank(example as Json);
    onChange([...value, item]);
    setOpenIdx(value.length);
  };

  if (simple && !(Array.isArray(example) && example.length)) {
    // list of strings / numbers
    return (
      <div className="space-y-1.5">
        {value.map((v, i) => (
          <div key={i} className="flex items-start gap-1">
            <div className="min-w-0 flex-1">
              <Primitive k={k} value={v} onChange={(nv) => onChange(value.map((x, j) => (j === i ? nv : x)))} />
            </div>
            <IconBtn label="Move up" icon={Up} onClick={() => move(i, -1)} disabled={i === 0} />
            <IconBtn label="Move down" icon={Down} onClick={() => move(i, 1)} disabled={i === value.length - 1} />
            <IconBtn label="Remove" icon={Trash} danger onClick={() => onChange(value.filter((_, j) => j !== i))} />
          </div>
        ))}
        <button type="button" onClick={add} className="rounded-lg px-2.5 py-1.5 text-[13px] font-semibold text-brand-violet hover:bg-soft">+ Add</button>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {value.map((v, i) => {
        const on = openIdx === i;
        return (
          <div key={i} className={`rounded-xl bg-white ring-1 transition ${on ? "ring-brand-violet/40 shadow-[0_10px_30px_-20px_rgba(91,31,168,0.6)]" : "ring-line"}`}>
            <div className="flex items-center gap-1 px-2 py-1.5">
              <button type="button" onClick={() => setOpenIdx(on ? null : i)} aria-expanded={on} className="flex min-w-0 flex-1 items-center gap-2 rounded-md px-2 py-1 text-left hover:bg-soft">
                <svg viewBox="0 0 20 20" className={`h-3.5 w-3.5 shrink-0 text-muted transition ${on ? "rotate-90" : ""}`} fill="currentColor" aria-hidden="true"><path d="M7 5l6 5-6 5z" /></svg>
                <span className="w-5 shrink-0 text-[12px] font-semibold text-muted">{i + 1}</span>
                <span className="truncate text-[14px] font-medium text-ink">{summarize(v, i)}</span>
              </button>
              <IconBtn label="Move up" icon={Up} onClick={() => move(i, -1)} disabled={i === 0} />
              <IconBtn label="Move down" icon={Down} onClick={() => move(i, 1)} disabled={i === value.length - 1} />
              <IconBtn label="Duplicate" icon={Copy} onClick={() => onChange([...value.slice(0, i + 1), structuredClone(v), ...value.slice(i + 1)])} />
              <IconBtn label="Remove" icon={Trash} danger onClick={() => confirm("Remove this item?") && onChange(value.filter((_, j) => j !== i))} />
            </div>
            {on && (
              <div className="border-t border-line p-4">
                <Field k={k} value={v} path={[...path, i]} root={root} onChange={(nv) => onChange(value.map((x, j) => (j === i ? nv : x)))} nested />
              </div>
            )}
          </div>
        );
      })}
      <button type="button" onClick={add} className="w-full rounded-xl border border-dashed border-brand-violet/40 py-2 text-[13px] font-semibold text-brand-violet transition hover:bg-white">
        + Add {humanize(k).replace(/s$/, "").toLowerCase() || "item"}
      </button>
    </div>
  );
}

function ObjectField({ value, path, root, onChange }: { value: Record<string, Json>; path: Path; root: Json; onChange: (v: Record<string, Json>) => void }) {
  const entries = Object.entries(value);
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {entries.map(([key, v]) => {
        const wide = (v !== null && typeof v === "object") || (typeof v === "string" && (LONG_KEYS.test(key) || v.length > 70));
        return (
          <div key={key} className={wide ? "md:col-span-2" : ""}>
            <Field k={key} value={v} path={[...path, key]} root={root} onChange={(nv) => onChange({ ...value, [key]: nv })} />
          </div>
        );
      })}
    </div>
  );
}

export function Field({ k, value, path, root, onChange, nested }: { k: string; value: Json; path: Path; root: Json; onChange: (v: Json) => void; nested?: boolean }) {
  if (Array.isArray(value))
    return (
      <div>
        {!nested && <Label text={humanize(k)} hint={`${value.length} ${value.length === 1 ? "item" : "items"}`} />}
        <ArrayField k={k} value={value} path={path} root={root} onChange={onChange} />
      </div>
    );
  if (value && typeof value === "object") {
    if (nested) return <ObjectField value={value} path={path} root={root} onChange={onChange} />;
    return (
      <fieldset className="rounded-xl bg-soft/60 p-4 ring-1 ring-line">
        <legend className="px-1 text-[12px] font-semibold uppercase tracking-[0.06em] text-brand-violet">{humanize(k)}</legend>
        <ObjectField value={value} path={path} root={root} onChange={onChange} />
      </fieldset>
    );
  }
  return (
    <label className="block">
      {!nested && <Label text={humanize(k)} />}
      <Primitive k={k} value={value} onChange={onChange} />
    </label>
  );
}

/** Top-level editor: each top-level key becomes a collapsible section. */
export default function FieldEditor({ value, original, onChange }: { value: Json; original: Json; onChange: (v: Json) => void }) {
  const [closed, setClosed] = useState<Record<string, boolean>>({});
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return <Field k="content" value={value} path={[]} root={original} onChange={onChange} />;
  }
  const obj = value as Record<string, Json>;
  const simple = Object.entries(obj).filter(([, v]) => v === null || typeof v !== "object");
  const complex = Object.entries(obj).filter(([, v]) => v !== null && typeof v === "object");

  return (
    <div className="space-y-4">
      {simple.length > 0 && (
        <section className="rounded-2xl bg-white p-5 ring-1 ring-line">
          <ObjectField value={Object.fromEntries(simple)} path={[]} root={original} onChange={(nv) => onChange({ ...obj, ...nv })} />
        </section>
      )}
      {complex.map(([key, v]) => {
        const isClosed = closed[key] ?? complex.length > 3;
        return (
          <section key={key} className="rounded-2xl bg-white ring-1 ring-line">
            <button type="button" onClick={() => setClosed((c) => ({ ...c, [key]: !isClosed }))} aria-expanded={!isClosed} className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left">
              <span className="text-[15px] font-semibold text-ink">{humanize(key)}</span>
              <span className="flex items-center gap-2 text-[12px] text-muted">
                {Array.isArray(v) ? `${v.length} ${v.length === 1 ? "item" : "items"}` : `${Object.keys(v as object).length} fields`}
                <svg viewBox="0 0 20 20" className={`h-4 w-4 transition ${isClosed ? "" : "rotate-180"}`} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 8l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
            </button>
            {!isClosed && (
              <div className="border-t border-line p-5">
                <Field k={key} value={v} path={[key]} root={original} onChange={(nv) => onChange({ ...obj, [key]: nv })} nested />
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
