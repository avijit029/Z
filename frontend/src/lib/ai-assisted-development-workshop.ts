/**
 * Content for /ai/ai-assisted-development-workshop.
 * Items marked PLACEHOLDER must be replaced with real Zinopha content before launch.
 */
import { solutionDesignPath } from "./solution-design-workshop";
import type { WorkshopContent } from "./workshop";
import { workshopPath as executivePath } from "./workshop";

export const aiAssistedDevPath = "/ai/ai-assisted-development-workshop";

export const aiAssistedDevWorkshop: WorkshopContent = {
  path: aiAssistedDevPath,
  seo: {
    title: "AI-Assisted Engineering Workshop",
    description:
      "A hands-on AI-assisted development workshop for engineering teams: master LLM prompting, coding copilots and agentic systems, and leave with a clear automation strategy for your software delivery.",
  },

  hero: {
    breadcrumb: [
      { label: "Zinopha", href: "/" },
      { label: "AI Consulting", href: "/#contact" },
      { label: "AI-Assisted Engineering Workshop" },
    ],
    title: "AI-Assisted Engineering Workshop",
    subtitle:
      "Join Zinopha's AI-assisted development workshop and master AI tools for building software — from prompting large language models to using coding copilots and advanced agentic systems. Leave with a clear automation strategy and practical guidance.",
    primary: { label: "Book a workshop", href: "#workshop-contact" },
    secondary: { label: "Get a tailored AI solution", href: "#workshop-contact" },
  },

  partnersLabel: "Trusted by",

  why: {
    title: "Why You Need an AI-Assisted Engineering Workshop",
    subtitle: "Our workshop helps your team move from experimenting with prompts to running complete AI-assisted development workflows.",
    variant: "cards",
    points: [
      {
        icon: "map",
        title: "Get a clear AI development roadmap",
        text: "Leave with a structured plan covering architecture, tools and validation loops that makes AI a practical, everyday part of your development process.",
      },
      {
        icon: "target",
        title: "Use AI where it matters most",
        text: "Your team learns to apply AI to the right tasks — code generation, review, testing and documentation — to get real, measurable impact.",
      },
      {
        icon: "shield",
        title: "Build secure and compliant workflows",
        text: "We help you set guardrails for data, access and cost so AI-assisted processes stay transparent, safe and in line with company standards.",
      },
      {
        icon: "rocket",
        title: "Accelerate adoption and delivery",
        text: "With expert guidance and fast validation, your team puts AI tools and workflows to work within weeks, improving speed, quality and collaboration.",
      },
    ],
  },

  approach: {
    title: "AI-Assisted Development Workshop Agenda",
    subtitle: "We define your engineering improvement goals, map your workflows, and build a roadmap for adopting AI systems across your engineering process.",
    steps: [
      {
        title: "Introduction to AI engineering",
        text: "We begin by exploring how AI-assisted and agentic systems are changing software development. You'll see how large language models, coding copilots and intelligent agents work together to help engineers write, review and test code.\n\nThis session helps your team understand how to shift from purely manual programming to working alongside AI systems that understand the context and intent of a coding task.",
      },
      {
        title: "Workflow discovery",
        text: "We map how your team works today — from planning and coding to review, testing, release and support — and pinpoint the repetitive, slow or error-prone steps where AI can help the most.\n\nYou'll get a clear picture of where AI fits naturally into your existing tools and where processes need to change first.",
      },
      {
        title: "Architecture planning",
        text: "Together we design how AI tools plug into your software delivery lifecycle: IDEs, repositories, CI/CD pipelines, documentation and internal knowledge bases.\n\nWe agree on which models and tools to use, how context is shared with them, and where humans stay in control of decisions.",
      },
      {
        title: "Hands-on coding session",
        text: "Your engineers practise on real tasks from your own backlog using coding copilots and agents — generating code, writing tests, refactoring and reviewing pull requests.\n\nWe share prompting patterns, review habits and shortcuts that turn early experiments into reliable day-to-day practice.",
      },
      {
        title: "Governance and oversight",
        text: "We set out the rules that keep AI-assisted development safe: what data may be shared, who approves AI-generated changes, how usage and cost are monitored, and how to roll back when something goes wrong.\n\nThe result is a lightweight policy your team can follow without slowing down.",
      },
      {
        title: "Action plan and next steps",
        text: "Finally, we turn everything into a phased adoption plan with owners, milestones and success metrics, so the momentum from the workshop carries straight into your next sprints.\n\nIf useful, we also outline a proof of concept to validate the approach on a real project.",
      },
    ],
    cta: { label: "Book a workshop", href: "#workshop-contact" },
  },

  deliverables: {
    title: "AI-Assisted Engineering Workshop Deliverables",
    subtitle: "After the workshop, your team receives a complete toolkit for designing, launching and managing AI-assisted development workflows.",
    variant: "checks",
    items: [
      {
        title: "AI-assisted system architecture blueprint",
        text: "A visual framework showing how AI tools fit into your SDLC, from IDEs and repositories to CI/CD pipelines. It outlines decision flows, review loops and human hand-offs so developers and AI work well together.",
      },
      {
        title: "Implementation roadmap",
        text: "A clear step-by-step plan that takes your team from concept to production. It sets milestones, validation stages and success metrics so AI adoption stays aligned with engineering priorities and delivers measurable value.",
      },
      {
        title: "Governance and validation guide",
        text: "Best practices for keeping AI-assisted development controlled, safe and transparent — including human-in-the-loop review, observability and rollback rules that keep every AI change verifiable and compliant.",
      },
      {
        title: "Proof-of-concept solution (optional)",
        text: "A working prototype or demo, built during the workshop, that shows coding copilots or agents handling real tasks in your workflow — a foundation for scaling AI-assisted development across projects.",
      },
    ],
  },

  cta: {
    text: "Book an AI-assisted engineering workshop and give your developers the skills, tools and guardrails to ship faster with AI — starting with your own codebase.",
    title: "Ready to bring AI into your engineering workflow?",
    button: { label: "Book a workshop", href: "#workshop-contact" },
  },

  explore: {
    title: "Explore our AI services",
    text: "See how our AI consulting and development services help you build and scale intelligent solutions.",
    items: [
      { tag: "Workshop", title: "AI Solution Design Workshop", href: solutionDesignPath },
      { tag: "Workshop", title: "Executive AI Workshop for Business Leaders", href: executivePath },
      { tag: "Services", title: "Custom AI Development Services", href: "/#contact" },
      { tag: "Services", title: "Generative AI Development Services", href: "/#contact" },
    ],
  },

  faq: {
    title: "Questions You May Have",
    subtitle: "Answers to common questions about AI-assisted engineering workshops and what your team gets out of them.",
    items: [
      {
        q: "Who is this workshop for?",
        a: "Software engineers, tech leads and engineering managers. It works for teams just starting with AI coding tools as well as teams that already use them and want a more structured, reliable approach.",
      },
      {
        q: "Which AI tools do you cover?",
        a: "We focus on the tools that fit your stack and policies — typically a mix of coding copilots, chat-based assistants and agentic coding tools — and help you choose between them rather than pushing a single vendor.",
      },
      {
        q: "Do we need to share our source code?",
        a: "No. Hands-on sessions can use sample projects or a sandbox copy of a non-sensitive repository. We'll agree on data and access rules with you before the workshop starts.",
      },
      {
        q: "How long does the workshop take?",
        a: "The usual format is two to three days, combining strategy sessions with hands-on coding. It can run on-site or remotely and be split across shorter sessions to fit your sprint schedule.",
      },
      {
        q: "Will AI replace our developers?",
        a: "No. The goal is to remove repetitive work so engineers can focus on design, problem-solving and quality. We show how to keep humans in charge of every important decision.",
      },
      {
        q: "What happens after the workshop?",
        a: "You keep all deliverables and can roll the plan out with your own team. If you'd like support, we can help run a proof of concept or coach the team through the first few sprints.",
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
