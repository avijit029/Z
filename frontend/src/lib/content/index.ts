/**
 * Server-side content loader. Fetches every published document from the CMS API in one call
 * (cached and tagged "cms" so publishing in the admin refreshes the site), and falls back to the
 * built-in defaults for anything the CMS doesn't have — so the site never breaks if the API is down.
 */
import { cache } from "react";
import { collectionTypes, defaults, singletonSlugs, type Content } from "./defaults";

export type { Content } from "./defaults";

type Payload = {
  singletons: Record<string, unknown>;
  collections: Record<string, { slug: string; title: string; sort_order: number; data: unknown }[]>;
};

const API = process.env.CMS_API_URL ?? process.env.NEXT_PUBLIC_API_URL;

async function fetchPayload(): Promise<Payload | null> {
  if (!API) return null;
  try {
    const res = await fetch(`${API}/api/content`, { next: { revalidate: 300, tags: ["cms"] }, signal: AbortSignal.timeout(5000) });
    if (!res.ok) throw new Error(`CMS responded ${res.status}`);
    return (await res.json()) as Payload;
  } catch (err) {
    console.warn(`[cms] using built-in content — ${(err as Error).message}`);
    return null;
  }
}

export const getContent = cache(async (): Promise<Content> => {
  const payload = await fetchPayload();
  if (!payload) return defaults;

  const out: Record<string, unknown> = { ...defaults };
  for (const [key, slug] of Object.entries(singletonSlugs)) {
    if (payload.singletons?.[slug] !== undefined) out[key] = payload.singletons[slug];
  }
  for (const [key, def] of Object.entries(collectionTypes)) {
    const items = payload.collections?.[def.type];
    if (items) out[key] = items.map((i) => i.data);
  }
  const content = out as Content;
  // the public URL always comes from the deployment environment
  if (process.env.NEXT_PUBLIC_SITE_URL) content.site = { ...content.site, url: process.env.NEXT_PUBLIC_SITE_URL };
  return content;
});
