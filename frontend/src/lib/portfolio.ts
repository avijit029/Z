/**
 * Portfolio page content.
 * PLACEHOLDER — every project below is illustrative. Replace with real, client-approved case studies.
 */

export type Platform = "iOS" | "Android" | "Web";

export type Project = {
  name: string;
  tagline: string;
  summary: string;
  industry: string;
  tech: string[];
  platforms: Platform[];
  kind: "phone" | "browser";
  accent: string;
  accent2: string;
};

export const portfolioHero = {
  eyebrow: "Portfolio",
  title: "We build what others imagine.",
  highlight: "Proof lives in every pixel.",
  subtitle: "Apps, platforms and AI products we've designed, engineered and shipped — filter by technology or industry to find work like yours.",
  primary: { label: "Connect with us", href: "#contact" },
  secondary: { label: "Explore projects", href: "#projects" },
};

export const aiBanner = {
  eyebrow: "Artificial Intelligence",
  title: "The Digital Transformation",
  text: "Agents, copilots and RAG systems that turn your data into decisions.",
  primary: { label: "White Papers", href: "#" },
  secondary: { label: "Case Studies", href: "/#showcase" },
};

export const showcaseIntro = {
  title: "A Showcase of",
  highlight: "What We Do Best",
  text: "From web platforms to mobile apps and AI products, we help businesses reach their digital goals. Browse our work by technology or industry to see our expertise in action.",
};

export const projects: Project[] = [
  {
    name: "Pulsefit",
    tagline: "Fitness & wellness app",
    summary: "Workout plans, body-scan progress and coach chat in one habit-forming app.",
    industry: "Health & Wellness",
    tech: ["React Native", "Node.js"],
    platforms: ["iOS", "Android"],
    kind: "phone",
    accent: "#ff7a1a",
    accent2: "#ffb366",
  },
  {
    name: "OpsPilot",
    tagline: "Business automation CRM",
    summary: "Leads, tasks, field service and billing run from a single automated workspace.",
    industry: "Business Automation",
    tech: ["React", "Node.js", "AI & Data Science"],
    platforms: ["Web", "iOS", "Android"],
    kind: "browser",
    accent: "#5b1fa8",
    accent2: "#8a2be2",
  },
  {
    name: "LedgerLoop",
    tagline: "Digital wallet & P2P payments",
    summary: "Instant transfers, savings pots and spend insights with bank-grade security.",
    industry: "FinTech",
    tech: ["Flutter", ".NET"],
    platforms: ["iOS", "Android"],
    kind: "phone",
    accent: "#0a4bb5",
    accent2: "#3a7bfd",
  },
  {
    name: "Cargonaut",
    tagline: "Fleet & freight tracking",
    summary: "Live vehicle tracking, ETA prediction and route planning for regional fleets.",
    industry: "Logistics",
    tech: ["React", "Python", "AWS"],
    platforms: ["Web"],
    kind: "browser",
    accent: "#0a7a7a",
    accent2: "#14b8a6",
  },
  {
    name: "Mediqueue",
    tagline: "Telemedicine portal",
    summary: "Video consults, e-prescriptions and patient records for multi-clinic groups.",
    industry: "Healthcare",
    tech: ["Next.js", "Node.js"],
    platforms: ["Web", "iOS"],
    kind: "browser",
    accent: "#0a4bb5",
    accent2: "#14b8a6",
  },
  {
    name: "Threadly",
    tagline: "Fashion e-commerce",
    summary: "A fast storefront with lookbooks, size advice and one-tap checkout.",
    industry: "Retail & Fashion",
    tech: ["Shopify", "React"],
    platforms: ["Web", "iOS"],
    kind: "phone",
    accent: "#c2378f",
    accent2: "#ff7a1a",
  },
  {
    name: "StayNest",
    tagline: "Travel booking app",
    summary: "Hotel and homestay booking with maps, itineraries and local guides.",
    industry: "Travel & Tourism",
    tech: ["React Native", "Laravel"],
    platforms: ["iOS", "Android"],
    kind: "phone",
    accent: "#3a6be0",
    accent2: "#8a2be2",
  },
  {
    name: "Classly",
    tagline: "Learning management system",
    summary: "Live classes, assignments and progress analytics for schools and academies.",
    industry: "Education",
    tech: ["Next.js", "Python"],
    platforms: ["Web"],
    kind: "browser",
    accent: "#0a7a4b",
    accent2: "#22c55e",
  },
  {
    name: "InsureIQ",
    tagline: "AI claims processing",
    summary: "Document AI reads claims, flags fraud risk and routes approvals automatically.",
    industry: "InsurTech",
    tech: ["Python", "AI & Data Science"],
    platforms: ["Web"],
    kind: "browser",
    accent: "#6d0f87",
    accent2: "#c2378f",
  },
  {
    name: "Beatbox",
    tagline: "Music streaming app",
    summary: "Playlists, offline listening and artist live sessions for indie labels.",
    industry: "Music & Entertainment",
    tech: ["Flutter", "AWS"],
    platforms: ["iOS", "Android"],
    kind: "phone",
    accent: "#1d1530",
    accent2: "#8a2be2",
  },
  {
    name: "AgroSense",
    tagline: "Agricultural CRM & IoT",
    summary: "Soil sensors, crop plans and buyer management for farmer co-operatives.",
    industry: "Agriculture",
    tech: ["Vue.js", "Python"],
    platforms: ["Web", "Android"],
    kind: "browser",
    accent: "#0a7a4b",
    accent2: "#a3a60a",
  },
  {
    name: "DocuMind",
    tagline: "Enterprise knowledge assistant",
    summary: "A RAG copilot that answers staff questions from policies, wikis and tickets.",
    industry: "Enterprise AI",
    tech: ["AI & Data Science", "Python", "Next.js"],
    platforms: ["Web"],
    kind: "browser",
    accent: "#0a4bb5",
    accent2: "#6d0f87",
  },
];

// filter options are derived from the projects, so they never drift out of sync
export const techFilters = Array.from(new Set(projects.flatMap((p) => p.tech))).sort();
export const industryFilters = Array.from(new Set(projects.map((p) => p.industry))).sort();
export const platformFilters: Platform[] = ["Web", "iOS", "Android"];
