/**
 * Content for the Company pages: About, Customer Stories, FAQ, Media & Press, Partners, Careers.
 * Items marked PLACEHOLDER must be replaced with real Zinopha information before launch.
 */

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const about = {
  title: "We build the software that runs, grows and scales businesses",
  subtitle:
    "Zinopha is a product and engineering company. We make the Zinopha platform for business automation and intelligence — and we design and build custom software for companies around the world.",
  mission: {
    title: "Our mission",
    text: "Give every growing business the technology, data and automation that used to be reserved for the largest enterprises.",
  },
  vision: {
    title: "Our vision",
    text: "A world where teams spend their time on ideas and customers — not on repetitive work, scattered tools and guesswork.",
  },
  // PLACEHOLDER — replace with Zinopha's real milestones
  timeline: [
    { year: "Day one", title: "The idea", text: "Founded in Kolkata to help businesses escape spreadsheet chaos and disconnected tools." },
    { year: "Next", title: "First clients", text: "Our first custom software projects for local businesses — and lessons that shaped how we work." },
    { year: "Growth", title: "Going global", text: "A growing team delivering web, mobile and AI products for clients across industries and continents." },
    { year: "Today", title: "The Zinopha platform", text: "Zinopha Automate, 100+ integrations and the Live Command Center bring everything together in one platform." },
  ],
  values: [
    { icon: "target", title: "Outcomes over output", text: "We measure success by results for our clients, not by hours or lines of code." },
    { icon: "heart", title: "Honest by default", text: "We say what we think — including when a simpler or cheaper option is better for you." },
    { icon: "rocket", title: "Ship, learn, improve", text: "Working software every sprint, real feedback, and constant improvement." },
    { icon: "users", title: "One team", text: "No us-and-them. We work as an extension of our clients' teams." },
    { icon: "shield", title: "Secure by design", text: "Security and privacy are part of every decision, not an afterthought." },
    { icon: "sparkle", title: "Curious always", text: "We keep learning — AI, new platforms, better ways to build." },
  ],
  approach: [
    { title: "Listen first", text: "Every engagement starts with understanding your business, users and constraints." },
    { title: "Small, senior teams", text: "Experienced people who own the outcome, with no layers of hand-offs." },
    { title: "Radical transparency", text: "Shared boards, weekly demos and honest reporting — always." },
  ],
};

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export type FaqCategory = { id: string; title: string; icon: string; items: { q: string; a: string }[] };

export const faqCategories: FaqCategory[] = [
  {
    id: "general",
    title: "General",
    icon: "help",
    items: [
      { q: "What does Zinopha do?", a: "Two things: we build the Zinopha platform for business automation and intelligence, and we design and develop custom software — web, mobile, AI and cloud — for clients." },
      { q: "Where is Zinopha based?", a: "Our headquarters is in Kolkata, India, and we work with clients across time zones worldwide." },
      { q: "What size of companies do you work with?", a: "From early-stage startups building an MVP to established enterprises modernising core systems." },
      { q: "Which industries do you specialise in?", a: "Healthcare, logistics, fintech, retail, travel, media, social and education — and we're happy to learn new domains." },
    ],
  },
  {
    id: "services",
    title: "Services & engagement",
    icon: "briefcase",
    items: [
      { q: "How do we start working together?", a: "Book a free consultation. We'll discuss your goals, then suggest the right first step — often a short discovery phase or a focused pilot." },
      { q: "What engagement models do you offer?", a: "Fixed-price projects, time-and-materials, dedicated teams and staff augmentation. We'll recommend the model that fits your scope and certainty." },
      { q: "Can you work with our in-house team?", a: "Yes. We regularly join existing teams, follow your processes and tools, and share knowledge as we go." },
      { q: "Do you provide support after launch?", a: "Yes — maintenance, monitoring, updates and new features under a flexible support plan." },
    ],
  },
  {
    id: "pricing",
    title: "Pricing & contracts",
    icon: "card",
    items: [
      { q: "How much does a project cost?", a: "It depends on scope, complexity and team size. After a short discovery we give a detailed estimate broken down by feature." },
      { q: "Do you offer fixed-price contracts?", a: "Yes, for well-defined scopes. For evolving products, time-and-materials gives you more flexibility." },
      { q: "How do you invoice?", a: "Usually monthly for ongoing work, or by milestone for fixed-price projects." },
      { q: "Is there a minimum engagement?", a: "No strict minimum. Small pilots and short discovery phases are a great way to start." },
    ],
  },
  {
    id: "security",
    title: "Security & IP",
    icon: "shield",
    items: [
      { q: "Who owns the code and IP?", a: "You do. All source code, designs and documentation created for you belong to you." },
      { q: "Will you sign an NDA?", a: "Of course — tick “Send me an NDA” on any contact form and we'll send one before you share details." },
      { q: "How do you protect our data?", a: "Least-privilege access, encrypted devices and storage, secure development practices and regular security training for our team." },
      { q: "Can you meet compliance requirements like GDPR or HIPAA?", a: "Yes. We build to the standards your industry requires and support you through audits." },
    ],
  },
  {
    id: "platform",
    title: "Zinopha platform",
    icon: "sparkle",
    items: [
      { q: "What is the Zinopha platform?", a: "One command center for your data, workflows and growth — connect your tools, automate repetitive work, secure team access and see your business in real time." },
      { q: "Do I need technical skills to use it?", a: "No. Guided setup and the no-code Zinopha Automate builder let business teams get started without developers." },
      { q: "Which tools does it integrate with?", a: "More than 100 business apps — from CRMs and HR systems to finance tools and identity providers — with more added every month." },
      { q: "Is there a free trial?", a: "Yes — start a free trial or book a demo to see the platform with your own use cases." },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Media & Press                                                       */
/* ------------------------------------------------------------------ */

export type PressRelease = {
  slug: string;
  icon: string;
  color: string;
  title: string;
  text: string;
  /** PLACEHOLDER dates */
  date: string;
  category: string;
  lead: string;
  body: string[];
  highlights: string[];
  quote: { text: string; by: string };
};

// PLACEHOLDER — release details are illustrative; replace with the real announcements and dates
export const pressReleases: PressRelease[] = [
  {
    slug: "zinopha-automate-launched",
    icon: "sparkle",
    color: "#ff7a1a",
    title: "Zinopha Automate Launched",
    text: "No-code workflows in minutes",
    date: "2026-11-18",
    category: "Product launch",
    lead: "Zinopha today launched Zinopha Automate, a no-code workflow builder that lets business teams automate approvals, onboarding and everyday processes in minutes instead of weeks.",
    body: [
      "Growing companies lose hours every week to manual hand-offs: chasing approvals, copying data between tools and setting up accounts for new hires. Zinopha Automate replaces those steps with workflows that anyone can build using a visual editor and ready-made templates.",
      "Workflows can be triggered by events in any connected app, route tasks to the right people, and update every system automatically — with a complete audit trail for compliance teams.",
      "Zinopha Automate is available today to all Zinopha customers, with templates for onboarding, offboarding, purchase approvals, access requests and more.",
    ],
    highlights: ["Visual, no-code workflow builder", "Ready-made templates for common processes", "Triggers and actions across 100+ apps", "Full audit trail for every run"],
    quote: { text: "Teams shouldn't need a developer to remove busywork. With Zinopha Automate, the people who know the process can fix it themselves — in minutes.", by: "Zinopha leadership team" },
  },
  {
    slug: "100-integrations-live",
    icon: "globe",
    color: "#0a4bb5",
    title: "100+ Integrations Live",
    text: "Connect the tools you already use",
    date: "2026-10-07",
    category: "Platform",
    lead: "The Zinopha platform now connects to more than 100 business applications, giving customers a single, live view of their tools, data and teams.",
    body: [
      "From CRMs and HR systems to finance software, identity providers and collaboration tools, Zinopha now integrates with the apps growing businesses rely on every day.",
      "Each integration feeds the platform's dashboards, automation and access reviews — so customers can see spend, usage and risk across their whole stack in one place.",
      "New integrations are added every month, prioritised by customer requests.",
    ],
    highlights: ["100+ ready-to-use connectors", "Live data for dashboards and automation", "Single sign-on and identity integrations", "New connectors added every month"],
    quote: { text: "Businesses already have the tools they need. Our job is to connect them so the data finally works together.", by: "Zinopha leadership team" },
  },
  {
    slug: "live-command-center",
    icon: "bell",
    color: "#5b1fa8",
    title: "Live Command Center",
    text: "Every business event in one view",
    date: "2026-08-26",
    category: "Product launch",
    lead: "Zinopha introduced the Live Command Center, a real-time view of every important event across a company's tools, workflows and teams.",
    body: [
      "The Live Command Center streams events — new deals, approvals, access changes, renewals and anomalies — into one feed that leaders and operators can act on immediately.",
      "Smart alerts flag risks and delays the moment they happen, so teams can fix problems before they escalate.",
      "The Live Command Center is included in every Zinopha plan.",
    ],
    highlights: ["Real-time event feed across all tools", "Smart alerts for risks and anomalies", "Role-based views for every team", "Included in every plan"],
    quote: { text: "Leaders shouldn't wait for the monthly report to find out what went wrong. The Live Command Center shows it as it happens.", by: "Zinopha leadership team" },
  },
  {
    slug: "zinopha-masterminds",
    icon: "mic",
    color: "#6d0f87",
    title: "Zinopha Masterminds",
    text: "Our new community and podcast",
    date: "2026-07-15",
    category: "Community",
    lead: "Zinopha launched Masterminds, a community and podcast for founders, operators and technology leaders building the next generation of growing businesses.",
    body: [
      "Masterminds brings together practitioners to share how they use automation, data and AI to grow — with honest stories about what worked and what didn't.",
      "The podcast features conversations with operators and technology leaders, while the community hosts regular online sessions, playbooks and peer discussions.",
      "Membership is free and open to anyone interested in building better businesses with technology.",
    ],
    highlights: ["Free community for founders and operators", "Podcast with practitioners and tech leaders", "Live online sessions and playbooks", "Open to everyone"],
    quote: { text: "The best ideas come from people who've done the work. Masterminds is where they share it.", by: "Zinopha leadership team" },
  },
];

export const pressReleaseBySlug = (slug: string) => pressReleases.find((p) => p.slug === slug);

export const pressKit = {
  boilerplate:
    "Zinopha is a product and engineering company headquartered in Kolkata, India. The Zinopha platform brings tools, data and teams together in one intelligent command center for business automation and intelligence, while Zinopha's engineering teams design and build custom web, mobile, AI and cloud software for clients worldwide.",
  colors: [
    { name: "Zinopha Blue", hex: "#0A4BB5" },
    { name: "Violet", hex: "#5B1FA8" },
    { name: "Plum", hex: "#6D0F87" },
    { name: "Orange", hex: "#FF7A1A" },
    { name: "Ink", hex: "#1D1530" },
  ],
  assets: [
    { label: "Full logo (PNG)", href: "/brand/zinopha-logo.png" },
    { label: "Logo mark (PNG)", href: "/brand/zinopha-mark.png" },
  ],
};

/* ------------------------------------------------------------------ */
/* Partners                                                            */
/* ------------------------------------------------------------------ */

export const partners = {
  title: "Grow with Zinopha",
  subtitle:
    "Join our partner network to offer your clients the Zinopha platform and our engineering expertise — and grow your business while you do it.",
  types: [
    { icon: "network", color: "#0a4bb5", title: "Technology partners", text: "Integrate your product with the Zinopha platform and reach new customers through our marketplace.", perks: ["Co-built integrations", "Marketplace listing", "Joint go-to-market"] },
    { icon: "briefcase", color: "#5b1fa8", title: "Solution & reseller partners", text: "Resell, implement and support Zinopha for your clients, with margins and dedicated enablement.", perks: ["Partner margins", "Implementation training", "Deal registration"] },
    { icon: "users", color: "#ff7a1a", title: "Referral partners", text: "Introduce clients who need software or automation and earn a reward for every successful referral.", perks: ["Simple referral link", "Rewards on every deal", "No technical setup"] },
    { icon: "code", color: "#6d0f87", title: "Delivery & talent partners", text: "Agencies and specialists who collaborate with our teams on client projects and staff augmentation.", perks: ["Shared project pipeline", "Joint delivery", "Long-term collaboration"] },
  ],
  benefits: [
    { icon: "chart", title: "New revenue streams", text: "Earn margins, referral rewards and project revenue." },
    { icon: "book", title: "Training & certification", text: "Product training and resources so your team can sell and deliver with confidence." },
    { icon: "rocket", title: "Co-marketing", text: "Joint campaigns, case studies and events to reach more clients." },
    { icon: "user", title: "Dedicated partner manager", text: "One point of contact who helps you plan and close deals." },
    { icon: "help", title: "Priority support", text: "Fast access to our product and engineering teams." },
    { icon: "star", title: "Early access", text: "Preview new features and help shape the roadmap." },
  ],
  steps: [
    { title: "Apply", text: "Tell us about your company and how you'd like to partner." },
    { title: "Get onboarded", text: "Meet your partner manager and complete a short enablement programme." },
    { title: "Grow together", text: "Start referring, reselling, integrating or delivering — with our support." },
  ],
};

/* ------------------------------------------------------------------ */
/* Careers                                                             */
/* ------------------------------------------------------------------ */

export const careersEmail = "hr@zinopha.com";

export const careers = {
  title: "Build what's next with us",
  subtitle:
    "Join a team of engineers, designers and problem-solvers building the Zinopha platform and software for clients around the world. Grow fast, own real outcomes and work on things that matter.",
  perks: [
    { icon: "rocket", title: "Grow fast", text: "Learning budget, certifications and mentorship from senior engineers." },
    { icon: "calendar", title: "Flexible work", text: "Hybrid and remote options with flexible hours." },
    { icon: "heart", title: "Health cover", text: "Health insurance for you and your family." },
    { icon: "sparkle", title: "Modern stack", text: "Work with AI, cloud and the latest web and mobile tech." },
    { icon: "users", title: "Great people", text: "A friendly, collaborative team that helps each other." },
    { icon: "star", title: "Real ownership", text: "Your work ships to real users — fast." },
  ],
  // PLACEHOLDER — replace with real open positions
  roles: [
    { title: "Senior React / Next.js Developer", dept: "Engineering", location: "Kolkata · Hybrid", type: "Full-time", text: "Build fast, accessible front ends for the Zinopha platform and client products." },
    { title: "Node.js Back-end Developer", dept: "Engineering", location: "Remote (India)", type: "Full-time", text: "Design APIs, integrations and event-driven services that power automation at scale." },
    { title: "Flutter Developer", dept: "Engineering", location: "Kolkata · Hybrid", type: "Full-time", text: "Ship beautiful cross-platform apps for iOS and Android." },
    { title: "AI / ML Engineer", dept: "Engineering", location: "Remote (India)", type: "Full-time", text: "Build LLM-powered features, RAG systems and agents for real business problems." },
    { title: "Product Designer (UI/UX)", dept: "Design", location: "Kolkata · Hybrid", type: "Full-time", text: "Design intuitive products from research to polished UI and design systems." },
    { title: "QA Automation Engineer", dept: "Quality", location: "Remote (India)", type: "Full-time", text: "Own test strategy and automation across web, mobile and APIs." },
    { title: "Business Development Executive", dept: "Sales", location: "Kolkata · On-site", type: "Full-time", text: "Find and grow relationships with clients who need our platform and services." },
  ],
  steps: [
    { title: "Apply", text: "Send your CV and a short note about what excites you." },
    { title: "Intro call", text: "A friendly 30-minute chat about you, the role and Zinopha." },
    { title: "Skills session", text: "A practical exercise or technical conversation — no trick questions." },
    { title: "Meet the team", text: "Talk with the people you'll work with, then receive our offer." },
  ],
};
