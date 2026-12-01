/** What the admin panel knows about each content type: labels, sidebar grouping, and public URLs. */

export type TypeInfo = { type: string; label: string; singular: string; icon: string; path?: (slug: string, data: unknown) => string };

export const pages: { slug: string; label: string; icon: string; path: string }[] = [
  { slug: "home", label: "Homepage", icon: "chart", path: "/" },
  { slug: "about", label: "About page", icon: "globe", path: "/about" },
  { slug: "portfolio", label: "Portfolio page", icon: "folder", path: "/portfolio" },
  { slug: "partners", label: "Partners page", icon: "users", path: "/partners" },
  { slug: "careers", label: "Careers page", icon: "briefcase", path: "/careers" },
  { slug: "press-kit", label: "Press kit", icon: "news", path: "/press" },
];

export const settings: { slug: string; label: string; icon: string; path: string }[] = [
  { slug: "site", label: "Site settings", icon: "pen", path: "/" },
  { slug: "navigation", label: "Navigation & menus", icon: "map", path: "/" },
  { slug: "footer", label: "Footer", icon: "doc", path: "/" },
];

export const collections: { group: string; types: TypeInfo[] }[] = [
  {
    group: "Offerings",
    types: [
      { type: "services", label: "Services", singular: "service", icon: "code", path: (s) => `/services/${s}` },
      { type: "industries", label: "Industries", singular: "industry", icon: "warehouse", path: (s) => `/industries/${s}` },
      { type: "expertise", label: "Expertise", singular: "expertise page", icon: "target", path: (s) => `/expertise/${s}` },
      { type: "ai-pages", label: "AI pages", singular: "AI page", icon: "sparkle", path: (_s, d) => (d as { content?: { path?: string } })?.content?.path ?? "/" },
      { type: "projects", label: "Portfolio projects", singular: "project", icon: "folder", path: () => "/portfolio" },
    ],
  },
  {
    group: "Company",
    types: [
      { type: "press-releases", label: "Press releases", singular: "press release", icon: "news", path: (s) => `/press/${s}` },
      { type: "jobs", label: "Job openings", singular: "job", icon: "briefcase", path: () => "/careers" },
      { type: "faq-categories", label: "FAQ", singular: "FAQ category", icon: "help", path: () => "/faq" },
    ],
  },
  {
    group: "Blog",
    types: [
      { type: "articles", label: "Articles", singular: "article", icon: "book", path: (s) => `/blog/${s}` },
      { type: "blog-categories", label: "Blog categories", singular: "category", icon: "doc", path: (s) => `/blog/category/${s}` },
    ],
  },
];

export const typeInfo = (type: string): TypeInfo | undefined => collections.flatMap((g) => g.types).find((t) => t.type === type);

export const singletonInfo = (slug: string) => [...pages, ...settings].find((p) => p.slug === slug);

export function publicPath(type: string, slug: string, data: unknown): string | null {
  if (type === "singleton") return singletonInfo(slug)?.path ?? null;
  return typeInfo(type)?.path?.(slug, data) ?? null;
}
