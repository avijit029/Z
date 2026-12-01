/**
 * Central site content & config.
 * Edit text here — every section on the homepage reads from this file.
 * Items marked PLACEHOLDER should be replaced with real Zinopha content.
 */

import { aiPageHrefs } from "./ai-pages";
import { expertisePageHrefs } from "./expertise";
import { industryPageHrefs } from "./industries";
import { servicePageHrefs } from "./services";

export const siteConfig = {
  name: "Zinopha",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.zinopha.com",
  title: "Zinopha — One Platform to Run, Grow and Scale Your Business",
  description:
    "Zinopha brings your tools, data and teams together in one intelligent platform. Gain visibility, automate workflows and make faster decisions.",
  keywords: ["Zinopha", "business platform", "automation", "analytics", "workflow", "SaaS"],
  email: "hello@zinopha.com", // PLACEHOLDER
  phone: "+91 00000 00000", // PLACEHOLDER
  address: "Kolkata, India", // PLACEHOLDER
  social: {
    linkedin: "https://www.linkedin.com/", // PLACEHOLDER
    x: "https://x.com/", // PLACEHOLDER
  },
};

// Service catalogue — shared by the header menus and the footer explorer
export const serviceGroups = [
  { title: "AI Consulting", icon: "sparkle", links: ["Executive AI Workshop", "AI Solution Design Workshop", "AI-Powered Engineering Workshop", "Custom AI Solution Audit"] },
  { title: "AI Services", icon: "code", links: ["AI Development Services", "ML Development Services", "Generative AI Development Services", "Data Science Services", "AI-Assisted Development"] },
  { title: "Agentic AI", icon: "users", links: ["Agentic AI Development Services", "AWS AgentCore", "GCP Vertex Agent Builder", "OpenAI Agent Builder", "AI PoC Development"] },
  { title: "Generative AI", icon: "chat", links: ["AI Chatbot Development", "ChatGPT Integration Services", "RAG Development Services", "Generative AI for Media", "AI-Driven Rapid Prototyping"] },
  { title: "Web Development", icon: "globe", links: ["Frontend Development", "Backend Development", "API Development", "Web App Development"] },
  { title: "Mobile Apps", icon: "phone", links: ["Android Development", "iOS App Development"] },
  { title: "Cross-platform Apps", icon: "box", links: ["React Native App Development", "Flutter App Development"] },
  { title: "Custom Software", icon: "pen", links: ["Code Review", "IT Consulting", "Managed IT Services", "Quality Assurance", "Dedicated Development Team", "UI/UX Design", "Bespoke Software Development"] },
  { title: "Business Digitalization", icon: "chart", links: ["CRM Development", "ERP Software Development", "Business Intelligence Consulting", "Legacy Software Modernization", "Application Modernization"] },
  { title: "For Startups", icon: "bell", links: ["Discovery Phase", "MVP Development", "CTO as a Service"] },
  { title: "Cloud Apps", icon: "cloud", links: ["AWS Development", "Cost-saving DevOps", "IT Infrastructure"] },
  { title: "Staff Augmentation", icon: "user", links: ["Hire Flutter App Developers", "Hire Java Developers", "Hire .Net Developers", "Hire Node.js Developers", "Hire ReactJS Developers", "Employer of Record Services"] },
];

export type NavLink = { label: string; href: string; description?: string; icon?: string };
export type NavItem = { label: string; href?: string; mega?: "products" | "ai" | "services" | "industries" | "expertise" | "company" | "blog"; highlight?: boolean; wide?: boolean; children?: NavLink[] };

const toNav = (titles: string[]): NavLink[] =>
  serviceGroups
    .filter((g) => titles.includes(g.title))
    .map((g) => ({ label: g.title, href: "#contact", icon: g.icon, description: g.links.slice(0, 2).join(" · ") }));

export const nav: NavItem[] = [
  { label: "AI", highlight: true, mega: "ai", children: toNav(["AI Consulting", "AI Services", "Agentic AI", "Generative AI"]) },
  {
    label: "Services",
    mega: "services",
    wide: true,
    children: toNav(["Web Development", "Mobile Apps", "Cross-platform Apps", "Custom Software", "Business Digitalization", "For Startups", "Cloud Apps", "Staff Augmentation"]),
  },
  {
    label: "Industries",
    mega: "industries",
    children: [
      { label: "Healthcare", href: "/industries/ehr-emr-patient-portals", description: "Secure, compliant patient platforms" },
      { label: "Logistics", href: "/industries/warehouse-management", description: "Fleet, tracking and routing" },
      { label: "FinTech", href: "/industries/fintech", description: "Payments, lending and reporting" },
      { label: "Retail & Marketplace", href: "/industries/retail", description: "Commerce that scales" },
      { label: "Travel", href: "/industries/travel", description: "Booking and trip experiences" },
      { label: "Education", href: "/industries/education", description: "Learning platforms and LMS" },
    ],
  },
  {
    label: "Expertise",
    mega: "expertise",
    children: [
      { label: "Business Digitalization", href: "/expertise", description: "CRM, ERP, modernization, IT services" },
      { label: "Startup Development", href: "/expertise", description: "Discovery, MVP, product design, CTO" },
      { label: "Tech Experts for Hire", href: "/expertise", description: "React, .NET, Flutter, Node.js" },
    ],
  },
  {
    label: "Company",
    mega: "company",
    children: [
      { label: "About Zinopha", href: "/about", description: "Who we are and how we work" },
      { label: "Customer Stories", href: "/customer-stories", description: "Results our clients have seen" },
      { label: "FAQ", href: "/faq", description: "Answers to common questions" },
      { label: "Media & Press", href: "/press", description: "News and announcements" },
      { label: "Partners", href: "/partners", description: "Grow with Zinopha" },
      { label: "Careers", href: "/careers", description: "We're hiring — join the team" },
    ],
  },

  { label: "Portfolio", href: "/portfolio" },
  {
    label: "Blog",
    mega: "blog",
    children: [
      { label: "Client Guides", href: "/blog/category/client-guides", description: "Expert advice on digital transformation" },
      { label: "Zinopha News", href: "/blog/category/zinopha-news", description: "Company news and product launches" },
      { label: "How-to", href: "/blog/category/how-to", description: "Step-by-step digitalization guides" },
      { label: "Industry Insights", href: "/blog", description: "Healthcare, logistics and FinTech" },
    ],
  },
];

/* Services mega menu — every item links to its /services/<slug> page */
export const servicesMenu = {
  columns: [
    {
      title: "Mobile Development",
      color: "#0a4bb5",
      items: [
        { icon: "phone", title: "iOS App Development", text: "Native Swift apps for all Apple devices", href: servicePageHrefs["iOS App Development"] },
        { icon: "phone", title: "Android App Development", text: "Native Android apps built with Kotlin", href: servicePageHrefs["Android App Development"] },
        { icon: "box", title: "Flutter App Development", text: "Dart-based cross-platform development", href: servicePageHrefs["Flutter App Development"] },
        { icon: "code", title: "React Native App Development", text: "Apps built with JavaScript frameworks", href: servicePageHrefs["React Native App Development"] },
      ],
    },
    {
      title: "Web Development",
      color: "#ff7a1a",
      items: [
        { icon: "globe", title: "Front-end Development", text: "User-centred software with a smooth UI", href: servicePageHrefs["Front-end Development"] },
        { icon: "database", title: "Back-end Development", text: "Robust, secure server-side solutions", href: servicePageHrefs["Back-end Development"] },
        { icon: "cloud", title: "Web App Development", text: "Secure, high-performance web applications", href: servicePageHrefs["Web App Development"] },
        { icon: "sparkle", title: "DevOps Services", text: "Security, automation and cloud consulting", href: servicePageHrefs["DevOps Services"] },
      ],
    },
    {
      title: "Additional Services",
      color: "#5b1fa8",
      items: [
        { icon: "pen", title: "UI/UX Design", text: "Material and HIG design for every platform", href: servicePageHrefs["UI/UX Design"] },
        { icon: "doc", title: "Software Testing", text: "Manual and automated QA", href: servicePageHrefs["Software Testing"] },
        { icon: "users", title: "Dedicated Team", text: "Experienced engineers to scale your team", href: servicePageHrefs["Dedicated Team"] },
        { icon: "user", title: "IT Consulting", text: "Certified advisors for your project", href: servicePageHrefs["IT Consulting"] },
      ],
    },
  ],
  highlights: [
    { title: "IT Staff Augmentation", text: "Experts for technology projects of any scale", href: servicePageHrefs["IT Staff Augmentation"] },
    { title: "Product Discovery", text: "Business analysis and solution architecture", href: servicePageHrefs["Product Discovery"] },
    { title: "Custom Software Development", text: "Tailored solutions for web and mobile", href: servicePageHrefs["Custom Software Development"] },
  ],
};

/* Industries mega menu — every item links to its /industries/<slug> page */
export const industriesMenu = {
  columns: [
    {
      title: "HealthTech & MedTech",
      color: "#0a7a7a",
      items: [
        { icon: "user", title: "EHR, EMR & Patient Portals", text: "Solutions for managing patient data", href: industryPageHrefs["EHR, EMR & Patient Portals"] },
        { icon: "video", title: "Telemedicine", text: "Online consultations, telecare and remote care", href: industryPageHrefs["Telemedicine"] },
        { icon: "pulse", title: "Patient Monitoring", text: "IoT-based, real-time RPM systems", href: industryPageHrefs["Patient Monitoring"] },
        { icon: "heart", title: "Mental Health Tech", text: "Online sessions, self-monitoring, wellness", href: industryPageHrefs["Mental Health Tech"] },
      ],
    },
    {
      title: "Supply Chain & Logistics",
      color: "#0a4bb5",
      items: [
        { icon: "warehouse", title: "Warehouse Management", text: "WMS, IoT, automated picking, mobile", href: industryPageHrefs["Warehouse Management"] },
        { icon: "truck", title: "Last-Mile Delivery", text: "ETA, robot delivery, route planning", href: industryPageHrefs["Last-Mile Delivery"] },
        { icon: "box", title: "Freight Tech", text: "Software for road, sea and air freight", href: industryPageHrefs["Freight Tech"] },
        { icon: "network", title: "Blockchain in Logistics", text: "Smart contracts, payments, invoicing", href: industryPageHrefs["Blockchain in Logistics"] },
      ],
    },
    {
      title: "FinTech & Blockchain",
      color: "#5b1fa8",
      items: [
        { icon: "card", title: "FinTech", text: "Investing, trading, wallets, P2P, lending", href: industryPageHrefs["FinTech"] },
        { icon: "bank", title: "Banking", text: "ERP, CRM, mobile banking, integrations", href: industryPageHrefs["Banking"] },
        { icon: "shield", title: "Insurance", text: "Policy systems, fraud analysis, CRM", href: industryPageHrefs["Insurance"] },
        { icon: "network", title: "Blockchain in Finance", text: "Crypto, DeFi, DEX, cybersecurity", href: industryPageHrefs["Blockchain in Finance"] },
      ],
    },
  ],
  bottom: [
    { icon: "cart", color: "#0a4bb5", title: "Marketplaces", text: "B2B, C2C and C2B platforms", href: industryPageHrefs["Marketplaces"] },
    { icon: "bag", color: "#e0533a", title: "Retail", text: "RMS, POS and CRM systems", href: industryPageHrefs["Retail"] },
    { icon: "plane", color: "#3a6be0", title: "Travel", text: "Booking engines, HMS and more", href: industryPageHrefs["Travel"] },
    { icon: "video", color: "#5b1fa8", title: "Media Streaming", text: "VoD, OTT and live streaming", href: industryPageHrefs["Media Streaming"] },
    { icon: "users", color: "#0a4bb5", title: "Social Networks", text: "Messaging and community apps", href: industryPageHrefs["Social Networks"] },
    { icon: "book", color: "#0a7a4b", title: "Education", text: "Digital platforms, LMS and SMS", href: industryPageHrefs["Education"] },
  ],
};

/* Expertise mega menu — every item links to its /expertise/<slug> page */
export const expertiseMenu = {
  columns: [
    {
      title: "Business Digitalization",
      color: "#ff7a1a",
      items: [
        { icon: "calendar", title: "CRM, HRM & ERP Systems", text: "Streamline your business processes", href: expertisePageHrefs["CRM, HRM & ERP Systems"] },
        { icon: "code", title: "Legacy Software Modernization", text: "Re-engineering, redesign and migration", href: expertisePageHrefs["Legacy Software Modernization"] },
        { icon: "cloud", title: "Infrastructure Services", text: "Servers, cloud and IT optimization", href: expertisePageHrefs["Infrastructure Services"] },
        { icon: "users", title: "Managed IT Services", text: "On-demand services and full IT coverage", href: expertisePageHrefs["Managed IT Services"] },
      ],
    },
    {
      title: "Startup Development",
      color: "#0a4bb5",
      accent: true,
      items: [
        { icon: "doc", title: "Discovery Phase", text: "SRS, UX prototype, SWOT analysis", href: expertisePageHrefs["Discovery Phase"] },
        { icon: "sparkle", title: "PoC / MVP Development", text: "Reduce time-to-market with an MVP", href: expertisePageHrefs["PoC / MVP Development"] },
        { icon: "pen", title: "Product Design", text: "Distinctive UI/UX for mobile and web", href: expertisePageHrefs["Product Design"] },
        { icon: "user", title: "CTO as a Service", text: "Technical leadership for startups", href: expertisePageHrefs["CTO as a Service"] },
      ],
    },
    {
      title: "Tech Experts",
      tag: "For hire",
      shaded: true,
      color: "#5b1fa8",
      items: [
        { icon: "code", title: "Hire React JS Developers", text: "Stable, scalable front-end solutions", href: expertisePageHrefs["Hire React JS Developers"] },
        { icon: "box", title: "Hire .NET Developers", text: "Mobile, web and desktop applications", href: expertisePageHrefs["Hire .NET Developers"] },
        { icon: "phone", title: "Hire Flutter Developers", text: "Cost-effective cross-platform approach", href: expertisePageHrefs["Hire Flutter Developers"] },
        { icon: "database", title: "Hire Node.js Developers", text: "Solid back-ends for web and mobile", href: expertisePageHrefs["Hire Node.js Developers"] },
      ],
    },
  ],
};

/* Company mega menu — links go to the Company pages; press items link to /press/<slug> */
export const companyMenu = {
  links: [
    { icon: "globe", label: "About Zinopha", href: "/about" },
    { icon: "news", label: "Media & Press", href: "/press" },
    { icon: "star", label: "Customer Stories", href: "/customer-stories" },
    { icon: "users", label: "Partners", href: "/partners" },
    { icon: "help", label: "FAQ", href: "/faq" },
    { icon: "briefcase", label: "Careers", href: "/careers", tag: "Hiring" },
  ],
  pressTitle: "Latest Press Releases",
  press: [
    { icon: "sparkle", color: "#ff7a1a", title: "Zinopha Automate Launched", text: "No-code workflows in minutes", href: "/press/zinopha-automate-launched" },
    { icon: "globe", color: "#0a4bb5", title: "100+ Integrations Live", text: "Connect the tools you already use", href: "/press/100-integrations-live" },
    { icon: "bell", color: "#5b1fa8", title: "Live Command Center", text: "Every business event in one view", href: "/press/live-command-center" },
    { icon: "mic", color: "#6d0f87", title: "Zinopha Masterminds", text: "Our new community and podcast", href: "/press/zinopha-masterminds" },
  ],
};

/* Blog mega menu — each item opens its /blog/category/<slug> page */
export const blogMenu = {
  columns: [
    [
      { icon: "news", title: "Client Guides", text: "Expert advice on digital business transformation", href: "/blog/category/client-guides" },
      { icon: "sparkle", title: "Zinopha News", text: "Company news, product launches and milestones", href: "/blog/category/zinopha-news" },
      { icon: "truck", title: "Logistics", text: "Insights on technology for connected logistics", href: "/blog/category/logistics" },
    ],
    [
      { icon: "help", title: "How-to", text: "Step-by-step processes for business digitalization", href: "/blog/category/how-to" },
      { icon: "shield", title: "Healthcare", text: "Guides to building innovative HealthTech solutions", href: "/blog/category/healthcare" },
      { icon: "card", title: "FinTech", text: "Digital solutions for financial services", href: "/blog/category/fintech" },
    ],
  ],
};

/* AI mega menu — PLACEHOLDER hrefs */
export const aiMenu = {
  columns: [
    { icon: "card", title: "AI Consulting", links: ["Executive AI Workshop", "AI Solution Design Workshop", "AI-Powered Engineering Workshop", "Custom AI Solution Audit"] },
    { icon: "sparkle", title: "AI Services", links: ["AI Development Services", "ML Development Services", "GenAI Development", "Data Science"] },
    { icon: "users", title: "Agentic AI", links: ["Custom AI Agent", "AWS AgentCore", "GCP Vertex Agent Builder", "OpenAI Agent Builder"] },
    { icon: "doc", title: "Generative AI", links: ["AI Chatbots & Assistants", "ChatGPT Integration", "Knowledge Base (RAG)", "Media Generation"] },
  ],
  features: [
    { title: "AI-Assisted Development", tag: "New", tools: ["Claude Code", "Codex", "Cursor"] },
    { title: "Rapid PoC Development", text: "Build & validate your business idea" },
    { title: "Clean Prototyping with AI", tools: ["Lovable", "Replit", "Vercel"] },
  ] as { title: string; tag?: string; text?: string; tools?: string[] }[],
  // links that have their own page (everything else goes to the contact form)
  // footer catalogue looks links up here too, so include the service pages
  pages: { ...servicePageHrefs, ...expertisePageHrefs, ...aiPageHrefs } as Record<string, string>,
};

/* Products mega menu — PLACEHOLDER feature names, edit freely */
export const productsMenu = {
  columns: [
    [
      {
        icon: "chart",
        title: "Zinopha Insights",
        href: "/#roles",
        links: ["Live Dashboards", "Custom Reports", "AI Summaries", "Smart Alerts"],
      },
      {
        icon: "lock",
        title: "Zinopha Secure",
        href: "/#roles",
        links: ["Access Reviews", "Shadow App Detection", "Risk Alerts", "Audit Logs"],
      },
      {
        icon: "users",
        title: "People Ops",
        href: "/#roles",
        links: ["Employee Onboarding & Offboarding", "Self-service App Catalog", "Automated Access Requests"],
      },
    ],
    [
      {
        icon: "sparkle",
        title: "Zinopha Automate",
        href: "/#roles",
        links: ["No-code Workflow Builder", "Approval Flows", "Workflow Templates"],
      },
      {
        icon: "card",
        title: "Zinopha Spend",
        href: "/#roles",
        links: ["Licence Management", "Renewal Calendar", "Spend Benchmarking & Buying Guides"],
      },
    ],
  ],
  panels: [
    {
      icon: "globe",
      title: "Integrations",
      items: [
        { icon: "users", color: "#0a4bb5", title: "CRM & Sales", subtitle: "Connect" },
        { icon: "database", color: "#6d0f87", title: "Finance & ERP", subtitle: "Connect" },
        { icon: "calendar", color: "#ff7a1a", title: "HR & Payroll", subtitle: "Connect" },
        { icon: "cloud", color: "#5b1fa8", title: "Cloud & DevOps", subtitle: "Connect" },
      ],
    },
    {
      icon: "chart",
      title: "Calculators",
      items: [
        { icon: "chart", color: "#8a2be2", title: "Savings Calculator", subtitle: "" },
        { icon: "bell", color: "#ff7a1a", title: "Shadow App Risk Assessment", subtitle: "" },
      ],
    },
  ],
  promo: {
    tag: "Webinar",
    banner: "Automating Business Operations with Zinopha",
    title: "Zinopha Webinar Hub",
    cta: { label: "Watch now", href: "/#community" },
  },
};

export const announcement = {
  text: "New: Zinopha Automate is here — build workflows in minutes, not weeks.",
  cta: { label: "Read more", href: "/#roles" },
};

export const hero = {
  eyebrow: "Business Automation and Intelligence Platform",
  // Segments with `highlight: true` render in the brand gradient
  title: [
    { text: "One Command Center " },
    { text: "for " },
    { text: "Data, Workflows", highlight: true },
    { text: ", and " },
    { text: "Business Growth", highlight: true },
  ],
  subtitle:
    "Connect your tools, automate repetitive work, secure team access, and see your entire business in real time — all from one platform.",
  ctaLabel: "Book a Demo",
  emailPlaceholder: "Your work email*",
  // Set to a YouTube/Vimeo URL to make the play button open your video
  videoUrl: "",
  card: {
    before: "Your",
    highlight: "tools & data",
    after: "are growing faster than you can manage them",
  },
  // PLACEHOLDER — replace with a real award, rating or partnership
  infoCard: {
    before: "Zinopha is a",
    highlight: "TRUSTED PLATFORM",
    middle: "for",
    bold: "growing businesses",
    after: "to automate, analyse and scale with confidence.",
  },
  // PLACEHOLDER — replace with real certifications / partner badges
  badges: ["Secure by Design", "Made in India", "24/7 Support"],
};

// PLACEHOLDER — replace with real client names or logo images
export const clientLogos = ["Northwind", "Lumora", "Vertexa", "Brightline", "Kavya Labs", "Orbitix", "Nimbus", "Helios"];

export const challenge = {
  title: "The Challenge Every Growing Business Faces",
  subtitle:
    "More tools than ever, scattered data and disconnected teams. Without one view, businesses end up reacting to problems instead of staying in control.",
  blocks: [
    {
      eyebrow: "The Visibility Gap",
      title: "You Can't Manage What You Can't See",
      points: [
        "Teams adopt new apps and tools without central visibility.",
        "Users pile up access they no longer need.",
        "Integrations and shared accounts increase business risk.",
        "Unused licences and duplicate tools drive hidden costs.",
      ],
      visual: "iceberg" as const,
    },
    {
      eyebrow: "The Fragmentation Problem",
      title: "Scattered Data, Manual Work & Disconnected Teams",
      points: [
        "Customer, finance and operations data live in separate tools.",
        "No single source of truth for performance, spend or risk.",
        "Approvals and hand-offs are manual by default.",
        "Onboarding and offboarding can't keep up.",
        "Problems stay hidden until they become costly.",
      ],
      visual: "flow" as const,
    },
  ],
};

export const liveFeed = {
  eyebrow: "Live Command Center",
  title: "Every Event.",
  highlight: "One Intelligent Command Center.",
  subtitle:
    "New users, apps, renewals and spend changes happen every day. Zinopha spots each event, understands what it means, and helps you act in one click.",
  integrationsLabel: "100+ integrations",
  counterStart: 1284, // PLACEHOLDER
  counterLabel: "events handled today",
  // PLACEHOLDER examples — each event cycles through the animation
  events: [
    {
      icon: "users",
      color: "#e0533a",
      short: "Admin access",
      action: "Downgrade access",
      event: "Priya was given admin access to the CRM",
      panelTitle: "Access Governance",
      message: "Priya now has admin access to the CRM, but her role only needs editor rights. Downgrade her access?",
      reply: "Yes, downgrade.",
      done: "Done — access downgraded and Priya's manager notified.",
    },
    {
      icon: "sparkle",
      color: "#8a2be2",
      short: "Shadow AI",
      action: "Send to review",
      event: "Rahul signed up for an unapproved AI tool",
      panelTitle: "Shadow App Detected",
      message: "Rahul started using an AI tool that isn't approved yet. Add it to IT review and notify the team?",
      reply: "Yes.",
      done: "Done — tool added to review and IT notified.",
    },
    {
      icon: "cloud",
      color: "#ff7a1a",
      short: "Cloud spend",
      action: "Cap usage",
      event: "Monthly cloud budget used up in 10 days",
      panelTitle: "Spend Alert",
      message: "This month's cloud budget was used up in 10 days. Cap usage and notify the team?",
      reply: "Yes, cap it.",
      done: "Done — usage capped and the team has been alerted.",
    },
    {
      icon: "calendar",
      color: "#0a4bb5",
      short: "Renewal",
      action: "Remove 12 seats",
      event: "Design tool renewal is coming up",
      panelTitle: "Renewal Reminder",
      message: "Your design tool renews in 14 days and 12 seats haven't been used. Remove unused seats before renewal?",
      reply: "Yes.",
      done: "Done — 12 seats removed. Estimated saving ₹86,000 a year.",
    },
    {
      icon: "chat",
      color: "#0a7a4b",
      short: "Idle licences",
      action: "Reclaim licences",
      event: "200 agents log into the helpdesk every day",
      panelTitle: "Usage Insight",
      message: "35 helpdesk licences have been idle for 60 days. Reclaim them and reassign to new hires?",
      reply: "Yes, reclaim.",
      done: "Done — 35 licences reclaimed and ready to reassign.",
    },
    {
      icon: "user",
      color: "#6d0f87",
      short: "Offboarding",
      action: "Revoke access",
      event: "Dan left the company today",
      panelTitle: "Offboarding",
      message: "Dan left today and still has access to 14 apps. Revoke all access now?",
      reply: "Yes, revoke.",
      done: "Done — access removed from 14 apps and data transferred.",
    },
  ],
};

export const community = {
  eyebrow: "Zinopha Masterminds",
  title: "Not ready for a demo yet? Here's something worth your time.",
  items: [
    {
      icon: "video",
      label: "Webinars",
      title: "Real problems, real product walkthroughs",
      text: "See how growing teams are tackling scattered tools, manual work and rising costs right now.",
      cta: { label: "Subscribe to our Community", href: "#contact", style: "primary" as const },
    },
    {
      icon: "mic",
      label: "Podcasts",
      title: "Straight talk from people who run the business",
      text: "Founders, operators and finance leaders on where business automation is actually headed.",
      cta: { label: "Listen to the podcast", href: "/#community", style: "outline" as const },
    },
  ],
};

// PLACEHOLDER figures
export const stats = {
  title: "Results That Speak for Themselves",
  items: [
    { value: "70%", label: "Less manual work" },
    { value: "3x", label: "Faster reporting" },
    { value: "500+", label: "Workflows automated" },
    { value: "30 min", label: "To first insights" },
    { value: "99.9%", label: "Platform uptime" },
  ],
};

export const roles = {
  eyebrow: "Built for Every Role",
  title: "One Platform. Every Team. Zero Silos.",
  subtitle:
    "Zinopha pulls data from the systems you already use and turns it into the right insights and actions for every team.",
  cta: "Download Datasheet",
  items: [
    {
      icon: "chart",
      title: "Leadership",
      text: "Scattered reports and gut-feel decisions slow growth. Get a live view of revenue, costs and risk in one place.",
    },
    {
      icon: "sparkle",
      title: "Operations",
      text: "Manual hand-offs and repetitive tasks drain hours. Automate approvals and workflows without writing code.",
    },
    {
      icon: "lock",
      title: "IT & Security",
      text: "Excess access and shadow apps increase risk. Review access, spot unapproved tools and stay audit-ready.",
    },
    {
      icon: "card",
      title: "Finance",
      text: "Unused licences and surprise renewals drive up costs. Track every subscription and cut waste before renewal.",
    },
    {
      icon: "users",
      title: "HR & People",
      text: "Slow onboarding and lingering access hurt productivity. Give new hires the right apps on day one, every time.",
    },
  ],
  // data sources feeding the hub (desktop diagram uses x/y/w on a 1200×600 grid)
  sources: [
    { label: "Devices", icons: ["phone", "code"], x: 30, y: 290, w: 150, link: true },
    { label: "Contracts", icons: ["pen", "doc", "folder"], x: 215, y: 290, w: 235, link: true },
    { label: "HR Systems", icons: ["users", "calendar", "user"], x: 470, y: 290, w: 170, link: true },
    { label: "Finance", icons: ["card", "database", "chart"], x: 700, y: 290, w: 220, link: true },
    { label: "Network Logs", icons: ["globe", "lock", "bell"], x: 960, y: 290, w: 210, link: true },
    { label: "Single Sign-On", icons: ["lock", "cloud", "globe"], x: 30, y: 400, w: 190, link: false },
    { label: "100+ Business Apps", icons: ["chat", "mail", "video", "doc", "calendar", "cart", "code", "cloud", "sparkle", "folder"], x: 250, y: 400, w: 520, link: true },
    { label: "AI Apps", icons: ["sparkle", "chat", "code", "globe"], x: 810, y: 400, w: 215, link: false },
    { label: "Identity", icons: ["user", "lock"], x: 1055, y: 400, w: 115, link: false },
  ],
};

// PLACEHOLDER — client names, numbers and stories are illustrative until real case studies are ready
export const showcase = {
  eyebrow: "Customer Showcase",
  title: "Our Work, Live in the Wild",
  subtitle: "A peek inside the Zinopha workspaces our customers run every day — and the results they've seen.",
  workTitle: "Workspaces We've Launched",
  storiesTitle: "Explore Client Success Stories",
  storiesCta: { label: "View all stories", href: "/#showcase" },
  work: [
    { client: "Northwind Retail", industry: "Retail", module: "Spend", accent: "#0a4bb5", kpis: [["SaaS spend", "₹42.8L"], ["Apps", "186"]], bars: [40, 62, 48, 80, 56, 72, 90], rows: ["Slack renewal · 12 days", "Figma · 4 unused seats", "Notion · duplicate"] },
    { client: "Lumora Health", industry: "Healthcare", module: "Access", accent: "#5b1fa8", kpis: [["Reviews done", "98%"], ["Risky access", "3"]], bars: [70, 55, 80, 66, 88, 74, 60], rows: ["Dr. Mehta · admin → editor", "Billing app · revoke 2", "Audit export ready"] },
    { client: "Vertexa Logistics", industry: "Logistics", module: "Automate", accent: "#ff7a1a", kpis: [["Workflows", "64"], ["Hours saved", "1,240"]], bars: [30, 45, 52, 61, 70, 84, 96], rows: ["New hire → 9 apps", "PO approval · auto", "Offboarding · 0 left"] },
    { client: "Brightline Finance", industry: "Fintech", module: "Insights", accent: "#6d0f87", kpis: [["Revenue", "₹3.1Cr"], ["Margin", "+6.4%"]], bars: [55, 60, 58, 72, 69, 81, 88], rows: ["Q3 forecast updated", "Cost per user ↓ 11%", "Board pack · ready"] },
    { client: "Kavya Labs", industry: "EdTech", module: "Spend", accent: "#8a2be2", kpis: [["Licences", "2,310"], ["Unused", "212"]], bars: [82, 76, 70, 64, 58, 50, 44], rows: ["Zoom · reclaim 40", "Canva · downgrade", "Renewals · 6 this month"] },
    { client: "Orbitix Manufacturing", industry: "Manufacturing", module: "Automate", accent: "#0a7a4b", kpis: [["Approvals", "3.4k"], ["Avg. time", "2h"]], bars: [20, 36, 50, 58, 74, 80, 92], rows: ["Vendor onboarding · auto", "Plant access · synced", "Invoice match · 99%"] },
  ],
  stories: [
    { client: "Northwind Retail", industry: "Retail · 1,200 staff", headline: "Cut SaaS spend in one renewal cycle", metric: "₹18.9L", metricLabel: "saved in 6 months", accent: "#0a4bb5", points: [12, 18, 15, 24, 30, 28, 40, 46, 44, 58, 66, 72], stats: [["Apps removed", "38"], ["Seats reclaimed", "412"]], quote: "We found 38 tools nobody owned. Zinopha paid for itself in the first month." },
    { client: "Lumora Health", industry: "Healthcare · 3,500 staff", headline: "Passed every access audit, first time", metric: "100%", metricLabel: "audit pass rate", accent: "#5b1fa8", points: [40, 44, 42, 50, 56, 60, 58, 70, 78, 84, 90, 98], stats: [["Review time", "−82%"], ["Risky grants", "−96%"]], quote: "Quarterly access reviews went from three weeks of spreadsheets to one afternoon." },
    { client: "Vertexa Logistics", industry: "Logistics · 800 staff", headline: "Onboarding that's ready on day one", metric: "1,240h", metricLabel: "saved per quarter", accent: "#ff7a1a", points: [8, 14, 20, 22, 30, 36, 44, 50, 54, 62, 70, 80], stats: [["Onboarding", "15 min"], ["Workflows", "64"]], quote: "New drivers get every app before their first shift. HR doesn't chase IT any more." },
    { client: "Brightline Finance", industry: "Fintech · 450 staff", headline: "One live view for the leadership team", metric: "4×", metricLabel: "faster month-end close", accent: "#6d0f87", points: [30, 28, 34, 40, 38, 46, 52, 50, 60, 66, 64, 76], stats: [["Reports merged", "27"], ["Close time", "3 days"]], quote: "Our board pack used to take a week. Now it builds itself every Monday." },
    { client: "Kavya Labs", industry: "EdTech · 2,000 staff", headline: "Licences matched to real usage", metric: "212", metricLabel: "idle licences reclaimed", accent: "#8a2be2", points: [20, 26, 24, 32, 40, 38, 48, 56, 60, 58, 68, 74], stats: [["Cost per user", "−23%"], ["Renewals tracked", "140"]], quote: "Every renewal now comes with usage data. Negotiations got a lot easier." },
    { client: "Orbitix Manufacturing", industry: "Manufacturing · 5,000 staff", headline: "Approvals moved from email to autopilot", metric: "2h", metricLabel: "average approval time", accent: "#0a7a4b", points: [80, 76, 70, 64, 60, 52, 46, 40, 34, 30, 26, 20], stats: [["Was", "4 days"], ["Approvals / mo", "3.4k"]], quote: "Purchase approvals that took four days now clear before lunch." },
  ],
};

// PLACEHOLDER testimonials
export const testimonials = [
  {
    quote: "Zinopha gave us one place to see everything. Our weekly reporting went from two days to ten minutes.",
    name: "Priya Sharma",
    role: "Head of Operations",
    company: "Northwind",
  },
  {
    quote: "The automation builder is incredibly easy. Our team built twenty workflows in the first month without any developer help.",
    name: "Rahul Mehta",
    role: "COO",
    company: "Lumora",
  },
  {
    quote: "Access reviews used to be a nightmare. With Zinopha Secure our last audit was the smoothest we've ever had.",
    name: "Ananya Das",
    role: "IT Manager",
    company: "Vertexa",
  },
];

export const why = {
  eyebrow: "Why Zinopha",
  title: "Your Business on Auto-pilot",
  items: [
    { title: "Detect Issues Before They Escalate", text: "Smart alerts flag risks, delays and anomalies the moment they happen.", pill: "Proactive monitoring" },
    { title: "One View for Everything", text: "Performance, spend and risk — all on a single, beautiful dashboard.", pill: "ROI in 4 weeks" },
    { title: "100+ Integrations. One Platform.", text: "Connect the tools you already love and keep data flowing.", pill: "Growing every month" },
    { title: "Onboard Without IT Support", text: "Guided setup gets your team live quickly, no technical skills needed.", pill: "First insights in 30 min" },
  ],
};

export const resources = {
  title: "Knowledge Hub",
  subtitle: "Guides, stories and sessions to help your team get more done.",
  items: [
    { type: "Blog", title: "5 signs your business has outgrown spreadsheets", href: "/blog/signs-your-business-has-outgrown-spreadsheets" },
    { type: "Case Study", title: "How Lumora saved 40 hours a week with automation", href: "#" },
    { type: "Webinar", title: "Building a data-driven culture from day one", href: "#" },
  ],
};

// Footer — PLACEHOLDER links ("#") until the pages exist
export const footer = {
  tagline: "AI, software and automation — built to run, grow and scale your business.",
  cta: { label: "Book a demo", href: `mailto:${siteConfig.email}?subject=Zinopha%20demo` },
  emails: [
    { label: "Build your team", email: "sales@zinopha.com" }, // PLACEHOLDER
    { label: "We are hiring", email: "hr@zinopha.com" }, // PLACEHOLDER
  ],
  services: serviceGroups,
  insights: ["Cost of developing an app", "How to build a rideshare app", "How to create a fitness app", "Build a streaming app", "Agricultural CRM", "How to build a CRM", "Web design process"],
  industries: ["Healthcare", "Logistics", "FinTech", "Marketplace", "Retail", "Travel", "Education"],
  offices: [
    { phone: siteConfig.phone, city: siteConfig.address }, // PLACEHOLDER — add more offices here
  ],
  socials: [
    { label: "LinkedIn", href: siteConfig.social.linkedin },
    { label: "X", href: siteConfig.social.x },
    { label: "Instagram", href: "#" },
    { label: "Facebook", href: "#" },
    { label: "Clutch", href: "#" },
    { label: "Dribbble", href: "#" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "Terms & Conditions", href: "#" },
  ],
};
