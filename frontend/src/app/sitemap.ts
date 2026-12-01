import type { MetadataRoute } from "next";
import { aiPages } from "@/lib/ai-pages";
import { articles, blogCategories } from "@/lib/blog";
import { pressReleases } from "@/lib/company";
import { expertise, expertiseCollection } from "@/lib/expertise";
import { industries, industryCollection } from "@/lib/industries";
import { servicePath, services } from "@/lib/services";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${siteConfig.url}/portfolio`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteConfig.url}/services`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    ...services.map((s) => ({
      url: `${siteConfig.url}${servicePath(s)}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${siteConfig.url}${industryCollection.base}`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    ...industries.map((s) => ({
      url: `${siteConfig.url}${industryCollection.base}/${s.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${siteConfig.url}${expertiseCollection.base}`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    ...expertise.map((s) => ({
      url: `${siteConfig.url}${expertiseCollection.base}/${s.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...["/about", "/customer-stories", "/faq", "/press", "/partners", "/careers"].map((path) => ({
      url: `${siteConfig.url}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...pressReleases.map((p) => ({ url: `${siteConfig.url}/press/${p.slug}`, lastModified: new Date(p.date), changeFrequency: "yearly" as const, priority: 0.5 })),
    { url: `${siteConfig.url}/blog`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    ...blogCategories.map((c) => ({ url: `${siteConfig.url}/blog/category/${c.slug}`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.6 })),
    ...articles.map((a) => ({ url: `${siteConfig.url}/blog/${a.slug}`, lastModified: new Date(a.date), changeFrequency: "monthly" as const, priority: 0.6 })),
    ...aiPages.map((p) => ({
      url: `${siteConfig.url}${p.content.path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
