/**
 * Content for /ai/ai-solution-design-workshop.
 * Items marked PLACEHOLDER must be replaced with real Zinopha content before launch.
 */
import type { WorkshopContent } from "./workshop";
import { workshopPath as executivePath } from "./workshop";

export const solutionDesignPath = "/ai/ai-solution-design-workshop";

export const solutionDesignWorkshop: WorkshopContent = {
  path: solutionDesignPath,
  seo: {
    title: "AI Solution Design Workshop",
    description:
      "Turn your AI vision into a concrete execution plan. Our AI Solution Design Workshop aligns business goals with technical feasibility and delivers a clear roadmap for scalable implementation.",
  },

  hero: {
    breadcrumb: [
      { label: "Zinopha", href: "/" },
      { label: "AI Consulting", href: "/#contact" },
      { label: "AI Solution Design Workshop" },
    ],
    title: "AI Solution Design Workshop",
    subtitle:
      "Turn your AI vision into a concrete execution plan with a structured workshop that aligns business objectives with technical feasibility and delivers a clear roadmap for scalable implementation.",
    primary: { label: "Book a consultation", href: "#workshop-contact" },
    secondary: { label: "Get a tailored AI solution", href: "#workshop-contact" },
  },

  partnersLabel: "Trusted by",

  why: {
    title: "Why Choose an AI Solution Design Workshop",
    subtitle: "Turn your AI ideas into a validated implementation roadmap that keeps risk to a minimum.",
    points: [
      {
        title: "Strategic clarity",
        text: "Cut through scattered AI ideas with a guided, structured process that pinpoints where AI will make the biggest difference in your organisation.",
      },
      {
        title: "Value-focused mapping",
        text: "Find the highest-ROI opportunities for AI that match your resources and goals, so effort isn't wasted on low-value initiatives.",
      },
      {
        title: "Feasibility validation",
        text: "Check feasibility early, review data readiness in detail, and avoid costly rework before you move into build and deployment.",
      },
      {
        title: "Actionable roadmap",
        text: "Go from discovery to deployment faster with a tailored strategy, architecture and implementation path designed by the Zinopha team.",
      },
    ],
    // describe the offering itself — PLACEHOLDER, adjust to your real format
    stats: [
      { value: "2 days", title: "Hands-on design sessions", text: "Two focused working days with your business and technical stakeholders." },
      { value: "6", title: "Core deliverables", text: "From a ranked use-case portfolio to an executive summary — everything you need to move forward." },
      { value: "1", title: "Ready-to-build blueprint", text: "A high-level architecture and phased plan your team or ours can start building from straight away." },
    ],
  },

  approach: {
    title: "AI Solution Design Workshop Agenda",
    subtitle: "The workshop follows a clear structure that connects AI strategy with architecture design, validation and actionable next steps.",
    steps: [
      {
        title: "Review current workflows",
        text: "We start by analysing your existing processes, tools and data to find automation gaps and check whether your data can support AI. You'll see what needs to improve before design begins, and get clarity on what's feasible, scalable and worth the investment.",
      },
      {
        title: "Define success metrics",
        text: "Together we agree on the business outcomes that matter — time saved, cost reduced, revenue gained or risk lowered — and turn them into measurable KPIs so every AI initiative has a clear definition of success.",
      },
      {
        title: "Prioritise use cases by impact",
        text: "We score each AI opportunity on value, effort, data readiness and risk, then shortlist the use cases that deliver the strongest return for the least complexity.",
      },
      {
        title: "Draft the AI roadmap",
        text: "Finally, we shape the shortlisted use cases into a high-level architecture and a phased roadmap with timelines, owners and indicative budgets — ready to take into a proof of concept.",
      },
    ],
    cta: { label: "Book a workshop", href: "#workshop-contact" },
  },

  deliverables: {
    title: "Core AI Solution Design Workshop Deliverables",
    subtitle: "Get a clear, actionable set of deliverables that guides your move from AI opportunities to a working business solution.",
    variant: "cards",
    items: [
      { icon: "folder", title: "Use-case portfolio", text: "A focused list of AI opportunities ranked by business value to guide investment decisions." },
      { icon: "database", title: "Feasibility snapshot", text: "An overview of your data quality and team readiness that highlights strengths and immediate next steps." },
      { icon: "chart", title: "ROI forecast", text: "A practical projection of expected benefits and efficiency gains to help you plan your AI initiatives." },
      { icon: "globe", title: "High-level architecture", text: "A visual concept of the proposed AI ecosystem, outlining data flows and scalable technology options." },
      { icon: "calendar", title: "AI implementation plan", text: "A step-by-step roadmap with timelines and indicative budget ranges for each project phase." },
      { icon: "doc", title: "Executive summary", text: "A concise wrap-up of key decisions and recommendations so you can move forward with confidence." },
    ],
  },

  cta: {
    text: "Choose our AI Solution Design Workshop and get a clear roadmap, technical strategy and next steps for building your AI solution.",
    title: "Need help defining your AI project strategy?",
    button: { label: "Start now", href: "#workshop-contact" },
  },

  explore: {
    title: "Explore our AI services",
    text: "See how our AI consulting and development services help you build and scale intelligent solutions.",
    items: [
      { tag: "Services", title: "AI Consulting Services", href: "/#contact" },
      { tag: "Services", title: "Custom AI Development Services", href: "/#contact" },
      { tag: "Services", title: "Generative AI Development Services", href: "/#contact" },
      { tag: "Workshop", title: "Executive AI Workshop for Business Leaders", href: executivePath },
    ],
  },

  faq: {
    title: "Questions You May Have",
    subtitle: "Answers to common questions about AI solution design workshops and the value they bring to your business.",
    items: [
      {
        q: "Who should attend the workshop?",
        a: "Ideally a mix of business and technical stakeholders: a decision-maker who owns the budget, the leads of the teams affected, and someone who knows your systems and data. A group of four to eight people works best.",
      },
      {
        q: "How long does the workshop take?",
        a: "Most workshops run over two working days, on-site or remote. We follow up with the written deliverables shortly afterwards. The format can be adjusted to fit your team's schedule.",
      },
      {
        q: "Do we need to have our data ready beforehand?",
        a: "No. Part of the workshop is assessing your data readiness. It helps if you can share an overview of your main systems and the data they hold, but we'll guide you through what's needed.",
      },
      {
        q: "What happens after the workshop?",
        a: "You keep all the deliverables and can build the solution with your own team, with us, or with another partner. Many clients move straight into a proof of concept for the top-priority use case.",
      },
      {
        q: "How is this different from the Executive AI Workshop?",
        a: "The Executive AI Workshop helps leadership decide where AI fits in the business. The AI Solution Design Workshop goes a step further, turning chosen use cases into an architecture and implementation plan.",
      },
      {
        q: "Can the workshop be tailored to our industry?",
        a: "Yes. We prepare examples, use cases and benchmarks that are relevant to your industry and business model before the sessions begin.",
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
