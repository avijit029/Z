/**
 * Content for /ai/executive-ai-workshop.
 * Items marked PLACEHOLDER must be replaced with real Zinopha content before launch.
 */
import type { Project } from "./portfolio";

/* ------------------------------------------------------------------ */
/* Shared shape for every AI workshop page                             */
/* ------------------------------------------------------------------ */

type Crumb = { label: string; href?: string };
type Cta = { label: string; href: string };

export type WorkshopContent = {
  path: string;
  seo: { title: string; description: string };
  hero: {
    breadcrumb: Crumb[];
    title: string;
    subtitle: string;
    primary: Cta;
    secondary: Cta;
    tiles?: { icon: string; label: string }[];
  };
  partnersLabel: string;
  intro?: { text: string; checks: string[] };
  why: {
    title: string;
    subtitle: string;
    /** "carousel" = bullet points + rotating stat card (default); "cards" = 2×2 icon cards */
    variant?: "carousel" | "cards";
    points: { title: string; text: string; icon?: string }[];
    stats?: { value: string; title: string; text: string }[];
  };
  approach: {
    title: string;
    subtitle: string;
    /** separate paragraphs in `text` with a blank line */
    steps: { title: string; text: string }[];
    cta?: Cta;
  };
  deliverables: {
    title: string;
    subtitle: string;
    variant: "rows" | "cards" | "checks";
    items: { title: string; text?: string; points?: string[]; icon?: string }[];
  };
  cta: { text: string; title: string; button: Cta };
  cases?: {
    title: string;
    subtitle: string;
    items: {
      label: string;
      country: string;
      flag: string;
      industry: string;
      title: string;
      challengesTitle: string;
      points: string[];
      tint: string;
      mockup: Project;
    }[];
  };
  explore?: {
    title: string;
    text: string;
    items: { tag: string; title: string; href: string }[];
  };
  faq?: {
    title: string;
    subtitle: string;
    items: { q: string; a: string }[];
  };
  contact: {
    title: string;
    privacy: string;
    privacyLink: Cta;
    nda: string;
    button: string;
  };
};

export const workshopPath = "/ai/executive-ai-workshop";

export const workshop: WorkshopContent = {
  path: workshopPath,
  seo: {
    title: "Executive AI Workshop",
    description:
      "A hands-on AI workshop for leadership teams: assess AI opportunities, prioritise high-impact use cases and leave with a clear, ROI-driven adoption roadmap.",
  },

  hero: {
    breadcrumb: [
      { label: "Zinopha", href: "/" },
      { label: "AI Consulting", href: "/#contact" },
      { label: "Executive AI Workshop" },
    ],
    title: "Executive AI Workshop",
    subtitle:
      "Help your leadership team assess AI opportunities with confidence, cut through the hype, and build a high-impact adoption strategy tailored to your business goals.",
    primary: { label: "Book a consultation", href: "#workshop-contact" },
    secondary: { label: "Get a tailored AI solution", href: "#workshop-contact" },
    // capability tiles (no third-party logos)
    tiles: [
      { icon: "cloud", label: "Cloud AI\nPlatforms" },
      { icon: "sparkle", label: "Generative\nAI & LLMs" },
      { icon: "database", label: "Data &\nAnalytics" },
    ],
  },

  partnersLabel: "Trusted by",

  intro: {
    text:
      "Choose our executive AI workshop to align your leaders on AI initiatives. We explain the essentials, assess your goals, uncover where AI can bring real value, and map a clear course to an AI solution with a measurable business impact.",
    checks: ["Align on a custom AI strategy", "Prioritise high-impact use cases", "Accelerate company-wide AI readiness"],
  },

  why: {
    title: "Why Your Leadership Team Needs an AI Workshop",
    subtitle: "A guided workshop is the fastest way to move from AI curiosity to an implementation plan your whole team believes in.",
    points: [
      {
        title: "Domain-focused insights",
        text: "See how AI is changing your industry through practical, real-world use cases reviewed by experienced domain experts.",
      },
      {
        title: "ROI-driven AI decisions",
        text: "Use a clear ROI framework to prioritise the AI initiatives that drive measurable outcomes and support your growth goals.",
      },
      {
        title: "Actionable AI roadmap",
        text: "Leave with a step-by-step plan for your next AI moves — from proof of concept to full rollout — with roles, timelines and deliverables.",
      },
      {
        title: "Low-risk AI adoption",
        text: "Invest with confidence in opportunities that fit your current systems and data, reducing time-to-value and costly rework.",
      },
    ],
    // describe the offering itself — PLACEHOLDER, adjust to your real format
    stats: [
      { value: "1 day", title: "Focused executive session", text: "A single, structured working day with your leadership team — on-site or remote." },
      { value: "3–5", title: "Prioritised use cases", text: "You leave with a short list of high-impact AI opportunities ranked by value and effort." },
      { value: "2 weeks", title: "From workshop to roadmap", text: "Your written roadmap, ROI estimates and next steps are delivered within two weeks." },
    ],
  },

  approach: {
    title: "Our Step-by-Step Approach to AI Workshops",
    subtitle: "Every workshop follows a structured agenda that covers all the essentials, so you can choose the right AI and automation strategy.",
    steps: [
      {
        title: "Strategic AI awareness",
        text: "We start by aligning your leadership team on AI fundamentals — what the technology can and can't do today, and why it matters for your business. This gives everyone a shared baseline to judge AI opportunities realistically.",
      },
      {
        title: "Opportunity discovery",
        text: "Together we map your key processes, pain points and goals to find where AI can save time, cut costs or open new revenue. Every idea is captured, grouped and linked to a business outcome.",
      },
      {
        title: "Feasibility and value mapping",
        text: "We score each opportunity on impact, effort, data readiness and risk, so the team can see at a glance which ideas are worth pursuing first and which need more groundwork.",
      },
      {
        title: "Roadmap planning",
        text: "Finally, we turn the top use cases into a phased roadmap with milestones, owners, budget ranges and success metrics — ready to take straight into a proof of concept.",
      },
    ],
  },

  deliverables: {
    title: "Executive AI Workshop Deliverables",
    subtitle: "The workshop ends with practical deliverables tailored to your goals, so every step toward AI adoption is clear, focused and ROI-driven.",
    variant: "rows",
    items: [
      {
        title: "Prioritised high-impact AI use case portfolio",
        points: [
          "A list of high-impact use cases with the strongest business value",
          "A prioritisation matrix ranked by impact, feasibility and effort",
          "An operational-fit check mapping each use case to your current workflows",
        ],
      },
      {
        title: "AI ROI and feasibility analysis",
        points: [
          "A feasibility snapshot covering your data, systems and team readiness",
          "An ROI forecast estimating returns from the selected AI initiatives",
          "A complexity scorecard rating how hard each idea is to implement",
        ],
      },
      {
        title: "Step-by-step AI implementation roadmap",
        points: [
          "A strategic roadmap with phased AI implementation steps",
          "An execution plan covering technology, timeline, roles and budget",
          "A framework for success KPIs and risk mitigation",
        ],
      },
    ],
  },

  cta: {
    text: "Book an AI workshop with our expert team to identify the most valuable use cases for your business and get a clear implementation roadmap with actionable recommendations.",
    title: "Need help mapping your AI strategy?",
    button: { label: "Book a call", href: "#workshop-contact" },
  },

  cases: {
    title: "AI Solutions We've Delivered",
    subtitle: "See how custom AI solutions took shape for our clients after an executive AI workshop.",
    // PLACEHOLDER case studies — replace with real, approved client work
    items: [
      {
        label: "Under NDA",
        country: "India",
        flag: "🇮🇳",
        industry: "Healthcare",
        title: "AI Diagnostic Assistant for a Healthcare Provider",
        challengesTitle: "What we solved while building an AI diagnostic assistant:",
        points: [
          "An AI workshop that found bottlenecks in diagnostic workflows and prioritised medical image analysis as a high-impact use case",
          "A proof of concept for automated image annotation, validated with real clinical data",
          "A full-scale AI assistant, integrated into daily workflows, that cut case review time significantly",
        ],
        tint: "#eef3ff",
        mockup: {
          name: "MediScan AI",
          tagline: "Image review",
          summary: "",
          industry: "Healthcare",
          tech: [],
          platforms: [],
          kind: "browser",
          accent: "#0a4bb5",
          accent2: "#8a2be2",
        },
      },
      {
        label: "Under NDA",
        country: "UAE",
        flag: "🇦🇪",
        industry: "Insurance",
        title: "AI-Driven Document Intelligence",
        challengesTitle: "What we solved while automating insurance document workflows:",
        points: [
          "An AI workshop that uncovered slow, manual document handling and highlighted intelligent automation as a top opportunity",
          "A proof of concept for document classification and data extraction tailored to insurance cases",
          "A production document-processing solution that sped up claims operations end to end",
        ],
        tint: "#fff3fb",
        mockup: {
          name: "DocFlow",
          tagline: "Smart claims",
          summary: "",
          industry: "Insurance",
          tech: [],
          platforms: [],
          kind: "browser",
          accent: "#6d0f87",
          accent2: "#ff7a1a",
        },
      },
    ],
  },

  contact: {
    title: "Start growing your business with us",
    privacy: "By sending this form I confirm that I have read and accept the",
    privacyLink: { label: "Privacy Policy", href: "#" },
    nda: "Send me an NDA",
    button: "Send message",
  },
};
