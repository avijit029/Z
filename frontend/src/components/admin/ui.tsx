"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { icons } from "../icons";

export function Glyph({ name, className = "h-4 w-4" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {icons[name] ?? icons.doc}
    </svg>
  );
}

type BtnProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" | "danger"; size?: "sm" | "md"; loading?: boolean };

export function Btn({ variant = "secondary", size = "md", loading, className = "", children, disabled, ...rest }: BtnProps) {
  const v = {
    primary: "bg-cta-gradient text-white shadow-[0_8px_20px_-10px_rgba(74,35,176,0.8)] hover:brightness-110",
    secondary: "bg-white text-ink ring-1 ring-line hover:bg-soft",
    ghost: "text-ink hover:bg-soft",
    danger: "bg-white text-[#b42318] ring-1 ring-[#f3c7c3] hover:bg-[#fdecea]",
  }[variant];
  const s = size === "sm" ? "px-3 py-1.5 text-[13px]" : "px-4 py-2 text-sm";
  return (
    <button {...rest} disabled={disabled || loading} className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${v} ${s} ${className}`}>
      {loading && <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden="true" />}
      {children}
    </button>
  );
}

export function StatusBadge({ status, changes }: { status: "draft" | "published"; changes?: boolean }) {
  if (status === "published" && changes) return <span className="rounded-full bg-[#fff4e5] px-2.5 py-0.5 text-[12px] font-semibold text-[#b54708]">Unpublished changes</span>;
  if (status === "published") return <span className="rounded-full bg-[#e8f7ee] px-2.5 py-0.5 text-[12px] font-semibold text-[#0a7a4b]">Published</span>;
  return <span className="rounded-full bg-soft px-2.5 py-0.5 text-[12px] font-semibold text-muted ring-1 ring-line">Draft</span>;
}

export function PageTitle({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold text-ink">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function Empty({ title, text }: { title: string; text?: string }) {
  return (
    <div className="rounded-2xl bg-white p-10 text-center ring-1 ring-line">
      <p className="font-semibold text-ink">{title}</p>
      {text && <p className="mt-1 text-sm text-muted">{text}</p>}
    </div>
  );
}

export function Spinner({ label = "Loading…" }: { label?: string }) {
  return (
    <p className="flex items-center gap-2 p-6 text-sm text-muted" role="status">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-brand-violet border-t-transparent" aria-hidden="true" />
      {label}
    </p>
  );
}

export const timeAgo = (iso: string | null) => {
  if (!iso) return "—";
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  if (s < 86400 * 7) return `${Math.floor(s / 86400)} d ago`;
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
};

/* ---- toasts ---- */
type Toast = { id: number; kind: "ok" | "error"; text: string };
const ToastCtx = createContext<(kind: Toast["kind"], text: string) => void>(() => {});
export const useToast = () => useContext(ToastCtx);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Toast[]>([]);
  const push = useCallback((kind: Toast["kind"], text: string) => {
    const id = Date.now() + Math.random();
    setItems((l) => [...l, { id, kind, text }]);
    setTimeout(() => setItems((l) => l.filter((t) => t.id !== id)), kind === "error" ? 6000 : 3000);
  }, []);
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="pointer-events-none fixed bottom-5 right-5 z-[60] flex flex-col gap-2" aria-live="polite">
        {items.map((t) => (
          <div key={t.id} className={`cc-card-in pointer-events-auto max-w-sm rounded-xl px-4 py-3 text-sm font-medium shadow-[0_16px_40px_-16px_rgba(29,21,48,0.6)] ${t.kind === "ok" ? "bg-[#120b22] text-white" : "bg-[#b42318] text-white"}`}>
            {t.text}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}
