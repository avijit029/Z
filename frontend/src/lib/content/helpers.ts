/** Values derived from content (lookups, collections, post lists). */
import type { BlogCategory, PostCard } from "../blog";
import { expertiseCollection } from "../expertise";
import { industryCollection } from "../industries";
import { serviceCollection, type Collection } from "../services";
import type { Content } from "./defaults";

export const withPages = (base: Collection, pages: Collection["pages"]): Collection => ({ ...base, pages });

export const collectionsOf = (c: Content) => ({
  services: withPages(serviceCollection, c.services),
  industries: withPages(industryCollection, c.industries),
  expertise: withPages(expertiseCollection, c.expertise),
});

export const categoryOf = (c: Content, slug: string): BlogCategory =>
  c.blogCategories.find((x) => x.slug === slug) ?? { slug, title: slug, text: "", icon: "news", color: "#5b1fa8", intro: "" };

export function allPostsOf(c: Content): PostCard[] {
  return [
    ...c.articles.map((a) => ({ href: `/blog/${a.slug}`, category: a.category, title: a.title, excerpt: a.excerpt, date: a.date, minutes: a.minutes })),
    ...c.pressReleases.map((p) => ({ href: `/press/${p.slug}`, category: "zinopha-news", title: p.title, excerpt: p.lead, date: p.date, minutes: 3 })),
  ].sort((a, b) => b.date.localeCompare(a.date));
}

export const postsInOf = (c: Content, category: string) => allPostsOf(c).filter((p) => p.category === category);
