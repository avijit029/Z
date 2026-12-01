/**
 * Registry of every page under /ai/<slug>.
 * The route, the sitemap, the AI mega menu and the footer all read from here,
 * so adding a page is a single entry.
 */
import { aiAssistedDevWorkshop } from "./ai-assisted-development-workshop";
import { serviceDefs, type AiGroup, type ServiceDef } from "./ai-services";
import { solutionDesignWorkshop } from "./solution-design-workshop";
import { workshop as executiveWorkshop, type WorkshopContent } from "./workshop";

export type AiPage = { label: string; group: AiGroup; slug: string; content: WorkshopContent };

const contactDefaults: WorkshopContent["contact"] = {
  title: "Start growing your business with us",
  privacy: "By sending this form I confirm that I have read and accept the",
  privacyLink: { label: "Privacy Policy", href: "#" },
  nda: "Send me an NDA",
  button: "Send message",
};

function buildPage(d: ServiceDef): WorkshopContent {
  return {
    path: `/ai/${d.slug}`,
    seo: { title: d.title, description: d.description },
    hero: {
      breadcrumb: [{ label: "Zinopha", href: "/" }, { label: d.group, href: "/#contact" }, { label: d.title }],
      title: d.title,
      subtitle: d.subtitle,
      primary: { label: d.primaryLabel ?? "Book a consultation", href: "#workshop-contact" },
      secondary: { label: "Get a tailored AI solution", href: "#workshop-contact" },
    },
    partnersLabel: "Trusted by",
    why: d.why,
    approach: { ...d.approach, cta: { label: "Talk to an expert", href: "#workshop-contact" } },
    deliverables: d.deliverables,
    cta: { text: d.cta.text, title: d.cta.title, button: { label: d.cta.button ?? "Book a call", href: "#workshop-contact" } },
    faq: { title: "Questions You May Have", ...d.faq },
    contact: contactDefaults,
  };
}

const base: AiPage[] = [
  { label: "Executive AI Workshop", group: "AI Consulting", slug: "executive-ai-workshop", content: executiveWorkshop },
  { label: "AI Solution Design Workshop", group: "AI Consulting", slug: "ai-solution-design-workshop", content: solutionDesignWorkshop },
  { label: "AI-Powered Engineering Workshop", group: "AI Consulting", slug: "ai-assisted-development-workshop", content: aiAssistedDevWorkshop },
  ...serviceDefs.map((d) => ({ label: d.label, group: d.group, slug: d.slug, content: buildPage(d) })),
];

/** "Explore our AI services" — siblings from the same group first, then others. */
function exploreFor(page: AiPage): WorkshopContent["explore"] {
  const others = base.filter((p) => p.slug !== page.slug);
  const picks = [...others.filter((p) => p.group === page.group), ...others.filter((p) => p.group !== page.group)].slice(0, 4);
  return {
    title: "Explore our AI services",
    text: "See how our AI consulting and development services help you build and scale intelligent solutions.",
    items: picks.map((p) => ({ tag: p.group, title: p.content.seo.title, href: p.content.path })),
  };
}

export const aiPages: AiPage[] = base.map((p) => ({
  ...p,
  // keep hand-written explore sections; generate the rest
  content: p.content.explore ? p.content : { ...p.content, explore: exploreFor(p) },
}));

export const aiPageBySlug = (slug: string) => aiPages.find((p) => p.slug === slug);

/** other names the same page appears under (e.g. in the footer service catalogue) */
const aliases: Record<string, string[]> = {
  "genai-development": ["Generative AI Development Services"],
  "data-science": ["Data Science Services"],
  "ai-chatbots-assistants": ["AI Chatbot Development"],
  "chatgpt-integration": ["ChatGPT Integration Services"],
  "knowledge-base-rag": ["RAG Development Services"],
  "media-generation": ["Generative AI for Media"],
  "custom-ai-agent": ["Agentic AI Development Services"],
};

/** label → URL, used by the AI mega menu and the footer */
export const aiPageHrefs: Record<string, string> = Object.fromEntries(
  aiPages.flatMap((p) => [p.label, ...(aliases[p.slug] ?? [])].map((label) => [label, p.content.path])),
);
