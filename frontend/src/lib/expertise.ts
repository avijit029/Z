/**
 * Content for the expertise pages under /expertise/<slug>.
 * Rendered by the same template as the service pages (components/services/ServicePage.tsx).
 * Stats marked PLACEHOLDER should be replaced with real Zinopha numbers before launch.
 */
import { themeFor, type Collection, type Service } from "./services";

const groupColor: Record<string, string> = {
  "Business Digitalization": "#ff7a1a",
  "Startup Development": "#0a4bb5",
  "Tech Experts for Hire": "#5b1fa8",
};

// shared hiring process for the "Hire …" pages
const hireProcess: Service["process"] = [
  { title: "Share your needs", text: "Tell us the skills, seniority, time zone and team setup you're looking for." },
  { title: "Meet candidates", text: "Get matched, pre-vetted profiles within 48 hours and interview your favourites." },
  { title: "Start a trial", text: "Kick off with a risk-free trial period to make sure it's the right fit." },
  { title: "Scale freely", text: "Add developers, swap roles or scale down with one month's notice." },
];

// PLACEHOLDER — replace with real figures
const hireStats: Service["stats"] = [
  { value: "48h", label: "To receive matched profiles" },
  { value: "Top 5%", label: "Of applicants pass our vetting" },
  { value: "2 wks", label: "Risk-free trial period" },
];

const hireReasons: Service["reasons"] = [
  { title: "Rigorous vetting", text: "Technical tests, live coding and soft-skills interviews." },
  { title: "Time-zone overlap", text: "Developers who work your hours and join your stand-ups." },
  { title: "No hiring overhead", text: "We handle contracts, payroll, equipment and HR." },
  { title: "Replacement guarantee", text: "Not the right fit? We replace them quickly at no extra cost." },
];

export const expertise: Service[] = [
  /* ================================================================ */
  /* Business Digitalization                                           */
  /* ================================================================ */
  {
    slug: "crm-hrm-erp-systems",
    label: "CRM, HRM & ERP Systems",
    group: "Business Digitalization",
    icon: "calendar",
    tagline: "Streamline your business processes",
    title: "CRM, HRM & ERP Development",
    description:
      "Custom CRM, HRM and ERP development — business systems that unify sales, people, finance and operations around the way your company actually works.",
    subtitle:
      "Stop running your business on spreadsheets and disconnected tools. We build and customise CRM, HRM and ERP systems that bring sales, people, finance and operations together in one place.",
    visual: "board",
    badges: ["One source of truth", "Automated workflows"],
    stats: [
      { value: "−40%", label: "Time spent on manual admin" },
      { value: "1", label: "Source of truth for the business" },
      { value: "120+", label: "Projects delivered" },
    ],
    capabilities: [
      { icon: "users", title: "Custom CRM", text: "Pipelines, contacts, quotes and customer service tailored to your sales process." },
      { icon: "user", title: "HRM & HRIS", text: "Recruitment, onboarding, leave, payroll integration and performance reviews." },
      { icon: "chart", title: "ERP systems", text: "Finance, inventory, procurement and production in one integrated platform." },
      { icon: "network", title: "Integrations", text: "Connect accounting, e-commerce, email and the tools you already use." },
      { icon: "pulse", title: "Workflow automation", text: "Approvals, notifications and repetitive tasks handled automatically." },
      { icon: "box", title: "Platform customisation", text: "Extend Salesforce, Dynamics 365, Odoo or SAP to fit your needs." },
    ],
    challenges: [
      { problem: "Data lives in spreadsheets nobody trusts.", solution: "One central system with clean, validated data everyone shares." },
      { problem: "Off-the-shelf tools force awkward workarounds.", solution: "Software shaped around your processes — or packaged tools customised properly." },
      { problem: "Managers can't see what's happening in real time.", solution: "Live dashboards for sales, people and operations." },
    ],
    stack: [
      { group: "Platforms", items: ["Salesforce", "Dynamics 365", "Odoo", "SAP Business One", "HubSpot"] },
      { group: "Integrations", items: ["QuickBooks", "Xero", "Microsoft 365", "Slack", "Zapier"] },
      { group: "Custom build", items: ["React", ".NET", "Node.js", "PostgreSQL", "Azure"] },
    ],
    process: [
      { title: "Process mapping", text: "We map how work really flows today and where time and data are lost." },
      { title: "Build or buy", text: "An honest recommendation: custom, customised platform, or a hybrid." },
      { title: "Phased rollout", text: "Launch module by module, migrating data and training teams as we go." },
      { title: "Adopt & improve", text: "Support, training and continuous improvements based on real usage." },
    ],
    reasons: [
      { title: "Business-first", text: "We start from your processes, not from a product we resell." },
      { title: "Clean data migration", text: "Your historical data moved accurately and safely." },
      { title: "Adoption focus", text: "Simple UX and training so people actually use it." },
      { title: "Long-term support", text: "We evolve the system as your business grows." },
    ],
    faq: [
      { q: "Should we build a custom ERP or customise an existing one?", a: "If a platform like Odoo or Dynamics covers 80% of your needs, customising it is usually faster and cheaper. Custom makes sense when your processes are unique or a competitive advantage." },
      { q: "Can you migrate data from our current tools?", a: "Yes — from spreadsheets, legacy systems and other platforms, with validation and test runs before go-live." },
      { q: "How long does an implementation take?", a: "A focused CRM can go live in 6–10 weeks. Full ERP projects are phased over several months so value arrives early." },
      { q: "Do you provide training?", a: "Yes — role-based training, documentation and support for your teams." },
    ],
  },
  {
    slug: "legacy-software-modernization",
    label: "Legacy Software Modernization",
    group: "Business Digitalization",
    icon: "code",
    tagline: "Re-engineering, redesign and migration",
    title: "Legacy Software Modernization",
    description:
      "Legacy software modernization — re-engineer, redesign and migrate ageing systems to modern, cloud-ready architecture without disrupting the business.",
    subtitle:
      "Your legacy system runs the business — and holds it back. We re-engineer, redesign and migrate ageing software to modern, secure, cloud-ready technology, step by step and without downtime.",
    visual: "web",
    badges: ["Zero-downtime", "Cloud-ready"],
    stats: [
      { value: "−50%", label: "Typical maintenance cost reduction" },
      { value: "0", label: "Downtime migrations target" },
      { value: "3×", label: "Faster feature delivery afterwards" },
    ],
    capabilities: [
      { icon: "doc", title: "Code & architecture audit", text: "Understand what you have, what's risky and what's worth keeping." },
      { icon: "code", title: "Re-engineering", text: "Refactor or rewrite modules in modern languages and frameworks." },
      { icon: "cloud", title: "Cloud migration", text: "Rehost, replatform or re-architect for AWS, Azure or Google Cloud." },
      { icon: "network", title: "Monolith to microservices", text: "Break apart monoliths gradually with the strangler-fig pattern." },
      { icon: "pen", title: "UI/UX redesign", text: "Replace dated interfaces with modern, responsive web apps." },
      { icon: "database", title: "Data migration", text: "Move databases safely with validation and rollback plans." },
    ],
    challenges: [
      { problem: "Nobody wants to touch the old code — the experts have left.", solution: "Reverse-engineering and documentation that make the system understandable again." },
      { problem: "A big-bang rewrite feels too risky.", solution: "Incremental modernisation that replaces parts while the system keeps running." },
      { problem: "Old tech can't integrate with modern tools.", solution: "An API layer that opens the system up while it's modernised." },
    ],
    stack: [
      { group: "From", items: ["COBOL", "Delphi", "VB6", "AngularJS", ".NET Framework", "Java EE"] },
      { group: "To", items: [".NET 8", "Java 21", "React", "Next.js", "Node.js"] },
      { group: "Cloud", items: ["AWS", "Azure", "Docker", "Kubernetes", "Terraform"] },
    ],
    process: [
      { title: "Assess", text: "Audit code, architecture, data and dependencies to find risks and quick wins." },
      { title: "Strategy", text: "Choose the right path per component: retain, rehost, refactor or rebuild." },
      { title: "Modernise in slices", text: "Replace one piece at a time behind stable interfaces, with tests as a safety net." },
      { title: "Cut over & optimise", text: "Switch traffic gradually, decommission the old parts and tune performance." },
    ],
    reasons: [
      { title: "Low-risk approach", text: "Incremental delivery means the business never stops." },
      { title: "Legacy fluency", text: "Engineers comfortable with old and new tech alike." },
      { title: "Test safety nets", text: "Automated tests capture today's behaviour before we change it." },
      { title: "Clear ROI", text: "We prioritise the changes that cut cost and risk first." },
    ],
    faq: [
      { q: "Rewrite or refactor?", a: "Rarely a full rewrite. Most systems are best modernised incrementally, replacing the riskiest or most valuable parts first." },
      { q: "Can you work with undocumented code?", a: "Yes. We reverse-engineer behaviour, add tests and document as we go." },
      { q: "Will our users notice the change?", a: "Only for the better. We migrate gradually and keep data and workflows consistent." },
      { q: "How long does modernisation take?", a: "It depends on size, but you'll see the first modernised component in production within a few months." },
    ],
  },
  {
    slug: "infrastructure-services",
    label: "Infrastructure Services",
    group: "Business Digitalization",
    icon: "cloud",
    tagline: "Servers, cloud and IT optimization",
    title: "IT Infrastructure Services",
    description:
      "IT infrastructure services — cloud and on-premise servers, networks, security and cost optimisation designed, built and run by certified engineers.",
    subtitle:
      "Fast, secure and cost-efficient infrastructure that just works. We design, migrate and optimise your servers, cloud and networks — so your team can stop firefighting and focus on the business.",
    visual: "web",
    badges: ["99.9% uptime", "−30% IT spend"],
    stats: [
      { value: "99.9%", label: "Uptime we design for" },
      { value: "−30%", label: "Typical infrastructure cost saving" },
      { value: "24/7", label: "Monitoring available" },
    ],
    capabilities: [
      { icon: "cloud", title: "Cloud architecture", text: "Well-architected AWS, Azure and Google Cloud environments." },
      { icon: "warehouse", title: "Servers & data centres", text: "On-premise and hybrid setups, virtualisation and storage." },
      { icon: "network", title: "Networks & connectivity", text: "Secure networks, VPNs and multi-site connectivity." },
      { icon: "shield", title: "Security & backup", text: "Firewalls, identity, backups and disaster recovery that's actually tested." },
      { icon: "chart", title: "Cost optimisation", text: "Right-sizing, licensing reviews and reserved capacity." },
      { icon: "code", title: "Infrastructure as code", text: "Repeatable, documented environments with Terraform." },
    ],
    challenges: [
      { problem: "Cloud bills keep growing with no clear reason.", solution: "Cost visibility, right-sizing and governance that cut waste." },
      { problem: "Nobody is sure the backups would actually work.", solution: "Tested backup and disaster recovery with clear recovery targets." },
      { problem: "Outages are discovered by customers first.", solution: "Monitoring and alerting that catch issues before users notice." },
    ],
    stack: [
      { group: "Cloud", items: ["AWS", "Azure", "Google Cloud", "Cloudflare"] },
      { group: "Infrastructure", items: ["VMware", "Hyper-V", "Linux", "Windows Server", "Terraform"] },
      { group: "Security & monitoring", items: ["Microsoft Entra ID", "Fortinet", "Veeam", "Datadog", "Grafana"] },
    ],
    process: [
      { title: "Assess", text: "Inventory your infrastructure, risks, performance and spend." },
      { title: "Design", text: "A target architecture balancing reliability, security and cost." },
      { title: "Migrate & build", text: "Implement changes in planned windows with rollback plans." },
      { title: "Run & optimise", text: "Ongoing monitoring, patching and cost reviews." },
    ],
    reasons: [
      { title: "Certified engineers", text: "AWS, Azure, Microsoft and Cisco certified specialists." },
      { title: "Vendor neutral", text: "We recommend what fits, not what pays a commission." },
      { title: "Documented everything", text: "Diagrams, runbooks and code you own." },
      { title: "Savings that pay for us", text: "Optimisation often covers the engagement." },
    ],
    faq: [
      { q: "Do you support hybrid environments?", a: "Yes — on-premise, private and public cloud, and the connections between them." },
      { q: "Can you migrate us to the cloud?", a: "Yes, with a phased plan, testing and minimal downtime." },
      { q: "Do you offer ongoing management?", a: "Yes, through our Managed IT Services with monitoring, patching and support." },
      { q: "How quickly can you cut our cloud costs?", a: "Most clients see savings within the first month after an assessment." },
    ],
  },
  {
    slug: "managed-it-services",
    label: "Managed IT Services",
    group: "Business Digitalization",
    icon: "users",
    tagline: "On-demand services and full IT coverage",
    title: "Managed IT Services",
    description:
      "Managed IT services — helpdesk, monitoring, security, patching and IT management on demand or as full coverage, for a predictable monthly fee.",
    subtitle:
      "Your IT department, without the overhead. Choose on-demand support or full coverage — helpdesk, monitoring, security, patching and strategic IT management for a predictable monthly fee.",
    visual: "board",
    badges: ["24/7 helpdesk", "Predictable cost"],
    stats: [
      { value: "<15 min", label: "Response time for critical issues" },
      { value: "24/7", label: "Monitoring and support" },
      { value: "Fixed", label: "Predictable monthly fee" },
    ],
    capabilities: [
      { icon: "help", title: "Helpdesk & support", text: "Friendly, fast support for your staff by chat, email and phone." },
      { icon: "pulse", title: "Monitoring & maintenance", text: "Proactive monitoring, patching and updates." },
      { icon: "shield", title: "Managed security", text: "Endpoint protection, threat detection and security awareness training." },
      { icon: "cloud", title: "Cloud & Microsoft 365", text: "User management, licensing and cloud administration." },
      { icon: "phone", title: "Device management", text: "Laptops and phones set up, secured and tracked." },
      { icon: "target", title: "vCIO & IT strategy", text: "Regular reviews and an IT roadmap aligned with your goals." },
    ],
    challenges: [
      { problem: "IT problems eat into everyone's productive time.", solution: "A responsive helpdesk that fixes issues quickly." },
      { problem: "Hiring a full IT team is too expensive.", solution: "Full IT coverage for a predictable monthly fee." },
      { problem: "Security feels like an afterthought.", solution: "Managed security with monitoring, policies and training." },
    ],
    stack: [
      { group: "Productivity", items: ["Microsoft 365", "Google Workspace", "Slack", "Zoom"] },
      { group: "Management", items: ["Intune", "Jamf", "NinjaOne", "ConnectWise"] },
      { group: "Security", items: ["Microsoft Defender", "CrowdStrike", "Okta", "KnowBe4"] },
    ],
    process: [
      { title: "Onboard", text: "Audit your devices, accounts, systems and risks." },
      { title: "Stabilise", text: "Fix urgent issues, standardise setups and close security gaps." },
      { title: "Support", text: "Helpdesk, monitoring and maintenance under clear SLAs." },
      { title: "Improve", text: "Quarterly reviews and a roadmap for continuous improvement." },
    ],
    reasons: [
      { title: "Clear SLAs", text: "Response and resolution times you can count on." },
      { title: "Flexible plans", text: "On-demand hours or full coverage." },
      { title: "Security included", text: "Protection built into every plan." },
      { title: "Human support", text: "People who know your setup by name." },
    ],
    faq: [
      { q: "What's the difference between on-demand and full coverage?", a: "On-demand gives you a bank of support hours. Full coverage includes unlimited support, monitoring and management for a fixed fee per user or device." },
      { q: "Can you work alongside our internal IT person?", a: "Yes — co-managed IT is common. We handle the routine and specialist work so they can focus on priorities." },
      { q: "Do you support remote teams?", a: "Yes. We manage devices and support staff wherever they work." },
      { q: "How quickly can you take over?", a: "Onboarding typically takes 2–4 weeks depending on your environment." },
    ],
  },

  /* ================================================================ */
  /* Startup Development                                               */
  /* ================================================================ */
  {
    slug: "discovery-phase",
    label: "Discovery Phase",
    group: "Startup Development",
    icon: "doc",
    tagline: "SRS, UX prototype, SWOT analysis",
    title: "Discovery Phase for Startups",
    description:
      "A startup discovery phase — SRS, UX prototype, SWOT and market analysis, architecture and an accurate estimate before you invest in development.",
    subtitle:
      "Before you spend your runway, make sure you're building the right thing. In 3–6 weeks we turn your idea into a software requirements spec, a clickable UX prototype, a SWOT analysis and a reliable plan.",
    visual: "board",
    badges: ["SRS + prototype", "Investor-ready"],
    stats: [
      { value: "3–6 wks", label: "Typical discovery length" },
      { value: "±10%", label: "Estimate accuracy afterwards" },
      { value: "100%", label: "Of the outputs are yours" },
    ],
    capabilities: [
      { icon: "doc", title: "SRS document", text: "Clear functional and non-functional requirements your team can build from." },
      { icon: "pen", title: "UX prototype", text: "A clickable prototype to test with users and show investors." },
      { icon: "target", title: "SWOT & market analysis", text: "Competitors, opportunities and risks, laid out honestly." },
      { icon: "map", title: "MVP scope & roadmap", text: "What to build first, what to cut, and what comes next." },
      { icon: "network", title: "Architecture & tech stack", text: "The right technology for your budget, scale and team." },
      { icon: "calendar", title: "Estimate & budget", text: "Timeline, team and cost — broken down feature by feature." },
    ],
    challenges: [
      { problem: "Founders jump into code and rebuild half of it later.", solution: "Validated scope and UX before a single line of production code." },
      { problem: "Development quotes vary wildly and feel like guesses.", solution: "An estimate based on detailed requirements, not assumptions." },
      { problem: "Investors want more than a pitch deck.", solution: "A prototype, roadmap and plan that show you've done the work." },
    ],
    stack: [
      { group: "Workshops", items: ["Lean Canvas", "SWOT", "Story Mapping", "Jobs-to-be-Done"] },
      { group: "Design", items: ["Figma", "FigJam", "Maze"] },
      { group: "Documentation", items: ["SRS (IEEE 830)", "C4 diagrams", "Jira", "Notion"] },
    ],
    process: [
      { title: "Kick-off", text: "Align on your vision, users, business model and constraints." },
      { title: "Research", text: "Market, competitor and user research, summarised in a SWOT." },
      { title: "Define & design", text: "Requirements, user flows and a clickable prototype." },
      { title: "Plan", text: "Architecture, estimate and roadmap — ready to build or fundraise." },
    ],
    reasons: [
      { title: "Startup experience", text: "We've helped dozens of founders go from idea to launch." },
      { title: "Honest advice", text: "We'll challenge assumptions that could sink the product." },
      { title: "Fixed price", text: "A clear cost and timeline for discovery itself." },
      { title: "No lock-in", text: "Take the outputs to any team you like." },
    ],
    faq: [
      { q: "Do I need a discovery phase for a small MVP?", a: "Even small MVPs benefit — a few weeks of discovery usually saves far more in avoided rework." },
      { q: "What do I get at the end?", a: "An SRS, clickable UX prototype, SWOT and market analysis, MVP scope, architecture, estimate and roadmap." },
      { q: "Can I use the results to raise funding?", a: "Yes — many founders use the prototype and plan in investor meetings." },
      { q: "How much does discovery cost?", a: "It's a fixed-price engagement based on product complexity. We'll quote after a free intro call." },
    ],
  },
  {
    slug: "poc-mvp-development",
    label: "PoC / MVP Development",
    group: "Startup Development",
    icon: "sparkle",
    tagline: "Reduce time-to-market with an MVP",
    title: "PoC & MVP Development",
    description:
      "PoC and MVP development for startups — prove your technology and launch a lean product fast, then iterate with real user feedback.",
    subtitle:
      "Get to market before your runway runs out. We build proofs of concept that de-risk your technology and lean MVPs that real users can try — in weeks, not years — ready to iterate and scale.",
    visual: "mobile",
    badges: ["Launch in 12 wks", "Built to scale"],
    stats: [
      { value: "8–14 wks", label: "Typical MVP timeline" },
      { value: "2–4 wks", label: "Typical PoC timeline" },
      { value: "Weekly", label: "Demos of working software" },
    ],
    capabilities: [
      { icon: "target", title: "Proof of concept", text: "Validate that the core technology or AI idea actually works." },
      { icon: "rocket", title: "MVP development", text: "A focused product with the features users need on day one." },
      { icon: "phone", title: "Web & mobile MVPs", text: "Launch on web, iOS and Android with shared code where it helps." },
      { icon: "chart", title: "Analytics from day one", text: "Track activation, retention and the metrics investors ask about." },
      { icon: "sparkle", title: "AI-powered MVPs", text: "Use modern AI to ship features that used to take months." },
      { icon: "pulse", title: "Iterate & scale", text: "Fast iterations after launch, with architecture that grows with you." },
    ],
    challenges: [
      { problem: "The MVP keeps growing and never launches.", solution: "Ruthless prioritisation and fixed scope for a fast first release." },
      { problem: "Cheap MVPs have to be thrown away later.", solution: "Lean but clean architecture you can build on." },
      { problem: "You don't know which features users actually want.", solution: "Analytics and feedback loops that guide every iteration." },
    ],
    stack: [
      { group: "Web & mobile", items: ["Next.js", "React Native", "Flutter", "TypeScript"] },
      { group: "Back end", items: ["Node.js", "Python", "Supabase", "Firebase", "PostgreSQL"] },
      { group: "Growth & AI", items: ["PostHog", "Mixpanel", "Stripe", "OpenAI", "Vercel"] },
    ],
    process: [
      { title: "Scope", text: "Agree on the smallest product that proves your idea." },
      { title: "Design", text: "Quick UX and UI so the MVP looks credible from day one." },
      { title: "Build", text: "Weekly sprints and demos so you see progress constantly." },
      { title: "Launch & learn", text: "Go live, measure, and plan the next iteration with real data." },
    ],
    reasons: [
      { title: "Speed with quality", text: "Fast delivery without throwaway code." },
      { title: "Product thinking", text: "We help decide what not to build." },
      { title: "Startup-friendly terms", text: "Flexible engagement models for early-stage budgets." },
      { title: "Beyond launch", text: "The same team can scale the product with you." },
    ],
    faq: [
      { q: "What's the difference between a PoC and an MVP?", a: "A PoC proves something can be built, usually internally. An MVP is a real product that real users can use and pay for." },
      { q: "How much does an MVP cost?", a: "It depends on scope. After a short discovery we give a fixed or capped estimate broken down by feature." },
      { q: "Will the MVP scale if it takes off?", a: "Yes. We use proven, scalable technology and keep the architecture clean so you can grow without a rewrite." },
      { q: "Can you help after launch?", a: "Yes — iterations, growth features, scaling and eventually helping you hire your own team." },
    ],
  },
  {
    slug: "product-design",
    label: "Product Design",
    group: "Startup Development",
    icon: "pen",
    tagline: "Distinctive UI/UX for mobile and web",
    title: "Product Design for Startups",
    description:
      "Product design for startups — distinctive UI/UX, branding and design systems for mobile and web products that stand out and convert.",
    subtitle:
      "Stand out in a crowded market. We design distinctive, conversion-focused products for mobile and web — from brand identity and UX flows to polished UI and a design system that scales with you.",
    visual: "board",
    badges: ["Brand + UI/UX", "Design system"],
    stats: [
      { value: "2 wks", label: "To your first clickable prototype" },
      { value: "+32%", label: "Average conversion uplift" },
      { value: "1", label: "Design system for every screen" },
    ],
    capabilities: [
      { icon: "star", title: "Brand identity", text: "Name support, logo, colours and a voice that fits your audience." },
      { icon: "map", title: "UX strategy", text: "User journeys and flows that make your value obvious fast." },
      { icon: "pen", title: "UI design", text: "Distinctive, polished interfaces for web, iOS and Android." },
      { icon: "target", title: "Prototyping & testing", text: "Clickable prototypes tested with real users." },
      { icon: "box", title: "Design systems", text: "Reusable components that keep the product consistent as it grows." },
      { icon: "globe", title: "Landing pages", text: "High-converting marketing sites for launches and fundraising." },
    ],
    challenges: [
      { problem: "Your product looks like every other startup's.", solution: "A distinctive visual identity built on what makes you different." },
      { problem: "Users sign up but never reach the 'aha' moment.", solution: "Onboarding and UX flows designed around activation." },
      { problem: "Design slows down as the team grows.", solution: "A design system that lets everyone move fast and stay consistent." },
    ],
    stack: [
      { group: "Design", items: ["Figma", "FigJam", "Adobe CC", "Spline", "Rive"] },
      { group: "Prototyping", items: ["Figma Prototypes", "ProtoPie", "Framer"] },
      { group: "Research", items: ["Maze", "Hotjar", "PostHog", "Lookback"] },
    ],
    process: [
      { title: "Understand", text: "Your users, market, competitors and what success looks like." },
      { title: "Explore", text: "Moodboards, concepts and flows to find the right direction." },
      { title: "Design", text: "High-fidelity UI and prototypes, refined with your feedback." },
      { title: "Test & systemise", text: "User tests, then a design system and developer handoff." },
    ],
    reasons: [
      { title: "Startup-savvy", text: "Design that serves growth metrics, not just looks." },
      { title: "Built to be built", text: "Designers who work daily with engineers." },
      { title: "Fast iterations", text: "Weekly design reviews keep momentum high." },
      { title: "Consistent brand", text: "From pitch deck to product, one visual language." },
    ],
    faq: [
      { q: "Can you design without building?", a: "Yes — design-only engagements are common, with developer-ready handoff for any team." },
      { q: "Do you design branding too?", a: "Yes — logo, colour, typography and brand guidelines alongside the product." },
      { q: "How many design revisions are included?", a: "We work iteratively with weekly reviews, so feedback is built into the process rather than limited rounds." },
      { q: "What files will we get?", a: "Figma files, prototypes, a design system, assets and brand guidelines — all yours." },
    ],
  },
  {
    slug: "cto-as-a-service",
    label: "CTO as a Service",
    group: "Startup Development",
    icon: "user",
    tagline: "Technical leadership for startups",
    title: "CTO as a Service",
    description:
      "CTO as a service — fractional technical leadership for startups: tech strategy, architecture, hiring, vendor oversight and investor due diligence.",
    subtitle:
      "Get senior technical leadership without a full-time CTO salary. Our fractional CTOs shape your tech strategy and architecture, lead your developers, help you hire and get you ready for investor due diligence.",
    visual: "board",
    badges: ["Fractional CTO", "Investor-ready"],
    stats: [
      { value: "15+ yrs", label: "Average CTO experience" },
      { value: "1–3 days", label: "Per week, flexible" },
      { value: "Week 1", label: "First recommendations delivered" },
    ],
    capabilities: [
      { icon: "target", title: "Tech strategy", text: "A technology roadmap aligned with your product and fundraising plans." },
      { icon: "network", title: "Architecture", text: "Decisions on stack, infrastructure and scalability you won't regret." },
      { icon: "users", title: "Team building", text: "Hiring plans, interviews and onboarding for your first engineers." },
      { icon: "briefcase", title: "Vendor oversight", text: "Independent review of agencies and freelancers you work with." },
      { icon: "doc", title: "Due diligence prep", text: "Get your code, security and processes ready for investors." },
      { icon: "shield", title: "Security & compliance", text: "The right controls for your stage, from GDPR to SOC 2." },
    ],
    challenges: [
      { problem: "Non-technical founders struggle to judge technical decisions.", solution: "An experienced CTO who explains trade-offs in plain language." },
      { problem: "Your agency's work is hard to evaluate.", solution: "Independent code reviews and delivery oversight." },
      { problem: "Investors ask tough technical questions.", solution: "A credible tech story and due-diligence-ready documentation." },
    ],
    stack: [
      { group: "Leadership", items: ["Tech roadmaps", "OKRs", "Hiring plans", "Engineering metrics"] },
      { group: "Architecture", items: ["AWS", "Azure", "GCP", "Microservices", "Serverless"] },
      { group: "Compliance", items: ["GDPR", "SOC 2", "ISO 27001", "HIPAA"] },
    ],
    process: [
      { title: "Assess", text: "Review your product, code, team, vendors and roadmap." },
      { title: "Prioritise", text: "A clear plan for the next 90 days and beyond." },
      { title: "Lead", text: "Regular involvement in decisions, planning, reviews and hiring." },
      { title: "Hand over", text: "Help you hire a full-time CTO when the time is right." },
    ],
    reasons: [
      { title: "Seasoned leaders", text: "CTOs who've scaled products and teams before." },
      { title: "Flexible commitment", text: "Pay only for the time you need." },
      { title: "Independent view", text: "No incentive to oversell development work." },
      { title: "Plain-language advice", text: "Technical decisions made understandable." },
    ],
    faq: [
      { q: "How much time does a fractional CTO spend with us?", a: "Typically 1–3 days per week, adjusted as your needs change." },
      { q: "Can the CTO manage our existing developers or agency?", a: "Yes — leading in-house developers and overseeing agencies are core parts of the role." },
      { q: "Will you help us hire a permanent CTO?", a: "Yes. We can define the role, interview candidates and ensure a smooth handover." },
      { q: "Can you help with investor due diligence?", a: "Yes — we prepare documentation, fix red flags and join technical calls with investors." },
    ],
  },

  /* ================================================================ */
  /* Tech Experts for Hire                                             */
  /* ================================================================ */
  {
    slug: "hire-react-js-developers",
    label: "Hire React JS Developers",
    group: "Tech Experts for Hire",
    icon: "code",
    tagline: "Stable, scalable front-end solutions",
    title: "Hire React JS Developers",
    description:
      "Hire vetted React JS developers — senior engineers for stable, scalable front ends with React, Next.js and TypeScript, ready to join your team in days.",
    subtitle:
      "Add senior React developers to your team in days. Our vetted engineers build stable, scalable front ends with React, Next.js and TypeScript — and slot straight into your workflow.",
    visual: "web",
    badges: ["Vetted seniors", "Start in days"],
    stats: hireStats,
    capabilities: [
      { icon: "globe", title: "Web applications", text: "Complex SPAs, dashboards and SaaS front ends." },
      { icon: "rocket", title: "Next.js & SSR", text: "Fast, SEO-friendly sites with server rendering." },
      { icon: "box", title: "Component libraries", text: "Design systems with Storybook and solid tests." },
      { icon: "pulse", title: "Performance tuning", text: "Faster renders, smaller bundles, better Core Web Vitals." },
      { icon: "code", title: "Migrations", text: "Move from class components, Angular or jQuery to modern React." },
      { icon: "phone", title: "React Native", text: "Mobile apps that share logic with your web app." },
    ],
    challenges: [
      { problem: "Hiring good React developers takes months.", solution: "Matched, vetted profiles in 48 hours." },
      { problem: "Freelancers come and go mid-project.", solution: "Stable, long-term developers backed by a team." },
      { problem: "Front-end code gets messy as features pile up.", solution: "Seniors who bring structure, typing and tests." },
    ],
    stack: [
      { group: "Core", items: ["React", "Next.js", "TypeScript", "Redux Toolkit", "TanStack Query"] },
      { group: "Styling & UI", items: ["Tailwind CSS", "MUI", "Storybook", "Framer Motion"] },
      { group: "Testing", items: ["Jest", "Vitest", "Testing Library", "Playwright"] },
    ],
    process: hireProcess,
    reasons: hireReasons,
    faq: [
      { q: "How quickly can a React developer start?", a: "Usually within 1–2 weeks of you approving a candidate, sometimes sooner." },
      { q: "Can I interview the developers?", a: "Yes. You interview and approve everyone before they join." },
      { q: "Do your developers know TypeScript and Next.js?", a: "Yes — they're standard requirements for our React developers." },
      { q: "Can I hire a whole front-end team?", a: "Yes — from one developer to a full team with a tech lead and QA." },
    ],
  },
  {
    slug: "hire-dotnet-developers",
    label: "Hire .NET Developers",
    group: "Tech Experts for Hire",
    icon: "box",
    tagline: "Mobile, web and desktop applications",
    title: "Hire .NET Developers",
    description:
      "Hire vetted .NET developers — C# and ASP.NET Core experts for web, mobile, desktop and cloud applications on Azure, ready to join your team.",
    subtitle:
      "Hire experienced .NET developers who build robust web, mobile and desktop applications in C# and ASP.NET Core — from new cloud-native systems on Azure to modernising legacy .NET Framework apps.",
    visual: "web",
    badges: ["C# experts", "Azure certified"],
    stats: hireStats,
    capabilities: [
      { icon: "globe", title: "Web apps & APIs", text: "ASP.NET Core web apps and high-performance REST and gRPC APIs." },
      { icon: "cloud", title: "Azure cloud", text: "Cloud-native apps with Azure Functions, App Service and AKS." },
      { icon: "phone", title: ".NET MAUI mobile", text: "Cross-platform mobile and desktop apps from one C# codebase." },
      { icon: "warehouse", title: "Desktop applications", text: "WPF and WinForms apps for Windows-based businesses." },
      { icon: "code", title: "Framework migration", text: "Move from .NET Framework to modern .NET safely." },
      { icon: "database", title: "Enterprise integrations", text: "SQL Server, Dynamics, SharePoint and line-of-business systems." },
    ],
    challenges: [
      { problem: "Senior .NET developers are hard to find and keep.", solution: "Vetted, long-term engineers ready in days." },
      { problem: "Your app is stuck on old .NET Framework.", solution: "Developers experienced in step-by-step migration." },
      { problem: "Azure costs and complexity keep rising.", solution: "Azure-certified engineers who build efficiently." },
    ],
    stack: [
      { group: "Core", items: ["C#", ".NET 8", "ASP.NET Core", "Entity Framework", "Blazor"] },
      { group: "Cloud & data", items: ["Azure", "SQL Server", "Cosmos DB", "Azure DevOps"] },
      { group: "Apps", items: [".NET MAUI", "WPF", "WinForms", "SignalR"] },
    ],
    process: hireProcess,
    reasons: hireReasons,
    faq: [
      { q: "Do your .NET developers work with legacy code?", a: "Yes — many specialise in modernising .NET Framework, WebForms and WCF applications." },
      { q: "Are your developers Azure certified?", a: "Many are, and we can match you with certified engineers when Azure is central to your project." },
      { q: "Can they build mobile apps too?", a: "Yes, with .NET MAUI, or we can pair them with Flutter or native mobile developers." },
      { q: "What engagement models do you offer?", a: "Individual developers, dedicated teams or project-based delivery." },
    ],
  },
  {
    slug: "hire-flutter-developers",
    label: "Hire Flutter Developers",
    group: "Tech Experts for Hire",
    icon: "phone",
    tagline: "Cost-effective cross-platform approach",
    title: "Hire Flutter Developers",
    description:
      "Hire vetted Flutter developers — Dart experts who build beautiful iOS, Android, web and desktop apps from one codebase, cost-effectively.",
    subtitle:
      "Ship to iOS and Android with one team. Hire experienced Flutter developers who build beautiful, fast cross-platform apps in Dart — a cost-effective way to reach every user.",
    visual: "mobile",
    badges: ["iOS + Android", "Production Flutter"],
    stats: hireStats,
    capabilities: [
      { icon: "phone", title: "Cross-platform apps", text: "iOS and Android from one Dart codebase." },
      { icon: "pen", title: "Custom UI & animation", text: "Pixel-perfect, brand-led interfaces at 60–120 fps." },
      { icon: "code", title: "Native integrations", text: "Platform channels for any native SDK or hardware." },
      { icon: "database", title: "Offline & state management", text: "Robust architecture with Riverpod or Bloc." },
      { icon: "globe", title: "Web & desktop", text: "Extend the same app to web, Windows and macOS." },
      { icon: "rocket", title: "Store releases", text: "CI/CD pipelines and App Store / Google Play publishing." },
    ],
    challenges: [
      { problem: "Two native teams double your mobile budget.", solution: "One Flutter team delivering both platforms." },
      { problem: "Few developers have real production Flutter experience.", solution: "Engineers who've shipped and maintained live apps." },
      { problem: "Cross-platform apps can feel non-native.", solution: "Developers who respect each platform's conventions." },
    ],
    stack: [
      { group: "Core", items: ["Flutter", "Dart", "Riverpod", "Bloc", "GoRouter"] },
      { group: "Back end", items: ["Firebase", "Supabase", "REST", "GraphQL"] },
      { group: "Tooling", items: ["Codemagic", "Fastlane", "Sentry", "Flutter tests"] },
    ],
    process: hireProcess,
    reasons: hireReasons,
    faq: [
      { q: "Is Flutter a good choice for my app?", a: "For most business, consumer and MVP apps, yes. Our developers will tell you if a native approach suits a specific feature better." },
      { q: "Can your Flutter developers write native code?", a: "Yes — they write Swift and Kotlin platform channels when needed." },
      { q: "Can they take over an existing Flutter app?", a: "Yes. They start with a code review and get productive quickly." },
      { q: "Do you provide designers too?", a: "Yes, we can add UI/UX designers and QA to your team." },
    ],
  },
  {
    slug: "hire-nodejs-developers",
    label: "Hire Node.js Developers",
    group: "Tech Experts for Hire",
    icon: "database",
    tagline: "Solid back-ends for web and mobile",
    title: "Hire Node.js Developers",
    description:
      "Hire vetted Node.js developers — back-end engineers who build fast, scalable APIs, real-time features and microservices for web and mobile apps.",
    subtitle:
      "Hire Node.js developers who build solid, scalable back ends — fast APIs, real-time features and microservices in TypeScript — powering your web and mobile apps.",
    visual: "web",
    badges: ["TypeScript", "Scalable APIs"],
    stats: hireStats,
    capabilities: [
      { icon: "code", title: "REST & GraphQL APIs", text: "Well-documented APIs for web, mobile and partners." },
      { icon: "chat", title: "Real-time features", text: "Chat, notifications and live updates with WebSockets." },
      { icon: "network", title: "Microservices", text: "Event-driven services with queues and message brokers." },
      { icon: "cloud", title: "Serverless", text: "AWS Lambda and edge functions that scale to zero." },
      { icon: "database", title: "Databases", text: "PostgreSQL, MongoDB and Redis modelled for performance." },
      { icon: "card", title: "Integrations", text: "Payments, auth, CRMs and third-party APIs." },
    ],
    challenges: [
      { problem: "Your API slows down as users grow.", solution: "Engineers who profile, cache and scale properly." },
      { problem: "Back-end code lacks structure and tests.", solution: "Typed, tested, well-architected services with NestJS." },
      { problem: "Finding full-stack JavaScript talent is slow.", solution: "Vetted Node.js developers ready in days." },
    ],
    stack: [
      { group: "Core", items: ["Node.js", "TypeScript", "NestJS", "Express", "Fastify"] },
      { group: "Data", items: ["PostgreSQL", "MongoDB", "Redis", "Prisma", "Kafka"] },
      { group: "Cloud", items: ["AWS", "Docker", "Kubernetes", "Serverless", "GitHub Actions"] },
    ],
    process: hireProcess,
    reasons: hireReasons,
    faq: [
      { q: "Do your Node.js developers use TypeScript?", a: "Yes — TypeScript is our default for all Node.js work." },
      { q: "Can they work full-stack?", a: "Many are full-stack with React or Next.js. Let us know and we'll match accordingly." },
      { q: "Can they handle DevOps tasks?", a: "Yes — Docker, CI/CD and cloud deployment are part of their everyday work." },
      { q: "How do you ensure code quality?", a: "Code reviews, automated tests and optional oversight from a senior tech lead." },
    ],
  },
];

export const expertiseCollection: Collection = {
  base: "/expertise",
  name: "Expertise",
  kind: "Software development expertise",
  pages: expertise,
  groups: ["Business Digitalization", "Startup Development", "Tech Experts for Hire"],
  theme: (s) => themeFor(groupColor[s.group] ?? "#5b1fa8"),
  copy: {
    capabilities: { eyebrow: "What we offer", title: (s) => (s.group === "Tech Experts for Hire" ? "What our developers build" : `Our ${s.label} expertise`) },
    stack: { eyebrow: "Skills & technology", title: "Tools and platforms we master", text: "The technologies, platforms and standards our experts use every day." },
    related: "Explore related expertise",
  },
};

export const expertiseBySlug = (slug: string) => expertise.find((s) => s.slug === slug);

/** other names the same page appears under (e.g. in the footer service catalogue) */
const aliases: Record<string, string[]> = {
  "crm-hrm-erp-systems": ["CRM Development", "ERP Software Development"],
  "infrastructure-services": ["IT Infrastructure"],
  "poc-mvp-development": ["MVP Development"],
  "hire-react-js-developers": ["Hire ReactJS Developers"],
  "hire-dotnet-developers": ["Hire .Net Developers"],
  "hire-flutter-developers": ["Hire Flutter App Developers"],
  "legacy-software-modernization": ["Application Modernization"],
};

/** label → URL, used by the Expertise mega menu and the footer */
export const expertisePageHrefs: Record<string, string> = Object.fromEntries(
  expertise.flatMap((s) => [s.label, ...(aliases[s.slug] ?? [])].map((label) => [label, `${expertiseCollection.base}/${s.slug}`])),
);
