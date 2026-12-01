/**
 * Content for the AI service pages under /ai/<slug>.
 * Each entry is turned into a full page by `buildPage` (see ai-pages.ts).
 * Items marked PLACEHOLDER must be replaced with real Zinopha content before launch.
 */
import type { WorkshopContent } from "./workshop";

export type AiGroup = "AI Consulting" | "AI Services" | "Agentic AI" | "Generative AI";

export type ServiceDef = {
  /** label exactly as it appears in the AI menu */
  label: string;
  group: AiGroup;
  slug: string;
  title: string;
  description: string;
  subtitle: string;
  primaryLabel?: string;
  why: WorkshopContent["why"];
  approach: Omit<WorkshopContent["approach"], "cta">;
  deliverables: WorkshopContent["deliverables"];
  cta: { text: string; title: string; button?: string };
  faq: { subtitle: string; items: { q: string; a: string }[] };
};

export const serviceDefs: ServiceDef[] = [
  /* ---------------------------------------------------------------- */
  {
    label: "Custom AI Solution Audit",
    group: "AI Consulting",
    slug: "custom-ai-solution-audit",
    title: "Custom AI Solution Audit",
    description:
      "An independent audit of your AI solution: model quality, data pipelines, architecture, security and cost — with a prioritised plan to fix what's holding it back.",
    subtitle:
      "Get an independent, expert review of your existing AI solution — from model accuracy and data pipelines to security, scalability and running costs — and a clear plan to make it reliable in production.",
    primaryLabel: "Book an audit",
    why: {
      title: "Why Audit Your AI Solution",
      subtitle: "Most AI systems work in a demo. An audit makes sure yours keeps working at scale, safely and at a sensible cost.",
      points: [
        { title: "Find hidden weaknesses", text: "Uncover accuracy gaps, data drift, brittle prompts and edge cases before your customers do." },
        { title: "Reduce running costs", text: "Spot oversized models, wasted tokens and inefficient infrastructure that quietly inflate your monthly bill." },
        { title: "Strengthen security", text: "Check how sensitive data flows through your system and close gaps in access control, logging and compliance." },
        { title: "Plan with confidence", text: "Leave with a ranked list of fixes so your team knows exactly what to tackle first and why." },
      ],
      // PLACEHOLDER — describe your real audit format
      stats: [
        { value: "2 weeks", title: "Typical audit length", text: "Enough time for a thorough review without stalling your roadmap." },
        { value: "5", title: "Areas reviewed", text: "Models, data, architecture, security and cost — covered end to end." },
        { value: "1", title: "Prioritised action plan", text: "A single, ranked list of fixes with effort and impact for each." },
      ],
    },
    approach: {
      title: "How the AI Audit Works",
      subtitle: "A structured review that looks at your solution from every angle, then turns findings into practical next steps.",
      steps: [
        { title: "Scope and access", text: "We agree on goals, success criteria and which parts of the system to review, then set up secure, read-only access to code, models, data samples and dashboards." },
        { title: "Technical deep dive", text: "Our engineers review model performance, prompts, data pipelines, architecture, infrastructure and integrations, testing behaviour against real-world scenarios and edge cases." },
        { title: "Risk and cost analysis", text: "We assess security, privacy, compliance and reliability risks, and break down where your compute and API spend actually goes." },
        { title: "Findings and roadmap", text: "We present clear findings in plain language and a prioritised roadmap of fixes, each with expected impact, effort and owner." },
      ],
    },
    deliverables: {
      title: "AI Audit Deliverables",
      subtitle: "Everything you need to understand the health of your AI solution and improve it with confidence.",
      variant: "rows",
      items: [
        { title: "Technical audit report", points: ["Model accuracy and robustness review", "Data pipeline and quality assessment", "Architecture and scalability findings"] },
        { title: "Risk and cost assessment", points: ["Security, privacy and compliance gaps", "Reliability and monitoring review", "Breakdown of compute and API spend"] },
        { title: "Prioritised improvement roadmap", points: ["Ranked list of fixes by impact and effort", "Quick wins you can ship immediately", "Longer-term recommendations and estimates"] },
      ],
    },
    cta: { text: "Book a custom AI solution audit and get an honest, expert view of what's working, what isn't, and how to fix it.", title: "Is your AI solution ready to scale?" },
    faq: {
      subtitle: "Common questions about auditing an existing AI solution.",
      items: [
        { q: "What kind of AI solutions can you audit?", a: "Machine learning models, LLM-based apps and chatbots, RAG systems, recommendation engines and computer-vision solutions — whether built in-house or by another vendor." },
        { q: "Do you need access to our production systems?", a: "We prefer read-only access to code, configuration, logs and representative data samples. Everything can happen in a staging environment if you prefer." },
        { q: "Will you fix the issues you find?", a: "The audit stands on its own, but if you'd like help, our team can implement the recommendations or support your engineers while they do." },
        { q: "Is the audit confidential?", a: "Yes. We're happy to sign an NDA before any access is granted, and findings are shared only with the people you choose." },
      ],
    },
  },

  /* ---------------------------------------------------------------- */
  {
    label: "AI Development Services",
    group: "AI Services",
    slug: "ai-development-services",
    title: "AI Development Services",
    description:
      "Custom AI development services from Zinopha: we design, build and integrate AI solutions — from intelligent automation to predictive analytics — that solve real business problems.",
    subtitle:
      "We design, build and integrate custom AI solutions that automate work, unlock insights from your data and create smarter products — engineered for production from day one.",
    why: {
      title: "Why Build AI with Zinopha",
      subtitle: "We combine business understanding with solid engineering, so your AI solution delivers value long after launch.",
      variant: "cards",
      points: [
        { icon: "target", title: "Business-first approach", text: "Every project starts with a clear business goal and success metric, not with a model looking for a problem." },
        { icon: "code", title: "Production-grade engineering", text: "Clean architecture, testing, monitoring and CI/CD so your AI runs reliably in the real world, not just in a notebook." },
        { icon: "shield", title: "Secure by design", text: "Data protection, access control and responsible-AI practices are built into every stage of development." },
        { icon: "rocket", title: "Fast time to value", text: "We validate ideas quickly with a proof of concept, then scale what works in short, transparent iterations." },
      ],
    },
    approach: {
      title: "Our AI Development Process",
      subtitle: "A proven, iterative process that takes your AI idea from concept to a scalable production solution.",
      steps: [
        { title: "Discovery and strategy", text: "We clarify the business problem, review your data and systems, and define the success metrics and scope for your AI solution." },
        { title: "Proof of concept", text: "We build a focused prototype on real data to prove the approach works and to estimate the value before you commit to a full build." },
        { title: "Development and integration", text: "We engineer the full solution — models, APIs, user interface and integrations with your existing tools — in short iterations with regular demos." },
        { title: "Launch and improvement", text: "We deploy to production with monitoring in place, then keep improving accuracy, speed and cost as real usage data comes in." },
      ],
    },
    deliverables: {
      title: "AI Solutions We Build",
      subtitle: "From smart automation to predictive insights, we build AI that fits the way your business works.",
      variant: "cards",
      items: [
        { icon: "sparkle", title: "Intelligent automation", text: "AI that handles repetitive tasks like data entry, classification and routing so your team can focus on higher-value work." },
        { icon: "chart", title: "Predictive analytics", text: "Forecasting models for demand, churn, risk and revenue that help you act before problems appear." },
        { icon: "doc", title: "Document processing", text: "Extract, classify and validate data from invoices, contracts and forms with high accuracy." },
        { icon: "users", title: "Personalisation engines", text: "Recommendations and tailored experiences that increase engagement and conversion." },
        { icon: "globe", title: "Computer vision", text: "Image and video analysis for quality checks, inspections, identification and monitoring." },
        { icon: "database", title: "AI-ready data platforms", text: "Data pipelines and storage that give your AI clean, reliable data to learn from." },
      ],
    },
    cta: { text: "Tell us about your idea and we'll show you how AI can solve it — with a clear plan, timeline and estimate.", title: "Have an AI project in mind?" },
    faq: {
      subtitle: "Common questions about working with us on AI development.",
      items: [
        { q: "How long does an AI project take?", a: "A proof of concept usually takes a few weeks. A full production solution typically takes a few months, depending on scope, data readiness and integrations." },
        { q: "Do we need a lot of data to start?", a: "Not always. Many solutions can start with modest data or use pre-trained models. We'll assess what you have during discovery and suggest the best approach." },
        { q: "Who owns the code and models?", a: "You do. All source code, trained models and documentation are handed over to you under the terms of our agreement." },
        { q: "Can you work with our in-house team?", a: "Yes. We can lead the project end to end, or work alongside your engineers and share knowledge as we go." },
      ],
    },
  },

  /* ---------------------------------------------------------------- */
  {
    label: "ML Development Services",
    group: "AI Services",
    slug: "ml-development-services",
    title: "Machine Learning Development Services",
    description:
      "Machine learning development services: custom ML models for prediction, classification, recommendations and anomaly detection, deployed with MLOps for reliable performance.",
    subtitle:
      "Turn your data into accurate predictions and smarter decisions with custom machine learning models — built, trained, deployed and monitored by experienced ML engineers.",
    why: {
      title: "Why Choose Our ML Development Services",
      subtitle: "We build machine learning that performs in production, not just in experiments.",
      points: [
        { title: "Models built for your data", text: "We design and train models around your specific data and business question instead of forcing a generic solution." },
        { title: "Accuracy you can measure", text: "Clear evaluation metrics and baselines show exactly how well the model performs and how it improves over time." },
        { title: "MLOps from the start", text: "Automated training, versioning, deployment and monitoring keep your models reliable as data changes." },
        { title: "Explainable results", text: "We make model decisions understandable, so your team and stakeholders can trust and act on them." },
      ],
      // PLACEHOLDER — describe your real engagement format
      stats: [
        { value: "4–6 wks", title: "To a working model", text: "A typical timeline from data review to a first validated model." },
        { value: "24/7", title: "Model monitoring", text: "Automated checks for accuracy, drift and data quality once your model is live." },
        { value: "100%", title: "Code & model ownership", text: "Everything we build is handed over to you, fully documented." },
      ],
    },
    approach: {
      title: "Our ML Development Lifecycle",
      subtitle: "From raw data to a monitored production model, every step is designed for reliability.",
      steps: [
        { title: "Data assessment", text: "We explore your data, check its quality and coverage, and confirm whether it can answer the business question you care about." },
        { title: "Feature engineering and modelling", text: "We prepare features, test several modelling approaches and pick the one that delivers the best balance of accuracy, speed and simplicity." },
        { title: "Validation and testing", text: "We evaluate the model on unseen data, test edge cases and check for bias, so you know how it will behave in the real world." },
        { title: "Deployment and MLOps", text: "We deploy the model behind a reliable API or into your systems, with automated retraining, versioning and drift monitoring." },
      ],
    },
    deliverables: {
      title: "What You Get",
      subtitle: "A complete, production-ready machine learning solution — not just a model file.",
      variant: "checks",
      items: [
        { title: "Trained and validated model", text: "A machine learning model tuned to your data, with documented accuracy, limitations and evaluation results." },
        { title: "Production API or integration", text: "The model served through a secure, scalable API or embedded directly into your existing applications and workflows." },
        { title: "MLOps pipeline", text: "Automated data validation, retraining, versioning and deployment so the model stays accurate as your data evolves." },
        { title: "Monitoring and documentation", text: "Dashboards for performance and drift, plus clear documentation so your team can operate and extend the solution." },
      ],
    },
    cta: { text: "Share your data challenge with us and get a clear view of what machine learning can achieve — and what it will take.", title: "Ready to put your data to work?" },
    faq: {
      subtitle: "Common questions about machine learning development.",
      items: [
        { q: "What problems can machine learning solve?", a: "Typical examples include demand forecasting, churn prediction, fraud and anomaly detection, recommendations, pricing optimisation, and classification of text or images." },
        { q: "How do you measure model quality?", a: "We agree on business-relevant metrics up front — such as precision, recall or forecast error — and compare the model against a simple baseline so the improvement is clear." },
        { q: "What happens when our data changes?", a: "Our MLOps setup monitors data and model drift and can retrain automatically or alert your team when performance drops." },
        { q: "Which cloud platforms do you work with?", a: "We work with major cloud platforms and on-premise environments, and choose tools that fit your existing infrastructure and policies." },
      ],
    },
  },

  /* ---------------------------------------------------------------- */
  {
    label: "GenAI Development",
    group: "AI Services",
    slug: "genai-development",
    title: "Generative AI Development",
    description:
      "Generative AI development services: custom LLM-powered applications, copilots, content tools and workflow automation — built securely on your data.",
    subtitle:
      "Build generative AI applications that write, summarise, analyse and automate — powered by large language models and grounded in your own business data, with security and cost control built in.",
    why: {
      title: "Why Build Generative AI with Us",
      subtitle: "Generative AI can transform how your teams work — when it's accurate, secure and properly integrated.",
      variant: "cards",
      points: [
        { icon: "sparkle", title: "Practical use cases first", text: "We focus on GenAI applications that save real time or create real revenue, not experiments that never leave the lab." },
        { icon: "database", title: "Grounded in your data", text: "We connect models to your documents and systems so answers are accurate, current and specific to your business." },
        { icon: "lock", title: "Enterprise-grade safety", text: "Guardrails, access control, data privacy and output checks keep your GenAI solution safe to use at scale." },
        { icon: "chart", title: "Cost under control", text: "Smart model choice, caching and prompt optimisation keep usage costs predictable as adoption grows." },
      ],
    },
    approach: {
      title: "How We Deliver Generative AI",
      subtitle: "A clear path from idea to a secure, reliable GenAI application your team actually uses.",
      steps: [
        { title: "Use case and model selection", text: "We pick the highest-value use case, define what good output looks like, and select the right models for quality, speed and cost." },
        { title: "Prototype and evaluate", text: "We build a working prototype on your data and test it against real examples, measuring accuracy, tone and safety." },
        { title: "Build and integrate", text: "We develop the full application — interface, prompts, retrieval, guardrails and integrations with your existing tools." },
        { title: "Launch and optimise", text: "We roll out to users with monitoring for quality, usage and cost, then refine prompts and models based on real feedback." },
      ],
    },
    deliverables: {
      title: "Generative AI Solutions We Build",
      subtitle: "Custom GenAI applications designed around your workflows and your data.",
      variant: "cards",
      items: [
        { icon: "chat", title: "AI copilots and assistants", text: "In-app assistants that help employees or customers find answers, draft content and complete tasks faster." },
        { icon: "doc", title: "Content generation", text: "Tools that draft emails, reports, product descriptions and marketing copy in your brand voice." },
        { icon: "folder", title: "Document summarisation", text: "Turn long contracts, reports and transcripts into clear summaries and key points in seconds." },
        { icon: "code", title: "Workflow automation", text: "LLM-powered steps that read, decide and act inside your existing business processes." },
        { icon: "database", title: "Knowledge search", text: "Natural-language search across your documents, wikis and databases with cited answers." },
        { icon: "chart", title: "Data analysis assistants", text: "Ask questions about your data in plain language and get charts, insights and explanations." },
      ],
    },
    cta: { text: "Let's find the generative AI use case with the biggest impact for your business and build it the right way.", title: "Ready to build with generative AI?" },
    faq: {
      subtitle: "Common questions about generative AI development.",
      items: [
        { q: "Which language models do you use?", a: "We work with leading commercial and open-source models and choose based on your quality, privacy, latency and cost requirements — often combining more than one." },
        { q: "Is our data used to train public models?", a: "No. We design solutions so your data stays private, using enterprise agreements, private deployments or self-hosted models where needed." },
        { q: "How do you stop the AI from making things up?", a: "We ground answers in your own data, add citation and validation steps, and set clear guardrails so the system says when it doesn't know." },
        { q: "How much does it cost to run?", a: "Running costs depend on usage and model choice. We estimate them during the prototype stage and optimise prompts and caching to keep them predictable." },
      ],
    },
  },

  /* ---------------------------------------------------------------- */
  {
    label: "Data Science",
    group: "AI Services",
    slug: "data-science",
    title: "Data Science Services",
    description:
      "Data science services that turn raw data into decisions: analytics, forecasting, experimentation and statistical modelling delivered by experienced data scientists.",
    subtitle:
      "Turn scattered data into clear answers. Our data scientists analyse, model and visualise your data so you can forecast with confidence and make better decisions faster.",
    why: {
      title: "Why Work with Our Data Scientists",
      subtitle: "We focus on the questions that matter to your business and answer them with rigour and clarity.",
      points: [
        { title: "Questions before tools", text: "We start from the decisions you need to make, then choose the analysis and methods that answer them best." },
        { title: "Rigorous methods", text: "Sound statistics, proper validation and honest uncertainty mean you can trust the results." },
        { title: "Clear communication", text: "Insights are presented in plain language and visual dashboards that non-technical teams can act on." },
        { title: "Built to repeat", text: "Analyses become reusable pipelines and dashboards, so insights stay up to date without manual work." },
      ],
      // PLACEHOLDER — describe your real engagement format
      stats: [
        { value: "2–4 wks", title: "To first insights", text: "A typical timeline for an initial analysis on a well-defined question." },
        { value: "1", title: "Single source of truth", text: "Clean, connected data that every team can rely on." },
        { value: "Live", title: "Automated dashboards", text: "Key metrics refresh automatically — no more manual spreadsheets." },
      ],
    },
    approach: {
      title: "Our Data Science Approach",
      subtitle: "A clear, collaborative process from business question to actionable insight.",
      steps: [
        { title: "Frame the question", text: "We work with your team to define the business question, the decisions it supports and how success will be measured." },
        { title: "Collect and prepare data", text: "We bring together data from your systems, clean it, fill gaps and build a reliable foundation for analysis." },
        { title: "Analyse and model", text: "We explore patterns, run statistical tests and build forecasting or segmentation models that answer the question." },
        { title: "Visualise and operationalise", text: "We share findings through clear reports and dashboards, and automate the pipeline so results stay current." },
      ],
    },
    deliverables: {
      title: "Data Science Deliverables",
      subtitle: "Practical outputs your team can use every day, not just a one-off presentation.",
      variant: "rows",
      items: [
        { title: "Analysis and insights report", points: ["Clear answers to your business questions", "Key drivers, trends and segments explained", "Recommendations with expected impact"] },
        { title: "Models and forecasts", points: ["Forecasting, segmentation or scoring models", "Documented accuracy and assumptions", "Scenario and what-if analysis"] },
        { title: "Dashboards and data pipelines", points: ["Interactive dashboards for key metrics", "Automated, documented data pipelines", "Training so your team can self-serve"] },
      ],
    },
    cta: { text: "Bring us your toughest data question and we'll help you turn it into a clear, evidence-based answer.", title: "Want clearer answers from your data?" },
    faq: {
      subtitle: "Common questions about our data science services.",
      items: [
        { q: "What's the difference between data science and machine learning?", a: "Data science is the broader practice of turning data into insight — analysis, statistics, visualisation and modelling. Machine learning is one set of tools within it, used when you need automated predictions." },
        { q: "Our data is messy. Can you still help?", a: "Yes — that's very common. Data preparation is a standard part of every project, and we'll flag any gaps that limit what's possible." },
        { q: "Which tools do you use?", a: "We use industry-standard languages and libraries for analysis and modelling, and fit dashboards into the BI tools your team already uses where possible." },
        { q: "Can you train our team?", a: "Yes. We can run hands-on sessions so your team understands the analysis and can maintain dashboards and models themselves." },
      ],
    },
  },

  /* ---------------------------------------------------------------- */
  {
    label: "AI Chatbots & Assistants",
    group: "Generative AI",
    slug: "ai-chatbots-assistants",
    title: "AI Chatbots & Virtual Assistants",
    description:
      "Custom AI chatbots and virtual assistants for customer support, sales and internal teams — accurate, on-brand and connected to your systems.",
    subtitle:
      "Give customers and employees instant, accurate help around the clock with AI chatbots and assistants that understand context, speak in your brand voice and connect to your systems.",
    why: {
      title: "Why Invest in an AI Assistant",
      subtitle: "Modern AI assistants do far more than answer FAQs — they resolve requests and complete tasks.",
      variant: "cards",
      points: [
        { icon: "chat", title: "Always-on support", text: "Answer customer and employee questions instantly, day or night, across web, mobile and messaging channels." },
        { icon: "database", title: "Accurate, grounded answers", text: "Responses come from your own knowledge base and systems, with clear hand-off to a human when needed." },
        { icon: "sparkle", title: "Tasks, not just answers", text: "Assistants can book appointments, track orders, update records and trigger workflows on the user's behalf." },
        { icon: "chart", title: "Measurable impact", text: "Track resolution rates, satisfaction and time saved to see exactly what your assistant delivers." },
      ],
    },
    approach: {
      title: "How We Build Your AI Assistant",
      subtitle: "From conversation design to launch, we build assistants people actually enjoy using.",
      steps: [
        { title: "Define goals and conversations", text: "We identify the most common requests, the tasks the assistant should handle and when it should hand over to a person." },
        { title: "Connect knowledge and systems", text: "We connect the assistant to your help content, product data and business systems so it can answer accurately and take action." },
        { title: "Design, build and test", text: "We design the personality and tone, build the assistant, and test it against real questions to tune accuracy and safety." },
        { title: "Launch and improve", text: "We launch on your chosen channels, monitor conversations and keep improving answers based on real usage." },
      ],
    },
    deliverables: {
      title: "What Your AI Assistant Includes",
      subtitle: "A complete conversational solution, ready for your customers and your team.",
      variant: "checks",
      items: [
        { title: "Custom AI assistant", text: "An assistant trained on your knowledge and tuned to your brand voice, available on web, mobile or messaging apps." },
        { title: "System integrations", text: "Secure connections to your CRM, helpdesk, booking or order systems so the assistant can complete real tasks." },
        { title: "Human hand-off and guardrails", text: "Smooth escalation to live agents, plus safety rules that keep answers accurate and on-topic." },
        { title: "Analytics dashboard", text: "Insights into popular questions, resolution rates and satisfaction to guide continuous improvement." },
      ],
    },
    cta: { text: "Let's design an AI assistant that resolves more requests, delights your customers and frees up your team.", title: "Ready to launch your AI assistant?" },
    faq: {
      subtitle: "Common questions about AI chatbots and assistants.",
      items: [
        { q: "Which channels can the assistant work on?", a: "Your website, mobile app, popular messaging apps, internal chat tools and more — often all from a single assistant." },
        { q: "Can it hand over to a human agent?", a: "Yes. The assistant can pass the conversation, with full context, to a live agent whenever a request needs a person." },
        { q: "Does it support multiple languages?", a: "Yes. Modern language models handle many languages well, and we test quality in each language you need." },
        { q: "How do you keep answers accurate?", a: "Answers are grounded in your approved content, with guardrails, testing and monitoring to catch and correct issues quickly." },
      ],
    },
  },

  /* ---------------------------------------------------------------- */
  {
    label: "ChatGPT Integration",
    group: "Generative AI",
    slug: "chatgpt-integration",
    title: "ChatGPT Integration Services",
    description:
      "ChatGPT and LLM integration services: add conversational AI, content generation and smart automation to your apps, websites and business systems — securely.",
    subtitle:
      "Add the power of ChatGPT and other large language models to your products and internal tools — securely integrated with your data, systems and workflows.",
    why: {
      title: "Why Integrate ChatGPT with Zinopha",
      subtitle: "Calling an API is easy. Building a reliable, secure and cost-effective product around it takes experience.",
      points: [
        { title: "Secure integration", text: "We protect sensitive data with proper access control, data handling rules and enterprise-grade API setups." },
        { title: "Reliable output", text: "Prompt engineering, structured outputs and validation make responses consistent enough for real business use." },
        { title: "Connected to your systems", text: "We link the model to your databases, CRMs and tools so it can use real context and take real actions." },
        { title: "Predictable costs", text: "Usage limits, caching and the right model for each task keep spending under control as you scale." },
      ],
      // PLACEHOLDER — describe your real engagement format
      stats: [
        { value: "2–4 wks", title: "Typical integration", text: "A focused integration into one product or workflow, from kickoff to launch." },
        { value: "Any", title: "App or system", text: "Web and mobile apps, CRMs, helpdesks, internal tools and more." },
        { value: "Full", title: "Usage visibility", text: "Dashboards for usage, quality and spend from day one." },
      ],
    },
    approach: {
      title: "Our ChatGPT Integration Process",
      subtitle: "A fast, structured path from idea to a ChatGPT-powered feature in production.",
      steps: [
        { title: "Identify the use case", text: "We pinpoint where ChatGPT adds the most value in your product or workflow and define what a great result looks like." },
        { title: "Design prompts and data flow", text: "We design prompts, context and data flows, and decide what information the model can see and what actions it can take." },
        { title: "Integrate and secure", text: "We build the integration into your app or system, with authentication, rate limiting, logging and safety checks." },
        { title: "Test, launch and monitor", text: "We test against real scenarios, launch to users, and monitor quality, latency and cost so you can keep improving." },
      ],
    },
    deliverables: {
      title: "ChatGPT Integrations We Deliver",
      subtitle: "Practical ways to bring large language models into your business.",
      variant: "cards",
      items: [
        { icon: "chat", title: "Conversational features", text: "Chat interfaces inside your app or website that answer questions and guide users." },
        { icon: "doc", title: "Content and copy tools", text: "Generate, rewrite and translate content directly inside your CMS or internal tools." },
        { icon: "folder", title: "Summaries and insights", text: "Summarise tickets, calls, documents and feedback so teams see what matters faster." },
        { icon: "code", title: "Smart automation", text: "Let the model classify, extract and route information inside your existing workflows." },
        { icon: "users", title: "CRM and helpdesk add-ons", text: "Draft replies, suggest next steps and enrich records inside the tools your team already uses." },
        { icon: "lock", title: "Secure enterprise setup", text: "Private, compliant configuration with access control, logging and data-retention rules." },
      ],
    },
    cta: { text: "Tell us where you'd like to use ChatGPT and we'll show you the fastest, safest way to integrate it.", title: "Ready to add ChatGPT to your product?" },
    faq: {
      subtitle: "Common questions about ChatGPT and LLM integration.",
      items: [
        { q: "Is it safe to send our data to ChatGPT?", a: "With the right enterprise setup, your data isn't used to train public models. We also minimise what's shared and can use alternative or self-hosted models for highly sensitive data." },
        { q: "Can you integrate other models besides ChatGPT?", a: "Yes. We regularly work with several commercial and open-source language models and can switch or combine them as needs change." },
        { q: "How long does an integration take?", a: "A focused integration into a single product or workflow typically takes a few weeks. Larger, multi-system projects take longer." },
        { q: "Can it work with our existing app?", a: "Yes. We integrate into existing web and mobile apps, back-end systems and third-party tools through secure APIs." },
      ],
    },
  },

  /* ---------------------------------------------------------------- */
  {
    label: "Knowledge Base (RAG)",
    group: "Generative AI",
    slug: "knowledge-base-rag",
    title: "AI Knowledge Base (RAG) Development",
    description:
      "Retrieval-augmented generation (RAG) development: an AI knowledge base that answers questions from your documents with accurate, cited responses.",
    subtitle:
      "Turn your documents, wikis and databases into an AI knowledge base that answers questions instantly — with accurate, up-to-date responses and clear citations, powered by retrieval-augmented generation.",
    why: {
      title: "Why Build a RAG Knowledge Base",
      subtitle: "Your organisation's knowledge is valuable — but only if people can find it when they need it.",
      variant: "cards",
      points: [
        { icon: "database", title: "Answers from your own data", text: "RAG grounds every answer in your approved documents, so responses are specific to your business." },
        { icon: "doc", title: "Cited and verifiable", text: "Every answer links back to its source, so users can check the details and trust the result." },
        { icon: "lock", title: "Respects access rights", text: "Users only see answers drawn from documents they're allowed to access." },
        { icon: "rocket", title: "Always up to date", text: "New and updated documents are indexed automatically — no retraining required." },
      ],
    },
    approach: {
      title: "How We Build Your Knowledge Base",
      subtitle: "A reliable RAG pipeline, from your raw content to accurate, cited answers.",
      steps: [
        { title: "Audit your knowledge sources", text: "We map where your knowledge lives — documents, wikis, tickets, databases — and agree on what should be included and who can access it." },
        { title: "Ingest and index content", text: "We clean, split and index your content in a vector search system, keeping metadata and permissions intact." },
        { title: "Design retrieval and answers", text: "We tune search, ranking and prompts so the assistant finds the right passages and writes clear, cited answers." },
        { title: "Evaluate, launch and maintain", text: "We test answer quality on real questions, launch to users and keep content in sync as your knowledge grows." },
      ],
    },
    deliverables: {
      title: "What You Get",
      subtitle: "A complete, maintainable AI knowledge solution your teams can rely on.",
      variant: "checks",
      items: [
        { title: "RAG pipeline", text: "Automated ingestion, chunking and indexing of your content, with scheduled updates so the knowledge base stays current." },
        { title: "AI search and Q&A interface", text: "A chat or search experience — standalone or embedded in your tools — that answers questions with source citations." },
        { title: "Permission-aware access", text: "Integration with your identity system so each user only sees content they're authorised to view." },
        { title: "Quality evaluation framework", text: "Test sets and metrics to measure answer accuracy over time and catch issues before users do." },
      ],
    },
    cta: { text: "Give your team instant, trustworthy answers from your own knowledge — without digging through folders and wikis.", title: "Ready to unlock your company knowledge?" },
    faq: {
      subtitle: "Common questions about RAG knowledge bases.",
      items: [
        { q: "What is RAG?", a: "Retrieval-augmented generation is a technique where the AI first searches your own content for relevant information, then uses it to write an answer — so responses are accurate and specific to you." },
        { q: "Which content sources can you connect?", a: "Documents and PDFs, shared drives, wikis, help centres, ticketing systems, databases and more. We'll recommend the best starting set during the audit." },
        { q: "Do we need to retrain a model when content changes?", a: "No. New and updated content is simply re-indexed, so the knowledge base stays current without retraining." },
        { q: "How do you measure accuracy?", a: "We build a set of real questions with expected answers and track how often the system finds the right sources and answers correctly." },
      ],
    },
  },

  /* ---------------------------------------------------------------- */
  {
    label: "Media Generation",
    group: "Generative AI",
    slug: "media-generation",
    title: "AI Media Generation",
    description:
      "AI media generation solutions: create on-brand images, video, voice and design assets at scale with custom generative AI workflows.",
    subtitle:
      "Create on-brand images, video, voice-overs and design assets at scale with custom generative AI workflows — faster production, consistent quality and full creative control.",
    why: {
      title: "Why Use AI for Media Generation",
      subtitle: "Generative media lets small teams produce more creative content, faster — without losing brand consistency.",
      points: [
        { title: "Produce content at scale", text: "Generate hundreds of product images, banners or video variations in the time it takes to make a few by hand." },
        { title: "Stay on brand", text: "Custom styles, templates and guardrails keep every asset consistent with your brand guidelines." },
        { title: "Personalise for every audience", text: "Create tailored visuals and messages for different markets, segments and channels automatically." },
        { title: "Keep humans in control", text: "Review and approval steps make sure only the best, compliant content is published." },
      ],
      // PLACEHOLDER — describe your real engagement format
      stats: [
        { value: "4", title: "Media types", text: "Images, video, voice and design assets — from a single workflow." },
        { value: "Brand", title: "Style consistency", text: "Custom styles and templates tuned to your guidelines." },
        { value: "Built-in", title: "Review and approval", text: "Every asset can pass a human check before it goes live." },
      ],
    },
    approach: {
      title: "How We Build Your Media Workflow",
      subtitle: "From creative brief to automated production pipeline.",
      steps: [
        { title: "Define formats and brand rules", text: "We identify the assets you create most, the channels they're used on, and the brand rules every output must follow." },
        { title: "Select and tune models", text: "We choose the right generative models for images, video or voice and tune styles and templates to match your brand." },
        { title: "Build the production pipeline", text: "We build a workflow that takes briefs or product data in and produces ready-to-review assets out, integrated with your tools." },
        { title: "Review, launch and scale", text: "We add approval steps, launch with your team and expand to new formats and channels as results prove out." },
      ],
    },
    deliverables: {
      title: "AI Media Solutions We Build",
      subtitle: "Generative media workflows tailored to your creative and marketing needs.",
      variant: "cards",
      items: [
        { icon: "folder", title: "Product imagery", text: "Generate lifestyle shots, backgrounds and variations for e-commerce catalogues at scale." },
        { icon: "video", title: "Video generation", text: "Create short videos, animations and personalised clips for social, ads and onboarding." },
        { icon: "mic", title: "Voice and audio", text: "Natural voice-overs and narration in multiple languages for videos, apps and training." },
        { icon: "pen", title: "Design assets", text: "Banners, social posts and ad creatives generated from templates and brand rules." },
        { icon: "globe", title: "Localisation", text: "Adapt visuals and voice-overs for different markets and languages automatically." },
        { icon: "shield", title: "Brand and safety controls", text: "Style guides, content filters and approval workflows that protect your brand." },
      ],
    },
    cta: { text: "Let's build a generative media workflow that multiplies your creative output while keeping every asset on brand.", title: "Ready to scale your content production?" },
    faq: {
      subtitle: "Common questions about AI media generation.",
      items: [
        { q: "Who owns the generated content?", a: "Ownership depends on the models and licences used. We choose tools with commercial-use terms that fit your needs and explain the implications clearly." },
        { q: "Can the AI match our brand style?", a: "Yes. We tune styles, templates and prompts — and can train on your approved brand assets — so outputs stay consistent." },
        { q: "Is AI-generated media safe to publish?", a: "We add content filters and human approval steps so nothing is published without review, reducing brand and legal risk." },
        { q: "Can it plug into our existing tools?", a: "Yes. We can connect the workflow to your design tools, CMS, product catalogue or marketing platforms." },
      ],
    },
  },

  /* ================================================================ */
  /* Agentic AI                                                       */
  /* ================================================================ */
  {
    label: "Custom AI Agent",
    group: "Agentic AI",
    slug: "custom-ai-agent",
    title: "Custom AI Agent Development",
    description:
      "Custom AI agent development: autonomous, tool-using AI agents that plan, act and complete multi-step business tasks across your systems — with human oversight built in.",
    subtitle:
      "Build AI agents that do more than chat — they plan, use your tools and complete multi-step tasks across your systems, with clear guardrails and a human in the loop wherever it matters.",
    why: {
      title: "Why Build Custom AI Agents",
      subtitle: "Agents take AI from answering questions to getting work done — when they're designed for reliability and control.",
      variant: "cards",
      points: [
        { icon: "sparkle", title: "Automate multi-step work", text: "Agents break a goal into steps, call the right tools and finish tasks that used to need several people and systems." },
        { icon: "globe", title: "Connected to your systems", text: "We connect agents to your CRM, ERP, databases, email and APIs so they can read context and take real actions." },
        { icon: "shield", title: "Guardrails and oversight", text: "Permissions, approval steps and full action logs keep every agent decision transparent and under your control." },
        { icon: "chart", title: "Measurable outcomes", text: "We track task success, time saved and cost per task, so you can see exactly what each agent delivers." },
      ],
    },
    approach: {
      title: "How We Build Your AI Agent",
      subtitle: "A careful, step-by-step path from a single task to a reliable agent in production.",
      steps: [
        { title: "Choose the right task", text: "We find a high-value, well-defined task where an agent can safely help, and agree on what success and failure look like." },
        { title: "Design tools and permissions", text: "We define which systems the agent can access, what actions it may take, and where a human must approve before it continues." },
        { title: "Build and evaluate", text: "We build the agent's reasoning, memory and tool use, then test it against realistic scenarios and edge cases until it behaves reliably." },
        { title: "Deploy and supervise", text: "We launch with monitoring, action logs and alerts, then expand the agent's responsibilities as it earns trust." },
      ],
    },
    deliverables: {
      title: "What You Get",
      subtitle: "A production-ready AI agent with everything you need to run it safely.",
      variant: "checks",
      items: [
        { title: "Custom AI agent", text: "An agent designed around your workflow, able to plan, use tools and complete multi-step tasks on its own or alongside your team." },
        { title: "Tool and system integrations", text: "Secure connections to the APIs, databases and business apps the agent needs, with scoped permissions for each action." },
        { title: "Human-in-the-loop controls", text: "Approval steps, escalation rules and the ability to pause or override the agent at any time." },
        { title: "Monitoring and evaluation", text: "Dashboards and test suites that track task success, errors, cost and behaviour over time." },
      ],
    },
    cta: { text: "Tell us which task eats up your team's time and we'll show you how an AI agent could take it on — safely.", title: "Ready to put an AI agent to work?" },
    faq: {
      subtitle: "Common questions about custom AI agents.",
      items: [
        { q: "What's the difference between a chatbot and an AI agent?", a: "A chatbot mainly answers questions. An AI agent can plan steps, use tools and systems, and complete tasks — like updating records, preparing reports or processing requests." },
        { q: "How do you keep agents from making mistakes?", a: "We limit what each agent can access, add approval steps for important actions, log every decision, and test thoroughly before and after launch." },
        { q: "Which platforms do you build agents on?", a: "We build on major cloud agent platforms as well as open-source frameworks, and recommend the option that best fits your stack, security needs and budget." },
        { q: "Can several agents work together?", a: "Yes. For complex processes we can design multi-agent systems where specialised agents hand work to each other under a coordinating agent." },
      ],
    },
  },

  {
    label: "AWS AgentCore",
    group: "Agentic AI",
    slug: "aws-agentcore",
    title: "AI Agent Development on AWS AgentCore",
    description:
      "Build, deploy and operate AI agents on Amazon Bedrock AgentCore: secure runtime, memory, tool gateways, identity and observability for production agents on AWS.",
    subtitle:
      "Build and run production-grade AI agents on Amazon Bedrock AgentCore — with secure runtime, memory, tool access, identity and observability that fit naturally into your AWS environment.",
    why: {
      title: "Why Build Agents on AWS AgentCore",
      subtitle: "If your business already runs on AWS, AgentCore lets you operate AI agents with the same security and scale.",
      points: [
        { title: "Runs inside your AWS account", text: "Keep agents close to your data and services, governed by the AWS security and networking controls you already use." },
        { title: "Production building blocks", text: "Use managed components for runtime, memory, tool access and identity instead of building and maintaining them yourself." },
        { title: "Framework flexibility", text: "Bring popular open-source agent frameworks and the models that suit each task, rather than being locked into one approach." },
        { title: "Built-in observability", text: "Trace each agent step, tool call and outcome to debug issues and prove compliance." },
      ],
      // PLACEHOLDER — describe your real engagement format
      stats: [
        { value: "AWS", title: "Native deployment", text: "Agents run in your own AWS environment, alongside your existing services." },
        { value: "IAM", title: "Access you control", text: "Agent permissions follow your existing identity and access policies." },
        { value: "End-to-end", title: "Tracing and logs", text: "Every agent decision and tool call is visible and auditable." },
      ],
    },
    approach: {
      title: "Our AgentCore Delivery Process",
      subtitle: "From first use case to a monitored agent running in your AWS account.",
      steps: [
        { title: "Architecture and use case", text: "We pick the first use case and design how the agent fits into your AWS setup — data sources, services, networking and security boundaries." },
        { title: "Agent and tool development", text: "We build the agent logic with a suitable framework, expose your APIs and services as tools, and configure memory for context across sessions." },
        { title: "Security and identity", text: "We set up identity, scoped permissions and approval steps so the agent only does what it's allowed to, on behalf of the right users." },
        { title: "Deploy and observe", text: "We deploy to the managed runtime with infrastructure as code, then add tracing, dashboards and alerts for ongoing operation." },
      ],
    },
    deliverables: {
      title: "What We Deliver on AgentCore",
      subtitle: "Everything needed to run AI agents reliably on AWS.",
      variant: "cards",
      items: [
        { icon: "sparkle", title: "Production AI agent", text: "An agent built for your use case and deployed to a managed, scalable runtime." },
        { icon: "globe", title: "Tool gateway setup", text: "Your APIs and AWS services exposed to the agent as secure, well-described tools." },
        { icon: "database", title: "Agent memory", text: "Short- and long-term memory so the agent keeps useful context between steps and sessions." },
        { icon: "lock", title: "Identity and permissions", text: "Scoped access and user-aware authorisation for every action the agent takes." },
        { icon: "chart", title: "Observability", text: "Traces, metrics and dashboards that show what the agent did and why." },
        { icon: "code", title: "Infrastructure as code", text: "Repeatable deployment templates and CI/CD so your team can update agents safely." },
      ],
    },
    cta: { text: "Let's design your first production AI agent on AWS — secure, observable and ready to scale.", title: "Building on AWS? Let's add AI agents." },
    faq: {
      subtitle: "Common questions about building agents on AWS AgentCore.",
      items: [
        { q: "What is Amazon Bedrock AgentCore?", a: "It's a set of AWS services for deploying and operating AI agents in production, covering areas such as runtime, memory, tool access, identity and observability." },
        { q: "Do we have to use a specific model?", a: "No. You can choose the models that best fit each task, and we'll help you balance quality, speed and cost." },
        { q: "Can you work with our existing AWS setup?", a: "Yes. We design agents to fit your current accounts, networking, security policies and deployment pipelines." },
        { q: "Is AgentCore the right choice for us?", a: "It's a strong fit if your workloads and data already live on AWS. If not, we'll compare it with other platforms and recommend what suits you best." },
      ],
    },
  },

  {
    label: "GCP Vertex Agent Builder",
    group: "Agentic AI",
    slug: "gcp-vertex-agent-builder",
    title: "AI Agent Development on Vertex AI Agent Builder",
    description:
      "Build and deploy AI agents on Google Cloud with Vertex AI Agent Builder: grounded in your data, connected to your systems and managed at enterprise scale.",
    subtitle:
      "Design, build and deploy enterprise AI agents on Google Cloud with Vertex AI Agent Builder — grounded in your data, connected to your systems and managed with Google Cloud security.",
    why: {
      title: "Why Build Agents on Vertex AI",
      subtitle: "For teams on Google Cloud, Vertex AI Agent Builder offers a managed path from prototype to production agents.",
      variant: "cards",
      points: [
        { icon: "database", title: "Grounded in your data", text: "Connect agents to your documents, BigQuery data and business systems so answers and actions are based on real information." },
        { icon: "code", title: "Developer-friendly tooling", text: "Build with code-first agent frameworks or low-code tools, depending on your team and the complexity of the task." },
        { icon: "rocket", title: "Managed deployment", text: "Deploy agents to managed infrastructure that scales automatically, without running your own servers." },
        { icon: "shield", title: "Enterprise governance", text: "Use Google Cloud identity, access controls and logging to keep agents secure and compliant." },
      ],
    },
    approach: {
      title: "Our Vertex AI Agent Delivery Process",
      subtitle: "A structured approach that takes your agent from idea to production on Google Cloud.",
      steps: [
        { title: "Discovery and design", text: "We define the agent's goals, the data it needs and the systems it must work with, and design an architecture that fits your Google Cloud environment." },
        { title: "Build and ground", text: "We develop the agent, connect it to your data sources and tools, and tune prompts and retrieval for accurate, grounded results." },
        { title: "Evaluate and secure", text: "We test the agent on realistic scenarios, measure quality and set up identity, permissions and safety controls." },
        { title: "Deploy and operate", text: "We deploy to managed infrastructure with monitoring and logging, and help your team operate and improve the agent over time." },
      ],
    },
    deliverables: {
      title: "Vertex AI Agent Deliverables",
      subtitle: "A complete agent solution on Google Cloud, ready for your team to run.",
      variant: "rows",
      items: [
        { title: "Agent design and architecture", points: ["Use case, goals and success metrics", "Architecture mapped to your Google Cloud setup", "Data sources and tool integrations defined"] },
        { title: "Production AI agent", points: ["Agent grounded in your enterprise data", "Secure connections to your systems and APIs", "Guardrails, permissions and human escalation"] },
        { title: "Operations and handover", points: ["Managed deployment with monitoring and logging", "Evaluation suite to track quality over time", "Documentation and training for your team"] },
      ],
    },
    cta: { text: "Already on Google Cloud? Let's build AI agents that use your data and systems to get real work done.", title: "Ready to build agents on Vertex AI?" },
    faq: {
      subtitle: "Common questions about Vertex AI Agent Builder.",
      items: [
        { q: "What is Vertex AI Agent Builder?", a: "It's Google Cloud's suite for building, grounding and deploying AI agents, offering both code-first and low-code options along with managed infrastructure." },
        { q: "Can the agent use our BigQuery or Drive data?", a: "Yes. We can ground agents in data across Google Cloud and connected sources, while respecting your access controls." },
        { q: "Do we need to use Google's models only?", a: "Not necessarily. Vertex AI supports a range of models, and we'll recommend the best option for each task." },
        { q: "Can you migrate an existing agent to Vertex AI?", a: "Yes. We can review your current agent and plan a migration that improves reliability and takes advantage of managed services." },
      ],
    },
  },

  {
    label: "OpenAI Agent Builder",
    group: "Agentic AI",
    slug: "openai-agent-builder",
    title: "AI Agent Development with OpenAI Agent Builder",
    description:
      "Design, test and ship AI agents with OpenAI's Agent Builder: visual multi-step workflows, tool connections, guardrails and embeddable chat experiences.",
    subtitle:
      "Design, test and launch AI agents quickly with OpenAI's Agent Builder — visual multi-step workflows, tool connections and guardrails, embedded straight into your product or internal tools.",
    why: {
      title: "Why Use OpenAI Agent Builder",
      subtitle: "A fast way to turn agent ideas into working, testable workflows — with experts making sure they're production-ready.",
      points: [
        { title: "Visual workflow design", text: "Map multi-step agent logic on a visual canvas, so business and technical teams can shape the workflow together." },
        { title: "Faster iteration", text: "Prototype, preview and refine agent behaviour quickly, cutting the time from idea to a working demo." },
        { title: "Tools and data connections", text: "Connect agents to your files, knowledge and business tools so they can look things up and take action." },
        { title: "Guardrails and evaluation", text: "Add safety checks and test agents against real examples before they reach your users." },
      ],
      // PLACEHOLDER — describe your real engagement format
      stats: [
        { value: "Days", title: "To a working prototype", text: "Visual design and previews make early versions quick to build." },
        { value: "Visual", title: "Shared workflow canvas", text: "Business and technical teams can review the same agent logic." },
        { value: "Embedded", title: "In your product", text: "Ship the agent as a chat experience inside your app or website." },
      ],
    },
    approach: {
      title: "How We Build with OpenAI Agent Builder",
      subtitle: "From workflow sketch to a tested agent inside your product.",
      steps: [
        { title: "Map the workflow", text: "We map the task step by step — inputs, decisions, tools and hand-offs — and agree on what a successful outcome looks like." },
        { title: "Build on the canvas", text: "We build the agent workflow, connect the tools and data it needs, and design prompts for each step." },
        { title: "Test and add guardrails", text: "We test with real examples, add guardrails and evaluation checks, and refine until results are consistent." },
        { title: "Embed and launch", text: "We embed the agent in your product or internal tools, connect it to your back end, and set up monitoring for quality and cost." },
      ],
    },
    deliverables: {
      title: "What You Get",
      subtitle: "A tested, embedded AI agent and the know-how to keep improving it.",
      variant: "checks",
      items: [
        { title: "Agent workflow", text: "A multi-step agent workflow designed around your process, with clear logic your team can review and update." },
        { title: "Tool and data integrations", text: "Connections to your knowledge, files and business systems so the agent can find information and take action." },
        { title: "Guardrails and evaluations", text: "Safety checks and test sets that keep answers accurate and on-topic, and catch regressions early." },
        { title: "Embedded agent experience", text: "A chat or task interface inside your app or website, connected to your back end and analytics." },
      ],
    },
    cta: { text: "Have an agent idea? We'll help you design it, test it and ship it into your product with OpenAI's Agent Builder.", title: "Ready to ship your first AI agent?" },
    faq: {
      subtitle: "Common questions about building with OpenAI Agent Builder.",
      items: [
        { q: "What is OpenAI Agent Builder?", a: "It's OpenAI's visual tool for designing multi-step agent workflows, connecting tools and adding guardrails, with options to embed the resulting agent in your own product." },
        { q: "Do we still need developers?", a: "The visual canvas speeds things up, but production agents still need integration with your systems, security, testing and monitoring — that's where we help." },
        { q: "Can the agent use our own data?", a: "Yes. Agents can be connected to your files, knowledge and business systems, with access limited to what they need." },
        { q: "What if we later want another platform?", a: "We document the workflow logic and integrations clearly, so it can be adapted to another platform if your needs change." },
      ],
    },
  },
];
