import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { CMS_API, SESSION_COOKIE } from "@/lib/cms/session";

/**
 * Same-origin proxy from the admin UI to the CMS admin API.
 * Adds the session token from the httpOnly cookie, so it is never exposed to browser JavaScript.
 *   /api/cms/documents?type=services  →  {CMS_API}/api/admin/documents?type=services
 */
async function proxy(req: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return NextResponse.json({ detail: "Not signed in" }, { status: 401 });

  const url = new URL(req.url);
  const target = `${CMS_API}/api/admin/${path.map(encodeURIComponent).join("/")}${url.search}`;
  const headers: Record<string, string> = { authorization: `Bearer ${token}` };
  const type = req.headers.get("content-type");
  if (type) headers["content-type"] = type;

  let res: Response;
  try {
    res = await fetch(target, {
      method: req.method,
      headers,
      body: ["GET", "HEAD"].includes(req.method) ? undefined : await req.arrayBuffer(),
      cache: "no-store",
    });
  } catch {
    return NextResponse.json({ detail: "The CMS server is not reachable. Is the backend running?" }, { status: 502 });
  }

  const out = new NextResponse(res.body, { status: res.status });
  for (const h of ["content-type", "content-disposition"]) {
    const v = res.headers.get(h);
    if (v) out.headers.set(h, v);
  }
  if (res.status === 401) out.cookies.delete(SESSION_COOKIE);
  return out;
}

export { proxy as GET, proxy as POST, proxy as PUT, proxy as PATCH, proxy as DELETE };
