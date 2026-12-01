/**
 * Content for the service pages under /services/<slug>.
 * The route, sitemap, Services mega menu and footer all read from this file,
 * so adding a page is a single entry.
 * Stats marked PLACEHOLDER should be replaced with real Zinopha numbers before launch.
 */

export type ServiceGroup = "Mobile Development" | "Web Development" | "Additional Services" | "Engagement Models";

/** which illustration the hero shows */
export type ServiceVisual = "mobile" | "web" | "board";

export type Service = {
  slug: string;
  /** label exactly as it appears in the menu */
  label: string;
  group: string;
  icon: string;
  /** short line used on cards (same as the menu) */
  tagline: string;
  title: string;
  description: string;
  subtitle: string;
  visual: ServiceVisual;
  /** two floating chips on the hero illustration */
  badges: [string, string];
  stats: { value: string; label: string }[];
  capabilities: { icon: string; title: string; text: string }[];
  stack: { group: string; items: string[] }[];
  process: { title: string; text: string }[];
  reasons: { title: string; text: string }[];
  faq: { q: string; a: string }[];
  /** accent colour (industry pages) */
  color?: string;
  /** optional "challenges we solve" section (used by industry pages) */
  challenges?: { problem: string; solution: string }[];
};

export type Theme = { color: string; soft: string; hero: string };

/** A family of pages rendered by the same template (services, industries…). */
export type Collection = {
  /** URL prefix, e.g. "/services" */
  base: string;
  /** breadcrumb + "All …" link label */
  name: string;
  /** schema.org serviceType prefix */
  kind: string;
  pages: Service[];
  groups: string[];
  theme: (s: Service) => Theme;
  copy: {
    capabilities: { eyebrow: string; title: (s: Service) => string };
    stack: { eyebrow: string; title: string; text: string };
    related: string;
  };
};

/** build a theme from a single accent colour */
export function themeFor(color: string): Theme {
  return {
    color,
    soft: `${color}12`,
    hero: `linear-gradient(110deg, ${color}14 0%, ${color}38 35%, #e6dcff 70%, #ffeadc 100%)`,
  };
}

/** accent + hero background per group */
export const groupTheme: Record<ServiceGroup, Theme> = {
  "Mobile Development": {
    color: "#0a4bb5",
    soft: "#e8efff",
    hero: "linear-gradient(110deg,#eaf1ff 0%,#d3e0ff 35%,#dcd6ff 70%,#fff0e4 100%)",
  },
  "Web Development": {
    color: "#ff7a1a",
    soft: "#fff1e6",
    hero: "linear-gradient(110deg,#fff4ea 0%,#ffdcc2 35%,#ffe3ec 70%,#eee6ff 100%)",
  },
  "Additional Services": {
    color: "#5b1fa8",
    soft: "#f1e9ff",
    hero: "linear-gradient(110deg,#f4ecff 0%,#e1ccff 35%,#d9deff 70%,#ffe9dc 100%)",
  },
  "Engagement Models": {
    color: "#6d0f87",
    soft: "#f6e8fb",
    hero: "linear-gradient(110deg,#e9efff 0%,#e3d1ff 35%,#f6d6ef 70%,#ffe3cf 100%)",
  },
};

// PLACEHOLDER — shared stats; replace with real figures per service if you have them
const deliveryStats = [
  { value: "120+", label: "Projects delivered" },
  { value: "4.9/5", label: "Average client rating" },
  { value: "2 wks", label: "From kick-off to first demo" },
];

export const services: Service[] = [
  /* ================================================================ */
  /* Mobile Development                                                */
  /* ================================================================ */
  {
    slug: "ios-app-development",
    label: "iOS App Development",
    group: "Mobile Development",
    icon: "phone",
    tagline: "Native Swift apps for all Apple devices",
    title: "iOS App Development",
    description:
      "Native iOS apps in Swift and SwiftUI for iPhone, iPad, Apple Watch and Mac — designed to Apple's guidelines and built to pass App Store review the first time.",
    subtitle:
      "We design and build fast, polished native apps for iPhone, iPad, Apple Watch and Mac — written in Swift, true to Apple's Human Interface Guidelines, and ready for the App Store.",
    visual: "mobile",
    badges: ["SwiftUI", "App Store ready"],
    stats: deliveryStats,
    capabilities: [
      { icon: "phone", title: "iPhone & iPad apps", text: "Native apps that feel at home on every screen size, with adaptive layouts and multitasking support." },
      { icon: "heart", title: "watchOS & HealthKit", text: "Companion watch apps, complications and secure health and fitness data integrations." },
      { icon: "pen", title: "SwiftUI interfaces", text: "Modern declarative UI with smooth animations, Dynamic Type, dark mode and accessibility built in." },
      { icon: "lock", title: "Security & privacy", text: "Keychain, Face ID, App Tracking Transparency and privacy manifests handled correctly from day one." },
      { icon: "card", title: "Payments & subscriptions", text: "Apple Pay, StoreKit 2 in-app purchases and subscription flows that convert." },
      { icon: "rocket", title: "App Store launch", text: "TestFlight betas, store listing, review guidelines and release management — we ship it for you." },
    ],
    stack: [
      { group: "Languages & UI", items: ["Swift", "SwiftUI", "UIKit", "Combine"] },
      { group: "Apple frameworks", items: ["Core Data", "SwiftData", "HealthKit", "MapKit", "ARKit", "StoreKit"] },
      { group: "Tooling", items: ["Xcode Cloud", "Fastlane", "TestFlight", "Firebase", "Sentry"] },
    ],
    process: [
      { title: "Discover", text: "We map your users, goals and must-have features into a focused scope and release plan." },
      { title: "Design", text: "Clickable prototypes that follow Apple's HIG, tested with real users before we write code." },
      { title: "Build", text: "Two-week sprints with a TestFlight build at the end of each, so you see progress constantly." },
      { title: "Launch & grow", text: "App Store submission, analytics, crash monitoring and a roadmap for the next release." },
    ],
    reasons: [
      { title: "Native performance", text: "Smooth 60–120 fps interfaces and full access to the latest Apple APIs." },
      { title: "Review-proof builds", text: "We know the App Store guidelines and design around them up front." },
      { title: "Senior Swift engineers", text: "Developers who have shipped dozens of apps, not juniors learning on your project." },
      { title: "You own everything", text: "Source code, design files and developer accounts are yours from day one." },
    ],
    faq: [
      { q: "How long does it take to build an iOS app?", a: "A focused MVP usually takes 10–16 weeks. Larger apps with complex back ends take longer — we give you a detailed estimate after a short discovery." },
      { q: "Do you also build the Android version?", a: "Yes. We can build a native Android app in parallel, or recommend Flutter or React Native if one shared codebase suits you better." },
      { q: "Will you publish the app to the App Store?", a: "Yes. We prepare the listing, handle TestFlight and App Review, and publish under your own Apple Developer account." },
      { q: "Can you take over an existing iOS app?", a: "Absolutely. We start with a code review, fix urgent issues, then continue development or modernise it to SwiftUI step by step." },
    ],
  },
  {
    slug: "android-app-development",
    label: "Android App Development",
    group: "Mobile Development",
    icon: "phone",
    tagline: "Native Android apps built with Kotlin",
    title: "Android App Development",
    description:
      "Native Android apps in Kotlin and Jetpack Compose — fast, secure and tested across the devices your customers actually use.",
    subtitle:
      "We build native Android apps in Kotlin and Jetpack Compose that run beautifully on phones, tablets, foldables and wearables — tested across the devices your customers really use.",
    visual: "mobile",
    badges: ["Jetpack Compose", "Material 3"],
    stats: deliveryStats,
    capabilities: [
      { icon: "phone", title: "Phone, tablet & foldable", text: "Responsive layouts that adapt to every screen, including foldables and large-screen devices." },
      { icon: "pen", title: "Material 3 design", text: "Modern Material You interfaces with dynamic colour, motion and full accessibility." },
      { icon: "bell", title: "Offline & background", text: "Offline-first data sync, push notifications and reliable background work with WorkManager." },
      { icon: "lock", title: "Enterprise security", text: "Biometric login, encrypted storage, certificate pinning and MDM-friendly builds." },
      { icon: "map", title: "Hardware integrations", text: "Camera, Bluetooth, NFC, GPS and IoT device connections built and tested on real hardware." },
      { icon: "rocket", title: "Google Play launch", text: "Store listing, staged rollouts, Play Console vitals and release automation." },
    ],
    stack: [
      { group: "Languages & UI", items: ["Kotlin", "Jetpack Compose", "Coroutines", "Flow"] },
      { group: "Architecture", items: ["MVVM", "Hilt", "Room", "Retrofit", "WorkManager"] },
      { group: "Tooling", items: ["Android Studio", "Firebase", "Play Console", "Fastlane", "Crashlytics"] },
    ],
    process: [
      { title: "Discover", text: "We define your users, devices and priorities, and turn them into a clear release plan." },
      { title: "Design", text: "Material 3 prototypes tested with users on real devices before development starts." },
      { title: "Build", text: "Sprint-based delivery with an internal-testing build every two weeks on Google Play." },
      { title: "Launch & grow", text: "Staged rollout, crash and ANR monitoring, and continuous improvement after launch." },
    ],
    reasons: [
      { title: "Tested on real devices", text: "A device lab covering the brands and Android versions your audience uses." },
      { title: "Modern Kotlin codebase", text: "Clean architecture that new developers can pick up quickly." },
      { title: "Performance focused", text: "Fast start-up, small APKs and battery-friendly background work." },
      { title: "Transparent delivery", text: "Weekly demos, a shared board and no surprises on budget." },
    ],
    faq: [
      { q: "Which Android versions do you support?", a: "Typically the last 5–6 major versions, covering well over 90% of active devices. We confirm the right minimum version against your audience data." },
      { q: "Native Android or cross-platform?", a: "Native Kotlin is best for hardware-heavy or performance-critical apps. If you need iOS too on a tighter budget, we'll tell you honestly when Flutter or React Native is the better fit." },
      { q: "Can you modernise our old Java app?", a: "Yes. We migrate gradually to Kotlin and Compose so your app keeps working and shipping while it improves." },
      { q: "Do you handle Google Play publishing?", a: "Yes — store listing, policy compliance, staged rollouts and release automation under your own Play Console account." },
    ],
  },
  {
    slug: "flutter-app-development",
    label: "Flutter App Development",
    group: "Mobile Development",
    icon: "box",
    tagline: "Dart-based cross-platform development",
    title: "Flutter App Development",
    description:
      "Cross-platform Flutter apps for iOS, Android, web and desktop from a single Dart codebase — native-feeling, fast to build and easy to maintain.",
    subtitle:
      "Launch on iOS and Android at the same time — and on web and desktop when you're ready — from one beautiful Flutter codebase that looks and feels native everywhere.",
    visual: "mobile",
    badges: ["One codebase", "iOS + Android"],
    stats: [
      { value: "~40%", label: "Typical saving vs two native apps" },
      { value: "6", label: "Platforms from one codebase" },
      { value: "2 wks", label: "From kick-off to first demo" },
    ],
    capabilities: [
      { icon: "box", title: "Cross-platform apps", text: "One codebase for iOS and Android, with web, Windows and macOS when you need them." },
      { icon: "pen", title: "Pixel-perfect UI", text: "Custom, brand-led interfaces with smooth animations rendered at 60–120 fps." },
      { icon: "rocket", title: "Fast MVPs", text: "Validate your idea on both stores quickly and iterate with hot reload." },
      { icon: "code", title: "Native integrations", text: "Platform channels for Bluetooth, payments, maps and any native SDK you rely on." },
      { icon: "database", title: "Offline & sync", text: "Local databases and smart sync so the app works with or without a connection." },
      { icon: "pulse", title: "Migration to Flutter", text: "Move two separate native apps to one Flutter codebase, screen by screen." },
    ],
    stack: [
      { group: "Core", items: ["Flutter", "Dart", "Material", "Cupertino"] },
      { group: "Architecture", items: ["Riverpod", "Bloc", "GoRouter", "Drift", "Dio"] },
      { group: "Back end & tooling", items: ["Firebase", "Supabase", "Codemagic", "Sentry"] },
    ],
    process: [
      { title: "Discover", text: "We agree on platforms, priorities and an MVP scope you can launch quickly." },
      { title: "Design once", text: "A single design system adapted to iOS and Android conventions where it matters." },
      { title: "Build", text: "Sprints with builds for both stores every two weeks, plus automated widget tests." },
      { title: "Launch & scale", text: "Simultaneous store launch, then new platforms and features from the same code." },
    ],
    reasons: [
      { title: "Lower total cost", text: "One team and one codebase instead of two — for build and for maintenance." },
      { title: "Feature parity", text: "Every release lands on iOS and Android at the same time." },
      { title: "Flutter specialists", text: "Engineers who've shipped production Flutter apps since its early releases." },
      { title: "Native where needed", text: "We write platform code for the few features Flutter can't cover." },
    ],
    faq: [
      { q: "Will a Flutter app feel native?", a: "Yes. Flutter renders its own UI at native speed, and we adapt navigation, gestures and controls to each platform's conventions." },
      { q: "Is Flutter right for my project?", a: "It's a great fit for most business, consumer and MVP apps. For apps relying heavily on cutting-edge platform features, we may suggest native." },
      { q: "Can Flutter also power our web app?", a: "Flutter web works well for app-like experiences and dashboards. For content-heavy, SEO-critical sites we'd recommend a dedicated web front end." },
      { q: "Can you add Flutter to our existing native app?", a: "Yes — Flutter can be embedded module by module, so you can migrate gradually." },
    ],
  },
  {
    slug: "react-native-app-development",
    label: "React Native App Development",
    group: "Mobile Development",
    icon: "code",
    tagline: "Apps built with JavaScript frameworks",
    title: "React Native App Development",
    description:
      "Cross-platform mobile apps in React Native and TypeScript — share code with your web team and ship to iOS and Android together.",
    subtitle:
      "Build iOS and Android apps with React Native and TypeScript, reuse the skills and code your web team already has, and ship updates faster with over-the-air releases.",
    visual: "mobile",
    badges: ["TypeScript", "OTA updates"],
    stats: [
      { value: "90%+", label: "Code shared across platforms" },
      { value: "4.9/5", label: "Average client rating" },
      { value: "Hours", label: "To ship an OTA fix, not days" },
    ],
    capabilities: [
      { icon: "code", title: "Cross-platform apps", text: "One TypeScript codebase for iOS and Android with native look and feel." },
      { icon: "globe", title: "Share code with web", text: "Reuse business logic, types and API clients between your React web app and mobile." },
      { icon: "rocket", title: "Expo & OTA updates", text: "Push bug fixes and content changes in hours with EAS Update — no store review wait." },
      { icon: "box", title: "Native modules", text: "Custom Swift and Kotlin modules for anything the JavaScript layer can't reach." },
      { icon: "pulse", title: "Performance tuning", text: "New Architecture, Hermes and list optimisation for smooth, fast-starting apps." },
      { icon: "doc", title: "Rescue & upgrades", text: "Upgrade old React Native versions and stabilise apps that crash or lag." },
    ],
    stack: [
      { group: "Core", items: ["React Native", "TypeScript", "Expo", "Hermes"] },
      { group: "Architecture", items: ["React Navigation", "Redux Toolkit", "TanStack Query", "Zustand"] },
      { group: "Tooling", items: ["EAS Build", "EAS Update", "Detox", "Jest", "Sentry"] },
    ],
    process: [
      { title: "Discover", text: "We review your product, existing web code and team to find what can be shared." },
      { title: "Design", text: "A shared component library with platform-specific touches where they matter." },
      { title: "Build", text: "Sprint delivery with preview builds for every pull request your team can try on a phone." },
      { title: "Launch & iterate", text: "Store launch, then fast iteration through over-the-air updates and analytics." },
    ],
    reasons: [
      { title: "One team for web & mobile", text: "JavaScript skills transfer, so hiring and knowledge-sharing get easier." },
      { title: "Faster releases", text: "OTA updates let you fix issues the same day." },
      { title: "Production experience", text: "We've scaled React Native apps to hundreds of thousands of users." },
      { title: "Clean, typed code", text: "Strict TypeScript and automated tests keep the codebase healthy." },
    ],
    faq: [
      { q: "React Native or Flutter?", a: "Both are excellent. React Native wins when you have a React web team or want to share code with web; Flutter wins for highly custom UI. We'll recommend one based on your situation." },
      { q: "Do you use Expo?", a: "Usually, yes — modern Expo supports custom native code and makes builds and updates much easier. We use bare React Native when a project needs it." },
      { q: "Can you fix our slow React Native app?", a: "Yes. We profile it, fix the bottlenecks — often lists, images and re-renders — and upgrade to the New Architecture where it helps." },
      { q: "Are OTA updates allowed by the stores?", a: "Yes, for JavaScript and asset changes that don't alter the app's core purpose. Native changes still go through store review." },
    ],
  },

  /* ================================================================ */
  /* Web Development                                                   */
  /* ================================================================ */
  {
    slug: "front-end-development",
    label: "Front-end Development",
    group: "Web Development",
    icon: "globe",
    tagline: "User-centred software with a smooth UI",
    title: "Front-end Development",
    description:
      "Fast, accessible front ends in React, Next.js and Vue — pixel-perfect interfaces with great Core Web Vitals and design systems that scale.",
    subtitle:
      "We turn designs into fast, accessible, pixel-perfect interfaces — built with React, Next.js or Vue, scoring green on Core Web Vitals and organised into design systems your team can grow.",
    visual: "web",
    badges: ["Lighthouse 98", "WCAG 2.1 AA"],
    stats: [
      { value: "<1.5s", label: "Typical largest contentful paint" },
      { value: "AA", label: "WCAG accessibility target" },
      { value: "2 wks", label: "From kick-off to first demo" },
    ],
    capabilities: [
      { icon: "globe", title: "Web apps & websites", text: "Marketing sites, portals and complex single-page apps with a polished, responsive UI." },
      { icon: "box", title: "Design systems", text: "Reusable component libraries with Storybook documentation and design tokens." },
      { icon: "pulse", title: "Performance optimisation", text: "Server rendering, code splitting and image optimisation for top Core Web Vitals." },
      { icon: "users", title: "Accessibility", text: "Keyboard, screen-reader and contrast support to WCAG 2.1 AA — tested, not assumed." },
      { icon: "chart", title: "SEO-ready builds", text: "Semantic HTML, structured data and static rendering that search engines love." },
      { icon: "code", title: "Legacy front-end upgrades", text: "Move from jQuery or AngularJS to a modern framework without a big-bang rewrite." },
    ],
    stack: [
      { group: "Frameworks", items: ["React", "Next.js", "Vue", "Nuxt", "Angular"] },
      { group: "Styling & UI", items: ["TypeScript", "Tailwind CSS", "Storybook", "Framer Motion"] },
      { group: "Quality", items: ["Playwright", "Vitest", "Lighthouse CI", "axe"] },
    ],
    process: [
      { title: "Audit & plan", text: "We review designs, existing code and performance data, and agree on a component plan." },
      { title: "Component system", text: "Build the reusable building blocks first, documented in Storybook." },
      { title: "Build pages", text: "Assemble screens sprint by sprint with preview deployments for every change." },
      { title: "Optimise & hand over", text: "Performance and accessibility audits, then documentation and team handover." },
    ],
    reasons: [
      { title: "Design-to-code precision", text: "We match your Figma files to the pixel — and flag issues early." },
      { title: "Measurably fast", text: "Performance budgets enforced in CI, so the site stays quick." },
      { title: "Accessible by default", text: "Inclusive UI that also protects you from compliance risk." },
      { title: "Maintainable code", text: "Typed, tested components your own team will enjoy working with." },
    ],
    faq: [
      { q: "Can you work from our existing designs?", a: "Yes. We build from Figma, Sketch or Adobe XD, and our designers can fill any gaps or refine flows if needed." },
      { q: "Which framework should we use?", a: "For most new projects we recommend React with Next.js. If your team already uses Vue or Angular, we'll work in that." },
      { q: "Do you work with our back-end team?", a: "Yes. We agree on API contracts early and can mock APIs so front-end work isn't blocked." },
      { q: "Can you improve our Core Web Vitals?", a: "Yes. We audit your site, fix the biggest issues first and set up monitoring so scores don't slip again." },
    ],
  },
  {
    slug: "back-end-development",
    label: "Back-end Development",
    group: "Web Development",
    icon: "database",
    tagline: "Robust, secure server-side solutions",
    title: "Back-end Development",
    description:
      "Scalable, secure back ends and APIs in Node.js, Python, .NET and Java — the reliable foundation behind your web and mobile products.",
    subtitle:
      "We build the secure, scalable engine behind your product — APIs, databases, integrations and cloud infrastructure in Node.js, Python, .NET or Java — designed to stay fast as you grow.",
    visual: "web",
    badges: ["99.9% uptime", "REST + GraphQL"],
    stats: [
      { value: "99.9%", label: "Uptime target we design for" },
      { value: "<200ms", label: "Typical API response time" },
      { value: "120+", label: "Projects delivered" },
    ],
    capabilities: [
      { icon: "code", title: "API development", text: "Well-documented REST and GraphQL APIs for web, mobile and partner integrations." },
      { icon: "database", title: "Database design", text: "Data models, migrations and query tuning across SQL and NoSQL databases." },
      { icon: "network", title: "Microservices", text: "Event-driven services that scale independently — or a clean monolith when that's smarter." },
      { icon: "card", title: "Third-party integrations", text: "Payments, CRMs, ERPs, identity providers and any API your business depends on." },
      { icon: "shield", title: "Security & compliance", text: "Auth, encryption, audit logs and OWASP-proof code, with GDPR and HIPAA support." },
      { icon: "pulse", title: "Performance & scaling", text: "Caching, queues and load testing so your system handles peak traffic." },
    ],
    stack: [
      { group: "Languages", items: ["Node.js", "Python", ".NET", "Java", "Go"] },
      { group: "Frameworks", items: ["NestJS", "FastAPI", "Django", "ASP.NET Core", "Spring Boot"] },
      { group: "Data", items: ["PostgreSQL", "MongoDB", "Redis", "Kafka", "Elasticsearch"] },
    ],
    process: [
      { title: "Architecture", text: "We design the data model, services and infrastructure around your growth plans." },
      { title: "API contracts", text: "Agree on API specs first so front-end and mobile teams can work in parallel." },
      { title: "Build & test", text: "Sprint delivery with automated unit, integration and load tests." },
      { title: "Deploy & monitor", text: "CI/CD pipelines, observability dashboards and alerting from the first release." },
    ],
    reasons: [
      { title: "Built to scale", text: "Architecture choices that won't need a rewrite when you grow 10×." },
      { title: "Security first", text: "Threat modelling and secure coding are part of every sprint." },
      { title: "Clear documentation", text: "OpenAPI specs, diagrams and runbooks your team can rely on." },
      { title: "Pragmatic choices", text: "We pick proven technology, not whatever is trending this month." },
    ],
    faq: [
      { q: "Which back-end language do you recommend?", a: "It depends on your team and product. Node.js and Python are great for fast iteration; .NET and Java suit large enterprise systems. We'll recommend what fits." },
      { q: "Can you work on our existing back end?", a: "Yes. We start with a code and architecture review, then extend, refactor or modernise it." },
      { q: "Do you handle hosting and DevOps?", a: "Yes. We set up cloud infrastructure, CI/CD and monitoring, or work with your existing DevOps team." },
      { q: "How do you keep our data secure?", a: "Encryption in transit and at rest, least-privilege access, audit logging, dependency scanning and regular security testing." },
    ],
  },
  {
    slug: "web-app-development",
    label: "Web App Development",
    group: "Web Development",
    icon: "cloud",
    tagline: "Secure, high-performance web applications",
    title: "Web App Development",
    description:
      "Custom web applications — SaaS platforms, portals and dashboards — built end to end with a modern stack, from first prototype to scale.",
    subtitle:
      "From SaaS platforms and customer portals to internal dashboards, we build secure, high-performance web applications end to end — design, front end, back end and cloud.",
    visual: "web",
    badges: ["SaaS-ready", "SOC 2 friendly"],
    stats: deliveryStats,
    capabilities: [
      { icon: "cloud", title: "SaaS platforms", text: "Multi-tenant products with subscriptions, roles, billing and admin consoles." },
      { icon: "users", title: "Customer portals", text: "Self-service portals that cut support load and keep customers informed." },
      { icon: "chart", title: "Dashboards & analytics", text: "Real-time dashboards and reporting that turn data into decisions." },
      { icon: "cart", title: "E-commerce & marketplaces", text: "Custom storefronts, booking engines and two-sided marketplaces." },
      { icon: "bell", title: "Progressive web apps", text: "Installable, offline-capable apps with push notifications — no app store needed." },
      { icon: "rocket", title: "MVP to scale", text: "Launch a lean MVP fast, then scale the architecture as traction grows." },
    ],
    stack: [
      { group: "Front end", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
      { group: "Back end", items: ["Node.js", "Python", ".NET", "PostgreSQL", "Redis"] },
      { group: "Cloud", items: ["AWS", "Azure", "Google Cloud", "Vercel", "Docker"] },
    ],
    process: [
      { title: "Discovery", text: "Workshops to define users, features, risks and a phased roadmap with estimates." },
      { title: "UX & prototype", text: "Clickable prototypes validated with real users before development." },
      { title: "Agile build", text: "Two-week sprints, demos and a staging environment you can explore anytime." },
      { title: "Launch & support", text: "Go-live, monitoring, and ongoing feature development and maintenance." },
    ],
    reasons: [
      { title: "End-to-end team", text: "Designers, engineers, QA and DevOps under one roof." },
      { title: "Fixed milestones", text: "Clear deliverables and estimates for each phase." },
      { title: "Security built in", text: "Authentication, permissions and auditing designed from the start." },
      { title: "Long-term partner", text: "We stay after launch to help your product grow." },
    ],
    faq: [
      { q: "How much does a web app cost?", a: "It depends on scope. Most MVPs land in a predictable range we can estimate after a short discovery — and we break the cost down feature by feature." },
      { q: "How long until we can launch?", a: "A focused MVP typically takes 3–4 months. We can phase delivery so you get something live sooner." },
      { q: "Will the app work on mobile?", a: "Yes. Everything we build is responsive, and we can make it an installable PWA or add native apps later." },
      { q: "Who owns the code?", a: "You do — all source code, designs and infrastructure accounts belong to you." },
    ],
  },
  {
    slug: "devops-services",
    label: "DevOps Services",
    group: "Web Development",
    icon: "sparkle",
    tagline: "Security, automation and cloud consulting",
    title: "DevOps Services",
    description:
      "DevOps and cloud services — CI/CD, infrastructure as code, Kubernetes, monitoring and cost optimisation — so you ship faster and sleep better.",
    subtitle:
      "Ship faster, more safely and for less. We automate your builds and deployments, codify your cloud infrastructure, and set up the monitoring and security that keep production calm.",
    visual: "web",
    badges: ["Deploys: 20×/day", "−35% cloud bill"],
    stats: [
      { value: "10×", label: "More frequent deployments" },
      { value: "−35%", label: "Typical cloud cost reduction" },
      { value: "Minutes", label: "To recover, not hours" },
    ],
    capabilities: [
      { icon: "rocket", title: "CI/CD pipelines", text: "Automated build, test and deploy pipelines with safe rollbacks." },
      { icon: "code", title: "Infrastructure as code", text: "Terraform and Pulumi so environments are repeatable and reviewable." },
      { icon: "box", title: "Containers & Kubernetes", text: "Docker, Kubernetes and managed container platforms set up the right way." },
      { icon: "pulse", title: "Monitoring & alerting", text: "Logs, metrics, traces and on-call alerts that catch problems early." },
      { icon: "shield", title: "DevSecOps", text: "Secret management, vulnerability scanning and compliance checks in every pipeline." },
      { icon: "chart", title: "Cloud cost optimisation", text: "Right-sizing, reserved capacity and autoscaling to cut waste." },
    ],
    stack: [
      { group: "Cloud", items: ["AWS", "Azure", "Google Cloud", "Cloudflare"] },
      { group: "Automation", items: ["Terraform", "Pulumi", "GitHub Actions", "GitLab CI", "Argo CD"] },
      { group: "Runtime & observability", items: ["Docker", "Kubernetes", "Prometheus", "Grafana", "Datadog"] },
    ],
    process: [
      { title: "Assess", text: "We audit your pipelines, infrastructure, security and spend, and find the quick wins." },
      { title: "Roadmap", text: "A prioritised plan balancing speed, reliability, security and cost." },
      { title: "Automate", text: "Implement pipelines, infrastructure as code and monitoring step by step." },
      { title: "Operate", text: "Optional managed DevOps and on-call support, plus coaching for your team." },
    ],
    reasons: [
      { title: "Certified engineers", text: "AWS, Azure, GCP and Kubernetes certified specialists." },
      { title: "Zero-downtime changes", text: "We migrate and automate without disrupting your users." },
      { title: "Savings that pay for us", text: "Cost optimisation often covers the engagement itself." },
      { title: "Knowledge transfer", text: "Your team understands and owns everything we build." },
    ],
    faq: [
      { q: "Do you work with our existing cloud provider?", a: "Yes — AWS, Azure, Google Cloud or hybrid. We can also help you migrate between them if needed." },
      { q: "Can you migrate us to Kubernetes?", a: "Yes, if it makes sense. For many teams a simpler managed platform is better, and we'll tell you honestly which fits." },
      { q: "Do you provide 24/7 support?", a: "We offer managed DevOps with monitoring and on-call response, or we can set up on-call for your own team." },
      { q: "How quickly will we see results?", a: "Most clients see faster, safer deployments within the first few weeks, with cost savings soon after the audit." },
    ],
  },

  /* ================================================================ */
  /* Additional Services                                               */
  /* ================================================================ */
  {
    slug: "ui-ux-design",
    label: "UI/UX Design",
    group: "Additional Services",
    icon: "pen",
    tagline: "Material and HIG design for every platform",
    title: "UI/UX Design",
    description:
      "UI/UX design for web and mobile — research, wireframes, prototypes and design systems that follow Material Design and Apple's HIG.",
    subtitle:
      "We design products people love to use — grounded in user research, shaped in interactive prototypes and delivered as design systems that follow Material Design and Apple's Human Interface Guidelines.",
    visual: "board",
    badges: ["Figma", "Usability tested"],
    stats: [
      { value: "+32%", label: "Average conversion uplift after redesign" },
      { value: "5", label: "Users per test round to find most issues" },
      { value: "2 wks", label: "To your first clickable prototype" },
    ],
    capabilities: [
      { icon: "users", title: "User research", text: "Interviews, surveys and analytics reviews that reveal what users really need." },
      { icon: "map", title: "UX strategy & flows", text: "Information architecture, journeys and wireframes for clear, simple products." },
      { icon: "pen", title: "UI design", text: "Beautiful, on-brand interfaces for web, iOS and Android." },
      { icon: "target", title: "Interactive prototypes", text: "Clickable Figma prototypes to test ideas and win stakeholder buy-in." },
      { icon: "box", title: "Design systems", text: "Components, tokens and guidelines that keep every screen consistent." },
      { icon: "help", title: "Usability testing & audits", text: "Find and fix friction in existing products with expert reviews and user tests." },
    ],
    stack: [
      { group: "Design", items: ["Figma", "FigJam", "Adobe CC", "Spline"] },
      { group: "Prototyping", items: ["Figma Prototypes", "ProtoPie", "Framer"] },
      { group: "Research", items: ["Maze", "Hotjar", "Google Analytics", "Lookback"] },
    ],
    process: [
      { title: "Research", text: "Understand your users, business goals and competitors through interviews and data." },
      { title: "Structure", text: "User flows and wireframes that make complex tasks feel simple." },
      { title: "Design & prototype", text: "High-fidelity screens and clickable prototypes, refined with your feedback." },
      { title: "Test & hand off", text: "Usability tests, then developer-ready specs and a living design system." },
    ],
    reasons: [
      { title: "Research-led", text: "Decisions backed by user evidence, not opinions." },
      { title: "Platform fluent", text: "Designs that respect Material and HIG conventions." },
      { title: "Developer-friendly", text: "Our designers work daily with engineers, so designs are buildable." },
      { title: "Measurable impact", text: "We define success metrics and track them after launch." },
    ],
    faq: [
      { q: "Do you only design, or also build?", a: "Both. You can hire us just for design, or have the same team take the product all the way to launch." },
      { q: "Can you redesign our existing product?", a: "Yes. We start with a UX audit and analytics review, then redesign the parts that matter most — without disrupting your users." },
      { q: "What will we receive at the end?", a: "Figma files, a clickable prototype, a design system with components and tokens, and developer-ready specs." },
      { q: "How do you involve our team?", a: "Through regular workshops and reviews. You'll see work in progress every week and shape every decision." },
    ],
  },
  {
    slug: "software-testing",
    label: "Software Testing",
    group: "Additional Services",
    icon: "doc",
    tagline: "Manual and automated QA",
    title: "Software Testing & QA",
    description:
      "Manual and automated software testing — functional, regression, performance and security QA for web and mobile — so you release with confidence.",
    subtitle:
      "Release with confidence. Our QA engineers combine thoughtful manual testing with automated suites for web, mobile and APIs — catching bugs before your users do.",
    visual: "board",
    badges: ["1,240 tests passed", "0 critical bugs"],
    stats: [
      { value: "−70%", label: "Regression testing time with automation" },
      { value: "90%+", label: "Bugs caught before release" },
      { value: "1 wk", label: "To set up your first automated suite" },
    ],
    capabilities: [
      { icon: "doc", title: "Manual testing", text: "Exploratory, functional and acceptance testing by experienced QA engineers." },
      { icon: "code", title: "Test automation", text: "UI, API and unit test suites that run on every commit." },
      { icon: "phone", title: "Mobile testing", text: "Real-device testing across iOS and Android versions and screen sizes." },
      { icon: "pulse", title: "Performance testing", text: "Load and stress tests that show how your system behaves at peak traffic." },
      { icon: "shield", title: "Security testing", text: "Vulnerability scans and OWASP-based checks to protect your users' data." },
      { icon: "users", title: "Accessibility testing", text: "WCAG compliance checks with screen readers and assistive technology." },
    ],
    stack: [
      { group: "Automation", items: ["Playwright", "Cypress", "Selenium", "Appium", "Detox"] },
      { group: "API & performance", items: ["Postman", "k6", "JMeter", "Gatling"] },
      { group: "Management", items: ["TestRail", "Jira", "Xray", "BrowserStack"] },
    ],
    process: [
      { title: "Assess", text: "Review your product, risks and current QA to define a test strategy." },
      { title: "Plan", text: "Test cases, priorities and an automation roadmap focused on your riskiest areas." },
      { title: "Test & automate", text: "Run manual cycles while building automated suites into your CI pipeline." },
      { title: "Report & improve", text: "Clear bug reports, quality dashboards and continuous process improvement." },
    ],
    reasons: [
      { title: "Independent view", text: "Fresh eyes find issues your developers can't see." },
      { title: "Automation that lasts", text: "Stable, maintainable tests — not flaky scripts." },
      { title: "Plugs into your process", text: "We work in your Jira, Slack and CI from day one." },
      { title: "Flexible capacity", text: "Scale QA up for big releases and down afterwards." },
    ],
    faq: [
      { q: "Manual or automated testing — which do we need?", a: "Usually both. Automation covers repetitive regression checks; manual testing covers new features, usability and edge cases. We'll find the right balance for you." },
      { q: "Can you test software built by another team?", a: "Yes. Independent QA is one of our most common engagements." },
      { q: "How quickly can you start?", a: "Typically within a week. We start with a short assessment, then begin testing immediately." },
      { q: "Do you integrate tests with our CI/CD?", a: "Yes — automated suites run on every pull request or deployment in GitHub Actions, GitLab, Azure DevOps or Jenkins." },
    ],
  },
  {
    slug: "dedicated-team",
    label: "Dedicated Team",
    group: "Additional Services",
    icon: "users",
    tagline: "Experienced engineers to scale your team",
    title: "Dedicated Development Team",
    description:
      "A dedicated development team of senior engineers, designers and QA working only on your product — ready in weeks and managed your way.",
    subtitle:
      "Get a full product team — engineers, designers, QA and a delivery lead — working only on your product, ready in weeks, and fully integrated with your tools and culture.",
    visual: "board",
    badges: ["Team ready in 2 wks", "Senior engineers"],
    stats: [
      { value: "2 wks", label: "Typical time to assemble your team" },
      { value: "95%", label: "Team retention rate" },
      { value: "1 month", label: "Notice to scale up or down" },
    ],
    capabilities: [
      { icon: "users", title: "Cross-functional teams", text: "Developers, designers, QA, DevOps and a delivery lead in one unit." },
      { icon: "target", title: "Handpicked talent", text: "Engineers selected for your stack, domain and team culture — you interview them." },
      { icon: "pulse", title: "Flexible scaling", text: "Add or reduce roles as your roadmap changes, with one month's notice." },
      { icon: "calendar", title: "Time-zone overlap", text: "Working hours aligned with yours for daily stand-ups and quick decisions." },
      { icon: "chart", title: "Transparent reporting", text: "Sprint reports, velocity metrics and full visibility into the work." },
      { icon: "lock", title: "IP & security", text: "NDAs, secure environments and full IP ownership for your company." },
    ],
    stack: [
      { group: "Web & back end", items: ["React", "Next.js", "Node.js", ".NET", "Java", "Python"] },
      { group: "Mobile", items: ["Swift", "Kotlin", "Flutter", "React Native"] },
      { group: "Ways of working", items: ["Scrum", "Kanban", "Jira", "Slack", "GitHub"] },
    ],
    process: [
      { title: "Define needs", text: "We learn your product, roadmap, stack and culture to shape the ideal team." },
      { title: "Select talent", text: "You get shortlisted profiles within days and interview the final candidates." },
      { title: "Onboard", text: "The team joins your tools and rituals, guided by a dedicated delivery lead." },
      { title: "Deliver & scale", text: "Regular reviews keep quality high, and the team grows with your needs." },
    ],
    reasons: [
      { title: "Faster than hiring", text: "Skip months of recruiting and get productive in weeks." },
      { title: "Lower overhead", text: "No recruitment fees, office costs or HR admin on your side." },
      { title: "Stable teams", text: "High retention means knowledge stays on your product." },
      { title: "You stay in control", text: "Set priorities your way while we handle the people side." },
    ],
    faq: [
      { q: "How is a dedicated team different from outsourcing?", a: "A dedicated team works only on your product, inside your processes, and you direct the work — it feels like an extension of your own team." },
      { q: "Can I interview the team members?", a: "Yes. You see profiles and interview candidates before anyone joins." },
      { q: "What's the minimum team size?", a: "You can start with as few as two people and scale from there." },
      { q: "How do you ensure quality?", a: "Code reviews, automated testing, a delivery lead who tracks metrics, and regular check-ins with you." },
    ],
  },
  {
    slug: "it-consulting",
    label: "IT Consulting",
    group: "Additional Services",
    icon: "user",
    tagline: "Certified advisors for your project",
    title: "IT Consulting",
    description:
      "IT consulting from certified advisors — technology strategy, architecture, cloud, security and digital transformation guidance you can act on.",
    subtitle:
      "Make technology decisions with confidence. Our certified consultants help you shape strategy, choose the right architecture, modernise systems and plan investments that pay off.",
    visual: "board",
    badges: ["Certified advisors", "Roadmap in 4 wks"],
    stats: [
      { value: "15+", label: "Years of average consultant experience" },
      { value: "4 wks", label: "Typical time to a full roadmap" },
      { value: "120+", label: "Projects delivered" },
    ],
    capabilities: [
      { icon: "target", title: "Technology strategy", text: "Align technology investments with business goals and a clear roadmap." },
      { icon: "network", title: "Architecture review", text: "Independent assessment of your systems' scalability, security and cost." },
      { icon: "cloud", title: "Cloud strategy & migration", text: "Plan and de-risk your move to AWS, Azure or Google Cloud." },
      { icon: "shield", title: "Security & compliance", text: "Gap analysis against ISO 27001, SOC 2, GDPR and industry regulations." },
      { icon: "chart", title: "Digital transformation", text: "Modernise processes and legacy systems to work faster and smarter." },
      { icon: "briefcase", title: "Vendor & tech selection", text: "Unbiased help choosing platforms, tools and partners." },
    ],
    stack: [
      { group: "Cloud", items: ["AWS", "Azure", "Google Cloud"] },
      { group: "Frameworks", items: ["TOGAF", "ITIL", "ISO 27001", "SOC 2"] },
      { group: "Platforms", items: ["Salesforce", "Microsoft 365", "SAP", "ServiceNow"] },
    ],
    process: [
      { title: "Listen", text: "Interviews with stakeholders to understand goals, constraints and pain points." },
      { title: "Analyse", text: "Review systems, processes, costs and risks with hands-on technical depth." },
      { title: "Recommend", text: "A prioritised roadmap with costs, timelines and business impact." },
      { title: "Support delivery", text: "Optional help implementing the roadmap with our engineering teams." },
    ],
    reasons: [
      { title: "Hands-on experts", text: "Consultants who have built systems, not just advised on them." },
      { title: "Vendor neutral", text: "Recommendations based on your needs, not partner commissions." },
      { title: "Actionable output", text: "Concrete roadmaps, not slide decks that gather dust." },
      { title: "From advice to delivery", text: "One partner from strategy through implementation." },
    ],
    faq: [
      { q: "What does an IT consulting engagement look like?", a: "Usually a focused 2–6 week assessment with interviews and technical reviews, ending in a roadmap. Ongoing advisory retainers are also available." },
      { q: "Do you work with small companies?", a: "Yes — from startups needing a CTO-level view to enterprises modernising large estates." },
      { q: "Can you help implement your recommendations?", a: "Yes. Our engineering teams can deliver the roadmap, or support your in-house team." },
      { q: "Are your consultants certified?", a: "Our consultants hold cloud, security and architecture certifications relevant to your project." },
    ],
  },

  /* ================================================================ */
  /* Engagement models (bottom strip of the menu)                      */
  /* ================================================================ */
  {
    slug: "it-staff-augmentation",
    label: "IT Staff Augmentation",
    group: "Engagement Models",
    icon: "briefcase",
    tagline: "Experts for technology projects of any scale",
    title: "IT Staff Augmentation",
    description:
      "IT staff augmentation — add vetted developers, QA, DevOps and data experts to your team in days, on flexible contracts.",
    subtitle:
      "Close skill gaps and hit deadlines without the hiring marathon. Add vetted developers, QA, DevOps and data experts to your team in days — on flexible terms that scale with your project.",
    visual: "board",
    badges: ["Profiles in 48h", "Vetted experts"],
    stats: [
      { value: "48h", label: "To receive matched profiles" },
      { value: "Top 5%", label: "Of applicants pass our vetting" },
      { value: "Flexible", label: "Contracts from one month" },
    ],
    capabilities: [
      { icon: "code", title: "Developers", text: "Front-end, back-end, full-stack and mobile engineers across all major stacks." },
      { icon: "doc", title: "QA engineers", text: "Manual and automation testers to strengthen release quality." },
      { icon: "cloud", title: "DevOps & cloud", text: "Engineers to automate pipelines and manage cloud infrastructure." },
      { icon: "chart", title: "Data & AI", text: "Data engineers, analysts and ML specialists for data-driven projects." },
      { icon: "pen", title: "Designers", text: "UI/UX designers who slot into your product team." },
      { icon: "user", title: "Tech leads", text: "Senior engineers and architects to guide critical work." },
    ],
    stack: [
      { group: "Web", items: ["React", "Angular", "Vue", "Node.js", ".NET", "Java", "PHP"] },
      { group: "Mobile", items: ["Swift", "Kotlin", "Flutter", "React Native"] },
      { group: "Data & cloud", items: ["Python", "Spark", "AWS", "Azure", "Kubernetes"] },
    ],
    process: [
      { title: "Share requirements", text: "Tell us the roles, skills, seniority and timeline you need." },
      { title: "Get profiles", text: "Receive pre-vetted, matched candidates within 48 hours." },
      { title: "Interview", text: "Meet candidates and choose the people you want on your team." },
      { title: "Onboard & scale", text: "Experts join your team; add or swap people as needs change." },
    ],
    reasons: [
      { title: "Speed", text: "Start in days instead of the months a hire usually takes." },
      { title: "Rigorous vetting", text: "Technical tests, live coding and communication checks." },
      { title: "No admin burden", text: "We handle contracts, payroll, equipment and HR." },
      { title: "Replacement guarantee", text: "Not the right fit? We'll replace them at no extra cost." },
    ],
    faq: [
      { q: "How is staff augmentation different from a dedicated team?", a: "With staff augmentation you add individual experts to your existing team and manage them directly. A dedicated team is a complete unit with its own delivery lead." },
      { q: "How fast can someone start?", a: "Usually within 1–2 weeks of approving a candidate, sometimes sooner." },
      { q: "What if a specialist isn't a good fit?", a: "Tell us and we'll provide a replacement quickly, with handover at no extra cost." },
      { q: "Can we hire them permanently later?", a: "Yes, we offer a transparent contract-to-hire option." },
    ],
  },
  {
    slug: "product-discovery",
    label: "Product Discovery",
    group: "Engagement Models",
    icon: "target",
    tagline: "Business analysis and solution architecture",
    title: "Product Discovery",
    description:
      "Product discovery services — business analysis, user research, prototyping and solution architecture to de-risk your product before you build.",
    subtitle:
      "Validate your idea before you invest in building it. In a few focused weeks we turn your vision into a tested prototype, a clear scope, a solution architecture and a reliable estimate.",
    visual: "board",
    badges: ["4–6 weeks", "Clear estimate"],
    stats: [
      { value: "4–6 wks", label: "Typical discovery length" },
      { value: "±10%", label: "Estimate accuracy after discovery" },
      { value: "1", label: "Clickable prototype to test with users" },
    ],
    capabilities: [
      { icon: "briefcase", title: "Business analysis", text: "Clarify goals, users, business model and the requirements that really matter." },
      { icon: "users", title: "User research", text: "Interviews and testing to confirm the problem is worth solving." },
      { icon: "map", title: "Scope & roadmap", text: "An MVP scope and phased roadmap prioritised by value and effort." },
      { icon: "pen", title: "Prototype", text: "A clickable prototype to test with users and pitch to investors." },
      { icon: "network", title: "Solution architecture", text: "Technology choices, integrations and an architecture that scales." },
      { icon: "calendar", title: "Estimate & plan", text: "A detailed estimate, timeline and team plan you can budget against." },
    ],
    stack: [
      { group: "Workshops", items: ["Lean Canvas", "Event Storming", "Story Mapping", "Jobs-to-be-Done"] },
      { group: "Design", items: ["Figma", "FigJam", "Maze"] },
      { group: "Documentation", items: ["Confluence", "Jira", "C4 diagrams", "Notion"] },
    ],
    process: [
      { title: "Kick-off", text: "Align on vision, goals, users and success metrics with your stakeholders." },
      { title: "Research & define", text: "Market and user research, requirements and an MVP scope." },
      { title: "Prototype & architect", text: "A clickable prototype plus the technical architecture behind it." },
      { title: "Plan", text: "Final estimate, roadmap and team plan — ready to start building." },
    ],
    reasons: [
      { title: "De-risk your investment", text: "Find problems on paper, where they're cheap to fix." },
      { title: "Investor-ready", text: "A prototype and plan that help you raise funding." },
      { title: "Accurate budgets", text: "Estimates based on real analysis, not guesswork." },
      { title: "No lock-in", text: "The outputs are yours to build with us or anyone else." },
    ],
    faq: [
      { q: "Why do we need a discovery phase?", a: "It aligns everyone on what to build, uncovers risks early and produces an estimate you can trust — saving time and money during development." },
      { q: "What do we get at the end?", a: "A product vision, prioritised scope, clickable prototype, solution architecture, estimate and delivery roadmap." },
      { q: "Can we use the results with another vendor?", a: "Yes. All discovery outputs belong to you." },
      { q: "Is discovery only for new products?", a: "No — it's also valuable before major new features or a modernisation of an existing product." },
    ],
  },
  {
    slug: "custom-software-development",
    label: "Custom Software Development",
    group: "Engagement Models",
    icon: "code",
    tagline: "Tailored solutions for web and mobile",
    title: "Custom Software Development",
    description:
      "Custom software development — tailored web, mobile and cloud solutions built around your business processes, from idea to launch and beyond.",
    subtitle:
      "Off-the-shelf software makes you work its way. We build tailored web, mobile and cloud solutions around your business — automating your processes and giving you an edge competitors can't buy.",
    visual: "web",
    badges: ["Built for you", "Full ownership"],
    stats: deliveryStats,
    capabilities: [
      { icon: "cloud", title: "Web & cloud software", text: "Business platforms, SaaS products and portals built for scale." },
      { icon: "phone", title: "Mobile apps", text: "Native and cross-platform apps for customers and field teams." },
      { icon: "chart", title: "ERP & CRM systems", text: "Custom systems that fit your workflows instead of fighting them." },
      { icon: "network", title: "Integrations & APIs", text: "Connect the tools you already use into one smooth workflow." },
      { icon: "pulse", title: "Legacy modernisation", text: "Upgrade ageing systems without disrupting the business that runs on them." },
      { icon: "sparkle", title: "AI-powered features", text: "Automation, smart search and assistants built into your software." },
    ],
    stack: [
      { group: "Web & back end", items: ["React", "Next.js", "Node.js", ".NET", "Python", "Java"] },
      { group: "Mobile", items: ["Swift", "Kotlin", "Flutter", "React Native"] },
      { group: "Cloud & data", items: ["AWS", "Azure", "PostgreSQL", "Kubernetes", "OpenAI"] },
    ],
    process: [
      { title: "Discovery", text: "Understand your business, users and goals; define scope and estimate." },
      { title: "Design", text: "UX research, prototypes and a solution architecture built to last." },
      { title: "Development", text: "Agile sprints with demos, automated testing and continuous delivery." },
      { title: "Launch & evolve", text: "Go-live, training, support and ongoing improvements." },
    ],
    reasons: [
      { title: "Fits your business", text: "Software shaped around your processes, not the other way round." },
      { title: "One accountable partner", text: "Strategy, design, engineering and support from one team." },
      { title: "Predictable delivery", text: "Clear milestones, weekly demos and honest reporting." },
      { title: "Yours to keep", text: "Full IP ownership, documentation and no vendor lock-in." },
    ],
    faq: [
      { q: "Is custom software worth it compared with off-the-shelf tools?", a: "When your processes are a competitive advantage — or tools force costly workarounds — custom software usually pays back quickly. We'll tell you honestly if an existing product is good enough." },
      { q: "How do you price custom projects?", a: "Fixed price for well-defined scopes, or time-and-materials for evolving products. Discovery gives you a reliable estimate either way." },
      { q: "Do you provide support after launch?", a: "Yes — maintenance, monitoring, updates and new features under a flexible support plan." },
      { q: "Can you work with our in-house team?", a: "Absolutely. We can lead delivery, or integrate with and strengthen your existing team." },
    ],
  },
];

export const serviceCollection: Collection = {
  base: "/services",
  name: "Services",
  kind: "Software development",
  pages: services,
  groups: ["Mobile Development", "Web Development", "Additional Services", "Engagement Models"],
  theme: (s) => groupTheme[s.group as ServiceGroup],
  copy: {
    capabilities: { eyebrow: "What we deliver", title: (s) => `Our ${s.label} services` },
    stack: { eyebrow: "Technology", title: "The stack we build with", text: "Proven, well-supported tools chosen for your product — not for our convenience." },
    related: "Explore related services",
  },
};

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
export const servicePath = (s: Service) => `/services/${s.slug}`;

/** other names the same page appears under (e.g. in the footer service catalogue) */
const aliases: Record<string, string[]> = {
  "android-app-development": ["Android Development"],
  "front-end-development": ["Frontend Development"],
  "back-end-development": ["Backend Development"],
  "devops-services": ["Cost-saving DevOps"],
  "software-testing": ["Quality Assurance"],
  "dedicated-team": ["Dedicated Development Team"],
  "custom-software-development": ["Bespoke Software Development", "Custom Software"],
};

/** label → URL, used by the Services mega menu and the footer */
export const servicePageHrefs: Record<string, string> = Object.fromEntries(
  services.flatMap((s) => [s.label, ...(aliases[s.slug] ?? [])].map((label) => [label, servicePath(s)])),
);
