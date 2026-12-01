import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

/**
 * Called by the CMS backend after publish/unpublish/delete so the site shows changes immediately.
 * Protected by a shared secret (REVALIDATE_SECRET must match on both sides).
 */
export async function POST(req: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || req.headers.get("x-revalidate-secret") !== secret) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  const body = (await req.json().catch(() => ({}))) as { tags?: string[] };
  const tags = Array.isArray(body.tags) && body.tags.length ? body.tags : ["cms"];
  for (const t of tags) revalidateTag(t);
  return NextResponse.json({ ok: true, revalidated: tags });
}
