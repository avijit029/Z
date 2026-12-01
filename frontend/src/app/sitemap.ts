import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";

type Entry = MetadataRoute.Sitemap[number];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const c = await getContent();
  const base = c.site.url;
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: Entry["changeFrequency"] = "monthly", lastModified: Date = now): Entry => ({
    url: `${base}${path}`,
    lastModified,
    changeFrequency,
    priority,
  });

  return [
    page("", 1, "weekly"),
    page("/portfolio", 0.8),
    ...["/services", "/industries", "/expertise"].map((p) => page(p, 0.9)),
    ...c.services.map((s) => page(`/services/${s.slug}`, 0.8)),
    ...c.industries.map((s) => page(`/industries/${s.slug}`, 0.8)),
    ...c.expertise.map((s) => page(`/expertise/${s.slug}`, 0.8)),
    ...["/about", "/customer-stories", "/faq", "/press", "/partners", "/careers"].map((p) => page(p, 0.7)),
    ...c.pressReleases.map((p) => page(`/press/${p.slug}`, 0.5, "yearly", new Date(p.date))),
    page("/blog", 0.8, "weekly"),
    ...c.blogCategories.map((b) => page(`/blog/category/${b.slug}`, 0.6, "weekly")),
    ...c.articles.map((a) => page(`/blog/${a.slug}`, 0.6, "monthly", new Date(a.date))),
    ...c.aiPages.map((p) => page(p.content.path, 0.8)),
  ];
}
