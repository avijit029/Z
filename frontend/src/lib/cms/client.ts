"use client";

/** Browser-side client for the admin API (goes through the same-origin /api/cms proxy). */
export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

function detailOf(body: unknown): string {
  const d = (body as { detail?: unknown })?.detail;
  if (typeof d === "string") return d;
  if (Array.isArray(d)) return d.map((x) => (x as { msg?: string }).msg ?? String(x)).join("; ");
  return "Request failed";
}

export async function api<T = unknown>(path: string, init: RequestInit & { json?: unknown } = {}): Promise<T> {
  const { json, ...rest } = init;
  const res = await fetch(`/api/cms/${path}`, {
    ...rest,
    headers: json !== undefined ? { "content-type": "application/json", ...rest.headers } : rest.headers,
    body: json !== undefined ? JSON.stringify(json) : rest.body,
  });
  if (res.status === 401) {
    if (typeof window !== "undefined" && !location.pathname.startsWith("/admin/login")) {
      location.href = `/admin/login?next=${encodeURIComponent(location.pathname)}`;
    }
    throw new ApiError(401, "Your session has expired. Please sign in again.");
  }
  if (res.status === 204) return undefined as T;
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(res.status, detailOf(body));
  return body as T;
}

export type Me = { id: number; email: string; name: string; role: "admin" | "editor" };
export type DocSummary = { id: number; type: string; slug: string; title: string; status: "draft" | "published"; sort_order: number; updated_at: string; published_at: string | null; has_changes: boolean };
export type Doc = DocSummary & { data: unknown; published_data: unknown };
export type Revision = { id: number; action: string; created_at: string; user_name: string | null };
export type Media = { id: number; url: string; filename: string; original_name: string; mime: string; size: number; alt: string; created_at: string };
export type Submission = { id: number; kind: string; name: string; email: string; company: string | null; message: string; meta: Record<string, unknown> | null; status: "new" | "read" | "archived"; created_at: string };
export type User = { id: number; email: string; name: string; role: "admin" | "editor"; is_active: boolean; created_at: string; last_login_at: string | null };
export type Summary = { types: { type: string; count: number; drafts: number }[]; submissions_new: number; media: number; users: number };
