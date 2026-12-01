import { NextResponse } from "next/server";
import { CMS_API, SESSION_COOKIE } from "@/lib/cms/session";

/** Exchange email + password for a backend JWT, stored in an httpOnly cookie. */
export async function POST(req: Request) {
  const body = await req.text();
  let res: Response;
  try {
    res = await fetch(`${CMS_API}/api/admin/login`, { method: "POST", headers: { "content-type": "application/json" }, body, cache: "no-store" });
  } catch {
    return NextResponse.json({ detail: "The CMS server is not reachable. Is the backend running?" }, { status: 502 });
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) return NextResponse.json({ detail: data.detail ?? "Login failed" }, { status: res.status });

  const out = NextResponse.json({ user: data.user });
  out.cookies.set(SESSION_COOKIE, data.token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  return out;
}
