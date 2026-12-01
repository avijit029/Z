/**
 * Blog content: categories and articles under /blog.
 * "Zinopha News" reuses the press releases from lib/company.ts.
 * Dates are PLACEHOLDER — set real publish dates before launch.
 */
import { pressReleases } from "./company";

export type BlogCategory = { slug: string; title: string; text: string; icon: string; color: string; intro: string };

export const blogCategories: BlogCategory[] = [
  { slug: "client-guides", title: "Client Guides", text: "Expert advice on digital business transformation", icon: "news", color: "#0a4bb5", intro: "Practical advice for leaders planning software, automation and digital transformation — what it costs, where to start and how to avoid expensive mistakes." },
  { slug: "zinopha-news", title: "Zinopha News", text: "Company news, product launches and milestones", icon: "sparkle", color: "#ff7a1a", intro: "Product launches, platform updates and milestones from the Zinopha team." },
  { slug: "logistics", title: "Logistics", text: "Insights on technology for connected logistics", icon: "truck", color: "#3a6be0", intro: "How warehouses, fleets and freight teams use software, IoT and data to move goods faster and cheaper." },
  { slug: "how-to", title: "How-to", text: "Step-by-step processes for business digitalization", icon: "help", color: "#5b1fa8", intro: "Step-by-step guides to planning and building apps, platforms and business systems." },
  { slug: "healthcare", title: "Healthcare", text: "Guides to building innovative HealthTech solutions", icon: "shield", color: "#0a7a7a", intro: "Guides to building secure, compliant and genuinely useful HealthTech products." },
  { slug: "fintech", title: "FinTech", text: "Digital solutions for financial services", icon: "card", color: "#6d0f87", intro: "Building trustworthy financial products — from onboarding and payments to open banking and compliance." },
];

export const blogCategoryBySlug = (slug: string) => blogCategories.find((c) => c.slug === slug);

export type Section = { heading: string; paragraphs: string[]; list?: string[] };

export type Article = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  /** PLACEHOLDER dates */
  date: string;
  minutes: number;
  takeaways: string[];
  sections: Section[];
  /** where readers should go next */
  cta: { label: string; href: string; text: string };
};

export const articles: Article[] = [
  /* ---------------- Client Guides ---------------- */
  {
    slug: "cost-of-developing-an-app",
    category: "client-guides",
    title: "How much does it cost to develop an app?",
    excerpt: "The factors that really drive app development cost — and how to get a reliable estimate before you commit your budget.",
    date: "2026-11-20",
    minutes: 8,
    takeaways: [
      "Scope, platforms and integrations drive cost far more than hourly rates.",
      "A short discovery phase turns a guess into an estimate you can budget against.",
      "Launching a focused MVP first is the most reliable way to control cost.",
    ],
    sections: [
      {
        heading: "Why every quote looks different",
        paragraphs: [
          "Ask five agencies to price the same app idea and you'll often get five very different numbers. That's rarely because some are cheating — it's because each one is guessing at a different version of your product.",
          "A one-line brief like \"an app like Uber for laundry\" can describe a three-month MVP or a two-year platform. Until the scope is written down, every estimate is an assumption.",
        ],
      },
      {
        heading: "The factors that drive cost",
        paragraphs: ["These are the variables that move the number most, roughly in order of impact:"],
        list: [
          "Features and complexity — every screen, role and rule adds design, build and testing time.",
          "Platforms — iOS, Android and web separately cost more than one cross-platform codebase.",
          "Integrations — payments, maps, CRMs and legacy systems often hide the most effort.",
          "Design depth — a custom, animated brand experience costs more than a clean standard UI.",
          "Compliance and security — healthcare, finance and enterprise apps need extra work and audits.",
          "Team location and seniority — rates vary, but senior teams usually finish faster.",
        ],
      },
      {
        heading: "Ballpark tiers to frame your budget",
        paragraphs: [
          "A simple MVP with a handful of screens and one platform typically takes 2–3 months. A mid-sized product with several user roles, payments and an admin panel usually lands at 4–6 months. Complex platforms with real-time features, many integrations or strict compliance often take 9 months or more.",
          "Multiply the timeline by the size of the team and you have a sensible first view of cost — then refine it with real requirements.",
        ],
      },
      {
        heading: "How to get an estimate you can trust",
        paragraphs: [
          "Invest a few weeks in a discovery phase: define users, features and priorities, produce a clickable prototype and agree on architecture. The estimate that follows is based on real requirements, not guesswork — and you can take it to any team.",
          "Then build a focused MVP, measure what users actually do, and spend the rest of the budget on what the data says matters.",
        ],
      },
    ],
    cta: { label: "Explore our Discovery Phase", href: "/expertise/discovery-phase", text: "Want a reliable estimate for your app? Start with a fixed-price discovery." },
  },
  {
    slug: "signs-your-business-has-outgrown-spreadsheets",
    category: "client-guides",
    title: "5 signs your business has outgrown spreadsheets",
    excerpt: "Spreadsheets are brilliant — until they quietly start costing you time, accuracy and growth. Here's how to tell.",
    date: "2026-11-06",
    minutes: 5,
    takeaways: [
      "Version chaos, manual copying and slow reports are early warning signs.",
      "The cost of spreadsheets shows up as errors, delays and risk — not on an invoice.",
      "You don't need a giant ERP — start with the process that hurts most.",
    ],
    sections: [
      {
        heading: "1. Nobody trusts which version is right",
        paragraphs: ["When files are named \"final_v3_REAL\" and decisions stall while people reconcile numbers, the spreadsheet has become a bottleneck rather than a tool."],
      },
      {
        heading: "2. People spend hours copying data between tools",
        paragraphs: ["Re-typing orders, invoices or timesheets from one system into another is slow and error-prone. If it happens every week, it's a prime candidate for automation."],
      },
      {
        heading: "3. Reports take days, not minutes",
        paragraphs: ["If the monthly report needs a person and a long weekend to assemble, leaders are making decisions on old information. Live dashboards change that."],
      },
      {
        heading: "4. Access and security are guesswork",
        paragraphs: ["Shared files get forwarded, downloaded and forgotten. Without permissions and audit trails, it's hard to know who has seen — or changed — sensitive data."],
      },
      {
        heading: "5. Growth makes everything slower",
        paragraphs: [
          "When hiring more people makes processes slower instead of faster, your tools aren't scaling with the business.",
          "The fix doesn't have to be a giant ERP. Start with the single process that hurts most, connect the tools you already use, and automate the hand-offs.",
        ],
      },
    ],
    cta: { label: "See CRM, HRM & ERP systems", href: "/expertise/crm-hrm-erp-systems", text: "Ready to move beyond spreadsheets? We'll help you pick the right first step." },
  },
  {
    slug: "agricultural-crm",
    category: "client-guides",
    title: "Agricultural CRM: what farm businesses really need",
    excerpt: "Agribusinesses juggle growers, buyers, seasons and field teams. Here's what a CRM built for agriculture should do.",
    date: "2026-10-15",
    minutes: 6,
    takeaways: [
      "Generic CRMs miss seasonality, field work and grower relationships.",
      "Offline mobile access is non-negotiable for field teams.",
      "Start with grower and buyer records, visits and orders — then add analytics.",
    ],
    sections: [
      {
        heading: "Why agriculture is different",
        paragraphs: [
          "Agribusiness relationships run on seasons, harvests and trust built over years. A CRM designed for software sales pipelines doesn't understand crop cycles, field visits or contracts tied to yields.",
        ],
      },
      {
        heading: "Core features to look for",
        paragraphs: ["A useful agricultural CRM typically includes:"],
        list: [
          "Grower and buyer profiles with farms, plots, crops and history.",
          "Field visit planning with GPS check-ins and photo notes.",
          "Offline mobile apps that sync when connectivity returns.",
          "Contract, order and delivery tracking tied to seasons.",
          "Input sales, credit and payment tracking.",
          "Dashboards by region, crop and season.",
        ],
      },
      {
        heading: "Build, buy or customise?",
        paragraphs: [
          "If your processes are fairly standard, customising a platform like Salesforce, Dynamics or Odoo can work well. If your model is unique — for example contract farming with complex payouts — a custom CRM often pays off faster.",
          "Either way, start small: digitise grower records and field visits first, prove the value, then expand.",
        ],
      },
    ],
    cta: { label: "Talk to us about your CRM", href: "/expertise/crm-hrm-erp-systems", text: "We build and customise CRMs around the way your business really works." },
  },

  /* ---------------- How-to ---------------- */
  {
    slug: "how-to-build-a-rideshare-app",
    category: "how-to",
    title: "How to build a rideshare app, step by step",
    excerpt: "Rider app, driver app, dispatch, payments and maps — how the pieces of a rideshare platform fit together.",
    date: "2026-11-13",
    minutes: 9,
    takeaways: [
      "A rideshare product is really three apps plus a real-time back end.",
      "Matching, maps and payments are the hardest parts — use proven services.",
      "Launch in one city with a focused feature set before expanding.",
    ],
    sections: [
      {
        heading: "1. Understand the three products",
        paragraphs: ["Every rideshare platform has a rider app, a driver app and an admin console — connected by a real-time back end that matches rides, tracks locations and moves money."],
      },
      {
        heading: "2. Define your MVP features",
        paragraphs: ["Keep the first release lean:"],
        list: [
          "Rider: sign-up, request a ride, live tracking, fare estimate, payment, rating.",
          "Driver: onboarding and documents, go online, accept rides, navigation, earnings.",
          "Admin: driver approval, pricing rules, trips, refunds and support.",
        ],
      },
      {
        heading: "3. Choose the technology",
        paragraphs: [
          "Cross-platform frameworks like Flutter or React Native work well for both apps. The back end needs real-time messaging (WebSockets), geospatial queries (PostGIS or Redis geo) and a payments provider that supports payouts.",
          "Use Google Maps or Mapbox for routing and ETAs rather than building your own.",
        ],
      },
      {
        heading: "4. Build matching and pricing",
        paragraphs: ["Start with simple nearest-driver matching and fixed pricing per distance and time. Add surge pricing, pooling and smarter dispatch once you have real demand data."],
      },
      {
        heading: "5. Launch locally, then scale",
        paragraphs: ["Pick one city or niche, recruit drivers before launch, and measure wait times obsessively. Liquidity on both sides matters more than any feature."],
      },
    ],
    cta: { label: "See PoC / MVP development", href: "/expertise/poc-mvp-development", text: "Planning a mobility or marketplace app? We can take it from idea to launch." },
  },
  {
    slug: "how-to-create-a-fitness-app",
    category: "how-to",
    title: "How to create a fitness app people keep using",
    excerpt: "Most fitness apps are deleted within weeks. Here's how to design for habits, not just downloads.",
    date: "2026-10-30",
    minutes: 7,
    takeaways: [
      "Retention, not downloads, decides whether a fitness app succeeds.",
      "Personalisation and quick wins in the first week keep users coming back.",
      "Wearable integrations add value — but only if the data is used well.",
    ],
    sections: [
      {
        heading: "Pick a clear niche",
        paragraphs: ["\"Fitness\" is crowded. Strength training for beginners, postnatal fitness or running coaching for busy professionals are niches you can win."],
      },
      {
        heading: "Design for the first week",
        paragraphs: ["Onboarding should ask a few questions, deliver a personalised plan and give users a win on day one. Streaks, gentle reminders and visible progress build the habit."],
      },
      {
        heading: "Core features",
        paragraphs: ["A strong v1 usually includes:"],
        list: [
          "Personalised workout or training plans.",
          "Exercise library with video and clear instructions.",
          "Progress tracking and simple charts.",
          "Apple Health and Google Health Connect integration.",
          "Subscriptions with a free trial.",
        ],
      },
      {
        heading: "Monetise without hurting retention",
        paragraphs: ["Freemium with a premium plan works well when the free tier delivers real value. Avoid paywalls before users have experienced a win."],
      },
    ],
    cta: { label: "Explore Flutter app development", href: "/services/flutter-app-development", text: "Launch your fitness app on iOS and Android from one codebase." },
  },
  {
    slug: "build-a-streaming-app",
    category: "how-to",
    title: "How to build a video streaming app",
    excerpt: "From encoding and CDNs to DRM and smart-TV apps — the building blocks of a streaming platform.",
    date: "2026-10-09",
    minutes: 8,
    takeaways: [
      "Use managed video infrastructure rather than building encoding yourself.",
      "Plan your monetisation model before you design the app.",
      "Smart-TV apps are where viewers watch — budget for them early.",
    ],
    sections: [
      {
        heading: "Choose your model: VoD, live or both",
        paragraphs: ["Video on demand needs a catalogue, recommendations and offline downloads. Live streaming needs low latency, chat and the ability to handle sudden spikes."],
      },
      {
        heading: "The video pipeline",
        paragraphs: ["Every streaming product needs the same core pipeline:"],
        list: [
          "Upload and transcoding into multiple bitrates (HLS/DASH).",
          "Storage and a CDN for fast global delivery.",
          "A player with adaptive bitrate and analytics.",
          "DRM (Widevine, FairPlay, PlayReady) for premium content.",
        ],
      },
      {
        heading: "Apps for every screen",
        paragraphs: ["Start with web and mobile, but plan for Apple TV, Android TV, Fire TV and Roku — that's where most long-form viewing happens."],
      },
      {
        heading: "Monetisation",
        paragraphs: ["Subscriptions (SVOD), pay-per-view (TVOD) and ads (AVOD) each shape the product differently. Many platforms combine a free ad-supported tier with a premium subscription."],
      },
    ],
    cta: { label: "See media streaming solutions", href: "/industries/media-streaming", text: "We build VoD, OTT and live platforms for every screen." },
  },
  {
    slug: "how-to-build-a-crm",
    category: "how-to",
    title: "How to build a custom CRM",
    excerpt: "When off-the-shelf CRMs don't fit, here's how to plan, design and build one that does.",
    date: "2026-09-24",
    minutes: 7,
    takeaways: [
      "Map your sales and service process before choosing features.",
      "Integrations with email, calendar and accounting make or break adoption.",
      "Roll out to one team first and iterate based on real use.",
    ],
    sections: [
      {
        heading: "Start with the process",
        paragraphs: ["Write down how a lead becomes a customer today — every step, hand-off and spreadsheet. Your CRM should make that process faster, not force a new one."],
      },
      {
        heading: "Core modules",
        paragraphs: ["Most custom CRMs include:"],
        list: [
          "Contacts and companies with full activity history.",
          "Pipelines and deals with custom stages.",
          "Tasks, reminders and calendar sync.",
          "Email integration and templates.",
          "Quotes and invoices linked to accounting.",
          "Dashboards and forecasts.",
        ],
      },
      {
        heading: "Architecture and stack",
        paragraphs: ["A modern web stack — React or Next.js on the front end, Node.js or .NET on the back end and PostgreSQL — works well. Design role-based permissions and audit logs from day one."],
      },
      {
        heading: "Roll out gradually",
        paragraphs: ["Migrate data carefully, launch with one team, collect feedback weekly and expand. Adoption is the real measure of success."],
      },
    ],
    cta: { label: "See CRM, HRM & ERP systems", href: "/expertise/crm-hrm-erp-systems", text: "We'll help you decide whether to build, buy or customise." },
  },
  {
    slug: "web-design-process",
    category: "how-to",
    title: "Our web design process, step by step",
    excerpt: "From research to launch — the steps we follow to design websites and web apps that look great and convert.",
    date: "2026-09-10",
    minutes: 6,
    takeaways: [
      "Research and structure come before visuals.",
      "Prototype and test before building to avoid expensive rework.",
      "Performance and accessibility are part of design, not extras.",
    ],
    sections: [
      {
        heading: "1. Research",
        paragraphs: ["We start with your goals, audience, competitors and analytics. What should visitors do, and what's stopping them today?"],
      },
      {
        heading: "2. Structure",
        paragraphs: ["Sitemaps, user flows and wireframes define what goes where — without the distraction of colours and fonts."],
      },
      {
        heading: "3. Visual design",
        paragraphs: ["We create a visual direction, then design key pages and a reusable component system in Figma."],
      },
      {
        heading: "4. Prototype and test",
        paragraphs: ["Clickable prototypes let real users try the experience. We fix confusing flows before any code is written."],
      },
      {
        heading: "5. Build, optimise and launch",
        paragraphs: ["Developers build from the design system, with performance budgets, accessibility checks and SEO built in. After launch, we measure and keep improving."],
      },
    ],
    cta: { label: "See UI/UX design services", href: "/services/ui-ux-design", text: "Need a website or web app designed? Let's talk." },
  },

  /* ---------------- Healthcare ---------------- */
  {
    slug: "build-a-hipaa-compliant-telemedicine-app",
    category: "healthcare",
    title: "How to build a HIPAA-compliant telemedicine app",
    excerpt: "Video visits, scheduling and e-prescriptions — and the security and compliance work that has to come with them.",
    date: "2026-11-02",
    minutes: 8,
    takeaways: [
      "Compliance is an architecture decision, not a checkbox at the end.",
      "Choose video and cloud vendors that will sign a BAA.",
      "Make joining a visit effortless — friction kills telehealth adoption.",
    ],
    sections: [
      {
        heading: "Core features",
        paragraphs: ["A telemedicine MVP usually needs:"],
        list: [
          "Patient and clinician accounts with secure login.",
          "Scheduling, reminders and waiting rooms.",
          "Encrypted video, chat and file sharing.",
          "Visit notes and e-prescriptions.",
          "Payments and insurance checks.",
        ],
      },
      {
        heading: "Compliance from day one",
        paragraphs: [
          "Encrypt data in transit and at rest, enforce least-privilege access, log every access to patient data and plan for breach notification. Every vendor that touches protected health information should sign a Business Associate Agreement.",
        ],
      },
      {
        heading: "Make it easy to join",
        paragraphs: ["Patients shouldn't need to install anything to join a visit. Browser-based video with a one-tap link, plus native apps for returning patients, gives the best of both worlds."],
      },
      {
        heading: "Integrate with the EHR",
        paragraphs: ["Visits, notes and prescriptions should flow into the clinic's EHR via FHIR or HL7 so clinicians don't have to double-enter data."],
      },
    ],
    cta: { label: "See telemedicine solutions", href: "/industries/telemedicine", text: "We build secure telemedicine platforms for web, iOS and Android." },
  },
  {
    slug: "remote-patient-monitoring-guide",
    category: "healthcare",
    title: "Remote patient monitoring: a practical guide",
    excerpt: "How RPM programmes work, which devices to support, and how to avoid drowning care teams in alerts.",
    date: "2026-10-01",
    minutes: 7,
    takeaways: [
      "Start with one condition and a small set of devices.",
      "Alert design matters more than data volume.",
      "Patient onboarding and device setup decide adherence.",
    ],
    sections: [
      {
        heading: "How RPM works",
        paragraphs: ["Patients use connected devices — blood pressure cuffs, glucometers, pulse oximeters or wearables — at home. Readings flow to a platform where care teams monitor trends and intervene early."],
      },
      {
        heading: "Choosing devices",
        paragraphs: ["Prefer cellular devices for older patients (no pairing needed) and Bluetooth devices or wearables for tech-comfortable users. Support a small, reliable set first."],
      },
      {
        heading: "Designing alerts that help",
        paragraphs: ["Too many alerts and nurses stop looking. Use personalised thresholds, trend-based rules and clear escalation paths so only meaningful changes reach a human."],
      },
      {
        heading: "Measure outcomes",
        paragraphs: ["Track adherence, time to intervention, readmissions and patient satisfaction. These numbers justify the programme and guide improvements."],
      },
    ],
    cta: { label: "See patient monitoring solutions", href: "/industries/patient-monitoring", text: "We connect devices, data and care teams in one RPM platform." },
  },

  /* ---------------- Logistics ---------------- */
  {
    slug: "route-optimisation-last-mile-delivery",
    category: "logistics",
    title: "Route optimisation for last-mile delivery",
    excerpt: "How smarter routing cuts miles, fuel and failed deliveries — and what to look for in a routing engine.",
    date: "2026-10-22",
    minutes: 6,
    takeaways: [
      "Hand-planned routes leave significant savings on the table.",
      "Time windows, capacity and live traffic must all be considered.",
      "Customer ETAs reduce failed deliveries and support calls.",
    ],
    sections: [
      {
        heading: "Why manual planning falls short",
        paragraphs: ["Dispatchers juggling dozens of stops, time windows and vehicles can't evaluate every combination. Optimisation engines can — in seconds."],
      },
      {
        heading: "What a good routing engine considers",
        paragraphs: ["Look for support for:"],
        list: [
          "Delivery time windows and service times.",
          "Vehicle capacity, type and driver shifts.",
          "Live and historical traffic.",
          "Re-planning when orders change mid-day.",
        ],
      },
      {
        heading: "Close the loop with customers",
        paragraphs: ["Live tracking links and accurate ETAs mean customers are home when the driver arrives — reducing failed deliveries and \"where is my order?\" calls."],
      },
    ],
    cta: { label: "See last-mile delivery solutions", href: "/industries/last-mile-delivery", text: "We build routing, driver apps and live tracking for delivery fleets." },
  },
  {
    slug: "choosing-a-warehouse-management-system",
    category: "logistics",
    title: "Choosing a WMS: build, buy or customise?",
    excerpt: "How to decide between an off-the-shelf warehouse management system and a custom one.",
    date: "2026-09-17",
    minutes: 6,
    takeaways: [
      "Off-the-shelf WMS fits standard operations well.",
      "Custom pays off when your processes are a competitive edge.",
      "Integration with ERP, e-commerce and carriers is critical either way.",
    ],
    sections: [
      {
        heading: "When off-the-shelf works",
        paragraphs: ["If you run a standard pick-pack-ship operation, a mature WMS gets you live quickly with proven workflows."],
      },
      {
        heading: "When custom makes sense",
        paragraphs: ["Unique processes — kitting, cold chain, complex returns, multi-client 3PL billing — often need costly workarounds in packaged tools. A custom or extended WMS can turn those processes into an advantage."],
      },
      {
        heading: "Questions to ask",
        paragraphs: ["Before deciding, answer:"],
        list: [
          "Which processes differentiate us from competitors?",
          "Which systems must the WMS integrate with?",
          "Which devices do our teams use on the floor?",
          "How will volumes and sites grow in three years?",
        ],
      },
    ],
    cta: { label: "See warehouse management solutions", href: "/industries/warehouse-management", text: "We build and extend WMS platforms around how your warehouse works." },
  },

  /* ---------------- FinTech ---------------- */
  {
    slug: "kyc-onboarding-that-converts",
    category: "fintech",
    title: "KYC onboarding that doesn't lose your users",
    excerpt: "Identity verification is mandatory — losing half your sign-ups to it isn't. How to design compliant onboarding that converts.",
    date: "2026-10-27",
    minutes: 6,
    takeaways: [
      "Ask for the minimum information at each step.",
      "Mobile-first document and selfie capture boosts completion.",
      "Plan for manual review and clear status updates.",
    ],
    sections: [
      {
        heading: "Why onboarding drop-off happens",
        paragraphs: ["Long forms, blurry document photos, unclear errors and waiting without updates are the usual culprits."],
      },
      {
        heading: "Design principles",
        paragraphs: ["Good KYC flows tend to:"],
        list: [
          "Let users explore before asking for documents.",
          "Use guided camera capture with auto-detection.",
          "Explain why each piece of information is needed.",
          "Show real-time status and next steps.",
          "Fall back to manual review gracefully.",
        ],
      },
      {
        heading: "Choosing a provider",
        paragraphs: ["Compare providers on coverage for your markets, verification speed, pass rates and pricing. Many fintechs use two providers for resilience."],
      },
    ],
    cta: { label: "See FinTech solutions", href: "/industries/fintech", text: "We build secure, compliant financial products customers trust." },
  },
  {
    slug: "open-banking-apis-explained",
    category: "fintech",
    title: "Open banking APIs, explained",
    excerpt: "What open banking is, what you can build with it, and what to consider before integrating.",
    date: "2026-09-30",
    minutes: 6,
    takeaways: [
      "Open banking lets customers securely share bank data and initiate payments.",
      "Aggregators simplify access to many banks through one API.",
      "Consent, security and data minimisation are essential.",
    ],
    sections: [
      {
        heading: "What is open banking?",
        paragraphs: ["Open banking gives customers the right to share their financial data with authorised providers through secure APIs — and in many markets, to initiate payments directly from their bank account."],
      },
      {
        heading: "What you can build",
        paragraphs: ["Common use cases include:"],
        list: [
          "Account aggregation and personal finance dashboards.",
          "Faster lending decisions using real transaction data.",
          "Account-to-account payments with lower fees.",
          "Automated bookkeeping and reconciliation.",
        ],
      },
      {
        heading: "Integration considerations",
        paragraphs: ["Using an aggregator gives you many banks through one API. Design clear consent flows, refresh tokens securely, and only store the data you truly need."],
      },
    ],
    cta: { label: "See banking solutions", href: "/industries/banking", text: "We help banks and fintechs build on open banking safely." },
  },
];

export const articleBySlug = (slug: string) => articles.find((a) => a.slug === slug);

/** Card-level view of every post, including news (press releases). */
export type PostCard = { href: string; category: string; title: string; excerpt: string; date: string; minutes: number };

export const allPosts: PostCard[] = [
  ...articles.map((a) => ({ href: `/blog/${a.slug}`, category: a.category, title: a.title, excerpt: a.excerpt, date: a.date, minutes: a.minutes })),
  ...pressReleases.map((p) => ({ href: `/press/${p.slug}`, category: "zinopha-news", title: p.title, excerpt: p.lead, date: p.date, minutes: 3 })),
].sort((a, b) => b.date.localeCompare(a.date));

export const postsIn = (category: string) => allPosts.filter((p) => p.category === category);

/** footer "Insights" labels → article URLs */
export const insightHrefs: Record<string, string> = {
  "Cost of developing an app": "/blog/cost-of-developing-an-app",
  "How to build a rideshare app": "/blog/how-to-build-a-rideshare-app",
  "How to create a fitness app": "/blog/how-to-create-a-fitness-app",
  "Build a streaming app": "/blog/build-a-streaming-app",
  "Agricultural CRM": "/blog/agricultural-crm",
  "How to build a CRM": "/blog/how-to-build-a-crm",
  "Web design process": "/blog/web-design-process",
};
