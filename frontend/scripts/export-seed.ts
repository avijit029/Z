/**
 * Export the built-in content as a CMS seed file.
 *   npx tsx scripts/export-seed.ts ../backend/seed/content.json
 * Then load it:  python -m app.cli seed seed/content.json [--only-missing]
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { collectionTypes, defaults, singletonSlugs } from "../src/lib/content/defaults";

const out = process.argv[2] ?? "../backend/seed/content.json";
const documents: { type: string; slug: string; title: string; sort_order: number; data: unknown }[] = [];
const titles: Record<string, string> = {
  site: "Site settings",
  navigation: "Navigation & menus",
  home: "Homepage",
  footer: "Footer",
  portfolio: "Portfolio page",
  about: "About page",
  "press-kit": "Press kit",
  partners: "Partners page",
  careers: "Careers page",
};

Object.entries(singletonSlugs).forEach(([key, slug], i) => {
  documents.push({ type: "singleton", slug, title: titles[slug] ?? slug, sort_order: i, data: defaults[key as keyof typeof defaults] });
});

for (const [key, def] of Object.entries(collectionTypes)) {
  const items = defaults[key as keyof typeof defaults] as unknown[];
  const seen = new Set<string>();
  items.forEach((item, i) => {
    let slug = def.slug(item as never);
    while (seen.has(slug)) slug += "-2";
    seen.add(slug);
    documents.push({ type: def.type, slug, title: def.title(item as never), sort_order: i, data: item });
  });
}

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify({ documents }, null, 2));
const counts = documents.reduce<Record<string, number>>((m, d) => ((m[d.type] = (m[d.type] ?? 0) + 1), m), {});
console.log(`Wrote ${documents.length} documents to ${out}`, counts);
