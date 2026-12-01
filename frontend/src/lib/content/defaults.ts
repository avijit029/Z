/**
 * The built-in content — what the site shows when the CMS is unreachable,
 * and the source used to seed the CMS database the first time.
 * After seeding, edit content in the CMS admin (/admin), not here.
 */
import { aiPages } from "../ai-pages";
import { articles, blogCategories, insightHrefs } from "../blog";
import { about, careers, careersEmail, faqCategories, partners, pressKit, pressReleases } from "../company";
import { expertise } from "../expertise";
import { industries } from "../industries";
import { aiBanner, portfolioHero, projects, showcaseIntro } from "../portfolio";
import { services } from "../services";
import * as site from "../site";

const { roles: jobs, ...careersPage } = careers;

const footerIndustryHref: Record<string, string> = {
  Healthcare: "/industries/ehr-emr-patient-portals",
  Logistics: "/industries/warehouse-management",
  FinTech: "/industries/fintech",
  Marketplace: "/industries/marketplaces",
  Retail: "/industries/retail",
  Travel: "/industries/travel",
  Education: "/industries/education",
};

export const defaults = {
  /* ---- singletons ---- */
  site: site.siteConfig,
  navigation: {
    nav: site.nav,
    serviceGroups: site.serviceGroups,
    productsMenu: site.productsMenu,
    aiMenu: site.aiMenu,
    servicesMenu: site.servicesMenu,
    industriesMenu: site.industriesMenu,
    expertiseMenu: site.expertiseMenu,
    companyMenu: site.companyMenu,
    blogMenu: site.blogMenu,
  },
  home: {
    announcement: site.announcement,
    hero: site.hero,
    clientLogos: site.clientLogos,
    challenge: site.challenge,
    liveFeed: site.liveFeed,
    community: site.community,
    stats: site.stats,
    roles: site.roles,
    showcase: site.showcase,
    testimonials: site.testimonials,
    why: site.why,
    resources: site.resources,
  },
  footer: {
    ...site.footer,
    insights: site.footer.insights.map((label) => ({ label, href: insightHrefs[label] ?? "/blog" })),
    industries: site.footer.industries.map((label) => ({ label, href: footerIndustryHref[label] ?? "/industries" })),
  },
  portfolio: { portfolioHero, aiBanner, showcaseIntro },
  about,
  pressKit,
  partners,
  careers: { ...careersPage, email: careersEmail },

  /* ---- collections ---- */
  projects,
  aiPages,
  services,
  industries,
  expertise,
  faqCategories,
  pressReleases,
  jobs,
  blogCategories,
  articles,
};

export type Content = typeof defaults;

type Singleton = Exclude<keyof Content, CollectionKey>;
type CollectionKey = "projects" | "aiPages" | "services" | "industries" | "expertise" | "faqCategories" | "pressReleases" | "jobs" | "blogCategories" | "articles";

/** CMS singleton slug ↔ content key */
export const singletonSlugs: Record<Singleton, string> = {
  site: "site",
  navigation: "navigation",
  home: "home",
  footer: "footer",
  portfolio: "portfolio",
  about: "about",
  pressKit: "press-kit",
  partners: "partners",
  careers: "careers",
};

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** CMS collection type ↔ content key, with how to derive each item's slug and title */
export const collectionTypes: Record<CollectionKey, { type: string; label: string; slug: (item: never) => string; title: (item: never) => string }> = {
  projects: { type: "projects", label: "Portfolio projects", slug: (p: { name: string }) => slugify(p.name), title: (p: { name: string }) => p.name },
  aiPages: { type: "ai-pages", label: "AI pages", slug: (p: { slug: string }) => p.slug, title: (p: { label: string }) => p.label },
  services: { type: "services", label: "Services", slug: (p: { slug: string }) => p.slug, title: (p: { label: string }) => p.label },
  industries: { type: "industries", label: "Industries", slug: (p: { slug: string }) => p.slug, title: (p: { label: string }) => p.label },
  expertise: { type: "expertise", label: "Expertise", slug: (p: { slug: string }) => p.slug, title: (p: { label: string }) => p.label },
  faqCategories: { type: "faq-categories", label: "FAQ categories", slug: (p: { id: string }) => p.id, title: (p: { title: string }) => p.title },
  pressReleases: { type: "press-releases", label: "Press releases", slug: (p: { slug: string }) => p.slug, title: (p: { title: string }) => p.title },
  jobs: { type: "jobs", label: "Job openings", slug: (p: { title: string }) => slugify(p.title), title: (p: { title: string }) => p.title },
  blogCategories: { type: "blog-categories", label: "Blog categories", slug: (p: { slug: string }) => p.slug, title: (p: { title: string }) => p.title },
  articles: { type: "articles", label: "Blog articles", slug: (p: { slug: string }) => p.slug, title: (p: { title: string }) => p.title },
};
