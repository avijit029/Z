/**
 * Content for the industry pages under /industries/<slug>.
 * Rendered by the same template as the service pages (components/services/ServicePage.tsx).
 * Stats marked PLACEHOLDER should be replaced with real Zinopha numbers before launch.
 */
import { themeFor, type Collection, type Service } from "./services";

type IndustryInput = Omit<Service, "process" | "stats"> & {
  color: string;
  process?: Service["process"];
  stats?: Service["stats"];
};

// shared delivery process — override per industry if needed
const industryProcess: Service["process"] = [
  { title: "Domain discovery", text: "We map your workflows, users, regulations and systems with people who know your industry." },
  { title: "Prototype & validate", text: "Clickable prototypes tested with real users and stakeholders before development starts." },
  { title: "Build & integrate", text: "Agile delivery with secure integrations into the systems you already run." },
  { title: "Launch & scale", text: "Compliant go-live, monitoring and continuous improvement as you grow." },
];

// PLACEHOLDER — replace with real figures
const defaultStats: Service["stats"] = [
  { value: "120+", label: "Projects delivered" },
  { value: "4.9/5", label: "Average client rating" },
  { value: "2 wks", label: "From kick-off to first demo" },
];

const industryColor = new Map<string, string>();

function industry(i: IndustryInput): Service {
  const { color, ...rest } = i;
  industryColor.set(i.slug, color);
  return { process: industryProcess, stats: defaultStats, ...rest };
}

export const industries: Service[] = [
  /* ================================================================ */
  /* HealthTech & MedTech                                              */
  /* ================================================================ */
  industry({
    slug: "ehr-emr-patient-portals",
    label: "EHR, EMR & Patient Portals",
    group: "HealthTech & MedTech",
    color: "#0a7a7a",
    icon: "user",
    tagline: "Solutions for managing patient data",
    title: "EHR, EMR & Patient Portal Development",
    description:
      "Custom EHR, EMR and patient portal development — secure, interoperable systems that give clinicians and patients the data they need, when they need it.",
    subtitle:
      "We build secure, interoperable EHR and EMR systems and patient portals that cut admin time for clinicians and give patients easy access to their records, appointments and results.",
    visual: "board",
    badges: ["HIPAA-ready", "HL7 FHIR"],
    stats: [
      { value: "−30%", label: "Clinician admin time" },
      { value: "FHIR", label: "Interoperability by default" },
      { value: "24/7", label: "Patient self-service" },
    ],
    capabilities: [
      { icon: "doc", title: "Custom EHR / EMR", text: "Charting, orders, e-prescribing and clinical notes shaped around your specialty." },
      { icon: "user", title: "Patient portals", text: "Records, test results, bookings, payments and secure messaging in one place." },
      { icon: "network", title: "Interoperability", text: "HL7 v2, FHIR and DICOM integrations with labs, pharmacies and other providers." },
      { icon: "calendar", title: "Scheduling & billing", text: "Appointments, reminders, insurance checks and claims in one workflow." },
      { icon: "chart", title: "Clinical analytics", text: "Dashboards for outcomes, utilisation and population health." },
      { icon: "lock", title: "Security & compliance", text: "Role-based access, audit trails and encryption designed for HIPAA and GDPR." },
    ],
    challenges: [
      { problem: "Clinicians spend hours on documentation instead of patients.", solution: "Templates, smart defaults and voice-to-text that cut charting time." },
      { problem: "Patient data is scattered across disconnected systems.", solution: "FHIR-based integrations that give one complete view of each patient." },
      { problem: "Patients phone the front desk for every small request.", solution: "A self-service portal for bookings, results, refills and payments." },
    ],
    stack: [
      { group: "Standards", items: ["HL7 v2", "FHIR R4", "DICOM", "ICD-10", "SNOMED CT"] },
      { group: "Compliance", items: ["HIPAA", "GDPR", "SOC 2", "ISO 27001"] },
      { group: "Technology", items: ["React", ".NET", "Node.js", "PostgreSQL", "AWS HealthLake"] },
    ],
    reasons: [
      { title: "Healthcare experience", text: "Engineers and analysts who understand clinical workflows." },
      { title: "Compliance built in", text: "Security and privacy designed in, not bolted on." },
      { title: "Interoperability experts", text: "We connect to the systems your organisation already relies on." },
      { title: "Clinician-tested UX", text: "Interfaces validated with doctors, nurses and patients." },
    ],
    faq: [
      { q: "Can you integrate with our existing EHR?", a: "Yes. We integrate with major EHRs via FHIR, HL7 and vendor APIs, or build portals and modules on top of them." },
      { q: "Are your solutions HIPAA compliant?", a: "We design and build to HIPAA requirements — encryption, access control, audit logging — and support you through compliance reviews." },
      { q: "Can you migrate data from a legacy system?", a: "Yes. We plan and test migrations carefully so records stay complete and accurate." },
      { q: "Do you build for small clinics as well as hospitals?", a: "Yes — from single-specialty clinics to multi-site hospital groups." },
    ],
  }),
  industry({
    slug: "telemedicine",
    label: "Telemedicine",
    group: "HealthTech & MedTech",
    color: "#0a7a7a",
    icon: "video",
    tagline: "Online consultations, telecare and remote care",
    title: "Telemedicine Software Development",
    description:
      "Telemedicine software development — secure video consultations, e-prescriptions and remote care platforms for web and mobile.",
    subtitle:
      "Bring care to patients wherever they are. We build secure telemedicine platforms with HD video visits, scheduling, e-prescriptions and payments — on web, iOS and Android.",
    visual: "mobile",
    badges: ["HD video visits", "E-prescriptions"],
    stats: [
      { value: "−40%", label: "No-show rate with virtual visits" },
      { value: "<1s", label: "Video connection time target" },
      { value: "3", label: "Platforms: web, iOS, Android" },
    ],
    capabilities: [
      { icon: "video", title: "Video consultations", text: "Encrypted HD video, screen sharing and waiting rooms that just work." },
      { icon: "calendar", title: "Scheduling & triage", text: "Online booking, symptom checkers and smart routing to the right clinician." },
      { icon: "doc", title: "E-prescriptions & notes", text: "Digital prescriptions, visit notes and referrals synced to the patient record." },
      { icon: "card", title: "Payments & insurance", text: "Card payments, subscriptions and insurance eligibility checks." },
      { icon: "chat", title: "Secure messaging", text: "Chat and file sharing between patients and care teams." },
      { icon: "network", title: "EHR integration", text: "Visits, notes and results flow straight into your EHR." },
    ],
    challenges: [
      { problem: "Patients struggle with clunky video apps and drop off.", solution: "One-tap joining from a link, with no downloads needed on web." },
      { problem: "Doctors juggle separate tools for video, notes and billing.", solution: "One clinician workspace that brings the whole visit together." },
      { problem: "Rural and mobility-limited patients miss appointments.", solution: "Low-bandwidth video and mobile apps that bring care to them." },
    ],
    stack: [
      { group: "Real-time", items: ["WebRTC", "Twilio", "Vonage", "Agora"] },
      { group: "Compliance", items: ["HIPAA", "GDPR", "HL7 FHIR"] },
      { group: "Technology", items: ["React", "React Native", "Flutter", "Node.js", "AWS"] },
    ],
    reasons: [
      { title: "Video that works", text: "Tuned for poor connections and older devices." },
      { title: "End-to-end delivery", text: "Web, mobile, back end and integrations from one team." },
      { title: "Privacy first", text: "Encrypted calls and data with full audit trails." },
      { title: "Fast launch", text: "Proven building blocks get you live in months, not years." },
    ],
    faq: [
      { q: "Do you build telemedicine apps for mobile?", a: "Yes — native or cross-platform apps for iOS and Android, alongside a browser-based version." },
      { q: "Which video provider do you use?", a: "We pick between Twilio, Vonage, Agora or self-hosted WebRTC based on your scale, budget and compliance needs." },
      { q: "Can patients pay through the platform?", a: "Yes, with card payments, subscriptions and insurance checks." },
      { q: "Can you add telehealth to our existing system?", a: "Yes. We can embed video visits into your current portal or EHR." },
    ],
  }),
  industry({
    slug: "patient-monitoring",
    label: "Patient Monitoring",
    group: "HealthTech & MedTech",
    color: "#0a7a7a",
    icon: "pulse",
    tagline: "IoT-based, real-time RPM systems",
    title: "Remote Patient Monitoring Software",
    description:
      "Remote patient monitoring (RPM) software — connect medical devices and wearables, stream vitals in real time and alert care teams before problems escalate.",
    subtitle:
      "Connect wearables and medical devices to a real-time monitoring platform that tracks vitals, spots warning signs early and alerts care teams before small problems become emergencies.",
    visual: "mobile",
    badges: ["Live vitals", "Smart alerts"],
    stats: [
      { value: "Real-time", label: "Vital-sign streaming" },
      { value: "−25%", label: "Readmissions in RPM programmes" },
      { value: "50+", label: "Device types integrated" },
    ],
    capabilities: [
      { icon: "pulse", title: "Device integration", text: "BLE and cellular connections for glucometers, BP cuffs, oximeters and wearables." },
      { icon: "bell", title: "Smart alerts", text: "Rules and ML-based thresholds that flag risk without alert fatigue." },
      { icon: "chart", title: "Clinician dashboards", text: "Live and historical vitals for every patient at a glance." },
      { icon: "phone", title: "Patient apps", text: "Simple apps that guide readings, medication and check-ins." },
      { icon: "card", title: "RPM billing support", text: "Track monitoring time and readings to support reimbursement codes." },
      { icon: "shield", title: "Secure data pipeline", text: "Encrypted, compliant ingestion from device to dashboard." },
    ],
    challenges: [
      { problem: "Chronic patients deteriorate between appointments unnoticed.", solution: "Continuous monitoring with early-warning alerts to care teams." },
      { problem: "Nurses are flooded with false alarms.", solution: "Personalised thresholds and trend analysis that surface what matters." },
      { problem: "Device data is locked in vendor apps.", solution: "One platform that collects data from many device brands." },
    ],
    stack: [
      { group: "IoT", items: ["Bluetooth LE", "MQTT", "AWS IoT", "Azure IoT Hub"] },
      { group: "Data & AI", items: ["TimescaleDB", "Kafka", "Python", "TensorFlow"] },
      { group: "Compliance", items: ["HIPAA", "FHIR", "IEC 62304", "FDA SaMD"] },
    ],
    reasons: [
      { title: "IoT + healthcare", text: "Rare combined expertise in devices and clinical software." },
      { title: "Reliable at scale", text: "Pipelines built for millions of readings a day." },
      { title: "Clinically useful", text: "Designed with care teams to reduce noise." },
      { title: "Regulatory awareness", text: "Documentation and processes that support SaMD requirements." },
    ],
    faq: [
      { q: "Which devices can you integrate?", a: "Most Bluetooth and cellular medical devices and consumer wearables, including Apple Health and Google Health Connect data." },
      { q: "Can the platform predict deterioration?", a: "Yes — we can add ML models that analyse trends and predict risk, validated with your clinical team." },
      { q: "Does it support RPM reimbursement?", a: "We track readings and monitoring time so you can document billable RPM activity." },
      { q: "Is the data stored securely?", a: "Yes — encrypted in transit and at rest, with access controls and full audit logs." },
    ],
  }),
  industry({
    slug: "mental-health-tech",
    label: "Mental Health Tech",
    group: "HealthTech & MedTech",
    color: "#0a7a7a",
    icon: "heart",
    tagline: "Online sessions, self-monitoring, wellness",
    title: "Mental Health App Development",
    description:
      "Mental health and wellness app development — online therapy, mood tracking, CBT programmes and community support, designed with empathy and privacy.",
    subtitle:
      "We build calm, private and genuinely helpful mental health products — from online therapy platforms to mood tracking and guided self-care apps — designed with clinicians and users.",
    visual: "mobile",
    badges: ["Private by design", "Clinician-reviewed"],
    stats: [
      { value: "Daily", label: "Engagement-led habit design" },
      { value: "E2E", label: "Encrypted sessions and journals" },
      { value: "4.9/5", label: "Average client rating" },
    ],
    capabilities: [
      { icon: "video", title: "Online therapy", text: "Video, voice and chat sessions with therapist matching and scheduling." },
      { icon: "chart", title: "Mood & symptom tracking", text: "Journals, check-ins and validated assessments like PHQ-9 and GAD-7." },
      { icon: "book", title: "Guided programmes", text: "CBT, mindfulness and sleep courses with progress tracking." },
      { icon: "users", title: "Peer communities", text: "Moderated groups and forums that feel safe." },
      { icon: "sparkle", title: "AI companions", text: "Responsible AI chat support with clear escalation to humans." },
      { icon: "lock", title: "Privacy & safety", text: "Encryption, anonymity options and crisis-response flows." },
    ],
    challenges: [
      { problem: "Users download wellness apps and stop after a week.", solution: "Habit-forming design, gentle nudges and personalised content." },
      { problem: "People in crisis need help faster than an app can give.", solution: "Built-in risk detection and escalation to hotlines and clinicians." },
      { problem: "Users fear their sensitive data will be exposed.", solution: "End-to-end encryption and transparent privacy controls." },
    ],
    stack: [
      { group: "Product", items: ["Flutter", "React Native", "Swift", "Kotlin"] },
      { group: "Back end & AI", items: ["Node.js", "Python", "OpenAI", "Firebase"] },
      { group: "Compliance", items: ["HIPAA", "GDPR", "WCAG 2.1"] },
    ],
    reasons: [
      { title: "Empathetic design", text: "Calm, inclusive interfaces built with clinicians." },
      { title: "Engagement science", text: "Behavioural design that keeps people coming back." },
      { title: "Safety first", text: "Crisis flows and moderation from day one." },
      { title: "Responsible AI", text: "Guardrails, transparency and human escalation." },
    ],
    faq: [
      { q: "Do you work with clinical advisors?", a: "Yes. We work alongside your clinicians and can involve independent experts to review content and flows." },
      { q: "Can you add AI chat support?", a: "Yes, with strict guardrails, clear disclaimers and handover to humans when risk is detected." },
      { q: "How do you keep users engaged?", a: "Personalisation, streaks, reminders and short, valuable sessions — tested and refined with analytics." },
      { q: "Can therapists use the platform too?", a: "Yes — we build therapist dashboards for scheduling, notes, progress and billing." },
    ],
  }),

  /* ================================================================ */
  /* Supply Chain & Logistics                                          */
  /* ================================================================ */
  industry({
    slug: "warehouse-management",
    label: "Warehouse Management",
    group: "Supply Chain & Logistics",
    color: "#0a4bb5",
    icon: "warehouse",
    tagline: "WMS, IoT, automated picking, mobile",
    title: "Warehouse Management Software",
    description:
      "Custom warehouse management software (WMS) — real-time inventory, IoT tracking, automated picking and mobile scanning apps that speed up every shift.",
    subtitle:
      "Know exactly what's on every shelf. We build custom WMS platforms with real-time inventory, barcode and RFID scanning, optimised picking and IoT tracking — so orders leave faster and with fewer errors.",
    visual: "board",
    badges: ["99.8% pick accuracy", "RFID + barcode"],
    stats: [
      { value: "+35%", label: "Picking productivity" },
      { value: "99.8%", label: "Inventory accuracy target" },
      { value: "Real-time", label: "Stock visibility" },
    ],
    capabilities: [
      { icon: "warehouse", title: "Inventory management", text: "Real-time stock levels, locations, lots and expiry across sites." },
      { icon: "phone", title: "Mobile scanning apps", text: "Rugged-device apps for receiving, put-away, picking and cycle counts." },
      { icon: "map", title: "Pick-path optimisation", text: "Wave, batch and zone picking with the shortest routes." },
      { icon: "network", title: "IoT & RFID tracking", text: "Sensors and tags that track goods and equipment automatically." },
      { icon: "box", title: "Automation integration", text: "Connect conveyors, AMRs and sorters to your WMS." },
      { icon: "chart", title: "Warehouse analytics", text: "KPIs for throughput, accuracy and labour in live dashboards." },
    ],
    challenges: [
      { problem: "Stock counts never match the system.", solution: "Scan-based workflows and RFID that keep inventory accurate in real time." },
      { problem: "Pickers walk miles every shift.", solution: "Optimised pick paths and batching that cut travel time." },
      { problem: "Off-the-shelf WMS can't fit your processes.", solution: "A WMS shaped around how your warehouse actually works." },
    ],
    stack: [
      { group: "Devices", items: ["Zebra", "Honeywell", "RFID", "Barcode", "AMRs"] },
      { group: "Integrations", items: ["SAP", "NetSuite", "Shopify", "EDI", "Carrier APIs"] },
      { group: "Technology", items: ["Kotlin", "React", ".NET", "PostgreSQL", "AWS IoT"] },
    ],
    reasons: [
      { title: "Logistics know-how", text: "We speak warehouse — SKUs, waves, slots and SLAs." },
      { title: "Works on the floor", text: "Apps tested on rugged devices, gloves and all." },
      { title: "Integrates everywhere", text: "ERP, e-commerce, carriers and automation." },
      { title: "Phased rollout", text: "Go live site by site without stopping operations." },
    ],
    faq: [
      { q: "Should we build a custom WMS or buy one?", a: "If your processes are standard, off-the-shelf may be enough. Custom pays off when your workflows are a competitive edge or packaged tools need costly workarounds." },
      { q: "Can you integrate with our ERP?", a: "Yes — SAP, Oracle, NetSuite, Dynamics and others, plus e-commerce platforms and carriers." },
      { q: "Do your apps run on handheld scanners?", a: "Yes. We build for Zebra, Honeywell and other Android-based rugged devices." },
      { q: "Can you add robotics later?", a: "Yes. We design the WMS with integration points for AMRs, conveyors and sorters." },
    ],
  }),
  industry({
    slug: "last-mile-delivery",
    label: "Last-Mile Delivery",
    group: "Supply Chain & Logistics",
    color: "#0a4bb5",
    icon: "truck",
    tagline: "ETA, robot delivery, route planning",
    title: "Last-Mile Delivery Software",
    description:
      "Last-mile delivery software — route optimisation, live tracking, accurate ETAs, driver apps and proof of delivery that delight customers and cut costs.",
    subtitle:
      "Deliver faster for less. We build last-mile platforms with smart route planning, live tracking, accurate ETAs, driver apps and proof of delivery — ready for robots and drones too.",
    visual: "mobile",
    badges: ["Live ETA", "Route optimised"],
    stats: [
      { value: "−20%", label: "Fuel and mileage costs" },
      { value: "+30%", label: "Deliveries per driver" },
      { value: "±5 min", label: "ETA accuracy target" },
    ],
    capabilities: [
      { icon: "map", title: "Route optimisation", text: "Multi-stop routes that respect time windows, capacity and traffic." },
      { icon: "truck", title: "Driver apps", text: "Navigation, job lists, scanning and offline mode in one app." },
      { icon: "bell", title: "Live tracking & ETAs", text: "Customer tracking pages and notifications with predictive ETAs." },
      { icon: "doc", title: "Proof of delivery", text: "Photos, signatures and geotags captured at the door." },
      { icon: "chart", title: "Dispatch dashboard", text: "Assign, re-route and monitor the whole fleet in real time." },
      { icon: "rocket", title: "Robot & drone delivery", text: "Integrations with autonomous delivery fleets." },
    ],
    challenges: [
      { problem: "Customers call constantly asking where their order is.", solution: "Live tracking links and proactive ETA updates." },
      { problem: "Routes are planned by hand every morning.", solution: "Automatic optimisation in seconds, re-planned as orders change." },
      { problem: "Failed deliveries are costly and disputed.", solution: "Digital proof of delivery and smarter delivery windows." },
    ],
    stack: [
      { group: "Maps & routing", items: ["Google Maps", "Mapbox", "HERE", "OR-Tools"] },
      { group: "Mobile", items: ["Kotlin", "Swift", "Flutter", "React Native"] },
      { group: "Back end", items: ["Node.js", "Python", "PostGIS", "Kafka", "AWS"] },
    ],
    reasons: [
      { title: "Optimisation expertise", text: "Algorithms that save real miles and minutes." },
      { title: "Driver-friendly apps", text: "Designed for one hand and a busy day." },
      { title: "Customer experience", text: "Branded tracking that reduces support calls." },
      { title: "Built for scale", text: "From one depot to national fleets." },
    ],
    faq: [
      { q: "Can you integrate with our order system?", a: "Yes — e-commerce platforms, ERPs, WMS and marketplace APIs." },
      { q: "Do driver apps work offline?", a: "Yes. Jobs, scans and proof of delivery sync when the connection returns." },
      { q: "Can we use our own couriers and third parties together?", a: "Yes. We can dispatch to in-house drivers and partner carriers from one dashboard." },
      { q: "How accurate are the ETAs?", a: "We combine live traffic, historical stop times and driver location; accuracy improves as the system learns." },
    ],
  }),
  industry({
    slug: "freight-tech",
    label: "Freight Tech",
    group: "Supply Chain & Logistics",
    color: "#0a4bb5",
    icon: "box",
    tagline: "Software for road, sea and air freight",
    title: "Freight Tech Software Development",
    description:
      "Freight software development — TMS, freight marketplaces, shipment visibility and document automation for road, sea and air freight.",
    subtitle:
      "We build freight software that moves cargo smarter — transport management systems, digital freight marketplaces, shipment visibility and document automation for road, sea and air.",
    visual: "web",
    badges: ["Multimodal", "Live visibility"],
    stats: [
      { value: "−60%", label: "Manual document handling" },
      { value: "3", label: "Modes: road, sea, air" },
      { value: "Real-time", label: "Shipment visibility" },
    ],
    capabilities: [
      { icon: "truck", title: "Transport management (TMS)", text: "Plan, tender, execute and settle shipments in one system." },
      { icon: "cart", title: "Freight marketplaces", text: "Match shippers and carriers with instant quotes and bookings." },
      { icon: "map", title: "Shipment visibility", text: "Track containers, trucks and air cargo across carriers in real time." },
      { icon: "doc", title: "Document automation", text: "AI extraction for bills of lading, invoices and customs forms." },
      { icon: "card", title: "Rates & billing", text: "Rate management, quoting, invoicing and freight audit." },
      { icon: "chart", title: "Analytics", text: "Lane, carrier and cost analytics for smarter decisions." },
    ],
    challenges: [
      { problem: "Shipment status lives in emails and spreadsheets.", solution: "One visibility platform fed by carrier APIs and tracking data." },
      { problem: "Teams re-type data from shipping documents.", solution: "AI document processing that extracts and validates it automatically." },
      { problem: "Quoting takes hours and loses deals.", solution: "Instant, rule-based quoting with live capacity." },
    ],
    stack: [
      { group: "Integrations", items: ["EDI", "Carrier APIs", "project44", "AIS data", "Customs APIs"] },
      { group: "AI", items: ["OCR", "Document AI", "OpenAI", "Forecasting"] },
      { group: "Technology", items: ["React", "Java", "Node.js", "PostgreSQL", "Azure"] },
    ],
    reasons: [
      { title: "Freight domain depth", text: "Incoterms, EDI and multimodal flows are familiar ground." },
      { title: "Automation focus", text: "We remove manual steps, not just digitise them." },
      { title: "Integration heavy-lifting", text: "We connect the carriers and systems you rely on." },
      { title: "Marketplace experience", text: "Two-sided platforms that grow liquidity." },
    ],
    faq: [
      { q: "Can you build a digital freight marketplace?", a: "Yes — shipper and carrier apps, matching, pricing, payments and ratings." },
      { q: "Do you support EDI?", a: "Yes, including X12 and EDIFACT, alongside modern APIs." },
      { q: "Can you add visibility to our existing TMS?", a: "Yes. We can integrate tracking providers and carrier data into your current system." },
      { q: "How do you automate documents?", a: "With OCR and AI models that extract data, validate it against rules and flag exceptions for review." },
    ],
  }),
  industry({
    slug: "blockchain-in-logistics",
    label: "Blockchain in Logistics",
    group: "Supply Chain & Logistics",
    color: "#0a4bb5",
    icon: "network",
    tagline: "Smart contracts, payments, invoicing",
    title: "Blockchain in Logistics",
    description:
      "Blockchain solutions for logistics — smart contracts, automated payments, tamper-proof tracking and invoicing across your supply chain partners.",
    subtitle:
      "Build trust across your supply chain. We develop blockchain solutions with smart contracts that trigger payments automatically, tamper-proof shipment records and shared invoicing for every partner.",
    visual: "web",
    badges: ["Smart contracts", "Tamper-proof"],
    stats: [
      { value: "Days → mins", label: "Payment settlement time" },
      { value: "100%", label: "Auditable shipment history" },
      { value: "−50%", label: "Invoice disputes" },
    ],
    capabilities: [
      { icon: "code", title: "Smart contracts", text: "Self-executing agreements for payments, penalties and releases." },
      { icon: "card", title: "Automated payments", text: "Pay carriers and suppliers the moment milestones are confirmed." },
      { icon: "map", title: "Provenance tracking", text: "An immutable record of every handover from origin to destination." },
      { icon: "doc", title: "Digital trade documents", text: "Tokenised bills of lading and shared invoicing." },
      { icon: "network", title: "Consortium networks", text: "Permissioned blockchains shared securely between partners." },
      { icon: "pulse", title: "IoT + blockchain", text: "Sensor data — temperature, location — written straight to the ledger." },
    ],
    challenges: [
      { problem: "Partners dispute what happened and when.", solution: "One shared, tamper-proof record every party can verify." },
      { problem: "Carriers wait weeks to be paid.", solution: "Smart contracts that release payment on proof of delivery." },
      { problem: "Counterfeit and diverted goods slip through.", solution: "End-to-end provenance from factory to shelf." },
    ],
    stack: [
      { group: "Blockchains", items: ["Hyperledger Fabric", "Ethereum", "Polygon", "Corda"] },
      { group: "Smart contracts", items: ["Solidity", "Chaincode (Go)", "OpenZeppelin"] },
      { group: "Integration", items: ["IoT sensors", "ERP", "Node.js", "AWS"] },
    ],
    reasons: [
      { title: "Pragmatic blockchain", text: "We'll tell you honestly if a database would do." },
      { title: "Audited contracts", text: "Security reviews and testing for every contract." },
      { title: "Partner onboarding", text: "Simple apps so every party can join the network." },
      { title: "Logistics + Web3", text: "Expertise in both worlds, not just one." },
    ],
    faq: [
      { q: "Public or private blockchain?", a: "Most logistics networks use permissioned blockchains like Hyperledger Fabric for privacy and performance. We'll recommend based on your partners and goals." },
      { q: "Do partners need crypto?", a: "No. Payments can settle in regular currency or stablecoins, and the blockchain can run in the background." },
      { q: "How do you secure smart contracts?", a: "Automated tests, formal reviews and independent audits before deployment." },
      { q: "Can you start with a pilot?", a: "Yes — a focused pilot on one lane or partner is the best way to prove value." },
    ],
  }),

  /* ================================================================ */
  /* FinTech & Blockchain                                              */
  /* ================================================================ */
  industry({
    slug: "fintech",
    label: "FinTech",
    group: "FinTech & Blockchain",
    color: "#5b1fa8",
    icon: "card",
    tagline: "Investing, trading, wallets, P2P, lending",
    title: "FinTech Software Development",
    description:
      "FinTech software development — investing and trading apps, digital wallets, P2P payments and lending platforms that are secure, compliant and delightful.",
    subtitle:
      "We build secure, compliant and genuinely delightful financial products — investing and trading apps, digital wallets, P2P payments and lending platforms that customers trust with their money.",
    visual: "mobile",
    badges: ["PCI DSS", "KYC / AML"],
    stats: [
      { value: "<100ms", label: "Transaction processing target" },
      { value: "PCI DSS", label: "Security standard we build to" },
      { value: "4.9/5", label: "Average client rating" },
    ],
    capabilities: [
      { icon: "chart", title: "Investing & trading", text: "Brokerage apps, robo-advisors and real-time market data." },
      { icon: "card", title: "Digital wallets", text: "Multi-currency wallets, cards and contactless payments." },
      { icon: "users", title: "P2P payments", text: "Instant transfers, split bills and social payments." },
      { icon: "bank", title: "Lending platforms", text: "Loan origination, credit scoring and repayment management." },
      { icon: "shield", title: "KYC, AML & fraud", text: "Identity checks, transaction monitoring and fraud detection." },
      { icon: "network", title: "Open banking", text: "Account aggregation and payments via open banking APIs." },
    ],
    challenges: [
      { problem: "Onboarding loses users at identity verification.", solution: "Fast, mobile-first KYC that verifies in minutes." },
      { problem: "Fraud grows as you scale.", solution: "Real-time ML fraud scoring and rules on every transaction." },
      { problem: "Compliance slows every release.", solution: "Compliance-aware architecture and audit trails from day one." },
    ],
    stack: [
      { group: "Payments", items: ["Stripe", "Adyen", "Plaid", "Open Banking", "SWIFT"] },
      { group: "Compliance", items: ["PCI DSS", "PSD2", "KYC", "AML", "SOC 2"] },
      { group: "Technology", items: ["Kotlin", "Swift", "Java", "Go", "PostgreSQL"] },
    ],
    reasons: [
      { title: "Security obsessed", text: "Threat modelling, pen tests and encryption everywhere." },
      { title: "Regulation-aware", text: "We design for audits and licensing requirements." },
      { title: "Consumer-grade UX", text: "Finance that feels simple and trustworthy." },
      { title: "High-load systems", text: "Ledgers and APIs that stay correct at scale." },
    ],
    faq: [
      { q: "Do you build core ledgers?", a: "Yes — double-entry ledgers with strong consistency, or integrations with banking-as-a-service providers." },
      { q: "Can you integrate KYC providers?", a: "Yes — Onfido, Sumsub, Jumio and others, with fallbacks and manual review flows." },
      { q: "Do you help with compliance?", a: "We build to PCI DSS, PSD2 and AML requirements and support your compliance team with documentation and audits." },
      { q: "Can you launch an MVP quickly?", a: "Yes, by using banking-as-a-service and proven components, then building in-house as you grow." },
    ],
  }),
  industry({
    slug: "banking",
    label: "Banking",
    group: "FinTech & Blockchain",
    color: "#5b1fa8",
    icon: "bank",
    tagline: "ERP, CRM, mobile banking, integrations",
    title: "Banking Software Development",
    description:
      "Banking software development — mobile and online banking, banking CRM and ERP, core integrations and modernisation for banks and credit unions.",
    subtitle:
      "Give customers the digital banking experience they expect. We build mobile and online banking, banking CRMs and back-office systems — and connect them safely to your core.",
    visual: "mobile",
    badges: ["Core integrated", "Bank-grade security"],
    stats: [
      { value: "+45%", label: "Digital adoption after app redesign" },
      { value: "99.95%", label: "Availability we design for" },
      { value: "0", label: "Downtime migrations target" },
    ],
    capabilities: [
      { icon: "phone", title: "Mobile & online banking", text: "Accounts, transfers, cards and payments with biometric security." },
      { icon: "users", title: "Banking CRM", text: "A 360° customer view for relationship managers and support." },
      { icon: "chart", title: "Back-office & ERP", text: "Loan servicing, reporting and operations tools." },
      { icon: "network", title: "Core banking integration", text: "Safe APIs over Temenos, Finastra, FIS and in-house cores." },
      { icon: "pulse", title: "Legacy modernisation", text: "Move from mainframes and monoliths to modern, cloud-ready systems." },
      { icon: "shield", title: "Security & compliance", text: "Strong authentication, fraud controls and regulatory reporting." },
    ],
    challenges: [
      { problem: "Customers switch to neobanks for better apps.", solution: "A modern banking app with the features and polish they expect." },
      { problem: "The core system makes every change slow.", solution: "An API layer that lets you innovate without touching the core." },
      { problem: "Staff juggle many systems to serve one customer.", solution: "A unified CRM with every product and interaction in one place." },
    ],
    stack: [
      { group: "Cores & platforms", items: ["Temenos", "Finastra", "FIS", "Salesforce FSC"] },
      { group: "Compliance", items: ["PSD2", "PCI DSS", "ISO 27001", "SOC 2"] },
      { group: "Technology", items: ["Java", ".NET", "Kotlin", "Swift", "Kubernetes"] },
    ],
    reasons: [
      { title: "Enterprise discipline", text: "Change management and documentation banks require." },
      { title: "Integration specialists", text: "We work with cores old and new." },
      { title: "Security culture", text: "Every engineer trained in secure development." },
      { title: "Modern experiences", text: "Fintech-quality UX for established banks." },
    ],
    faq: [
      { q: "Do you work with regulated banks?", a: "Yes. We follow your vendor-risk, security and change-management processes." },
      { q: "Can you modernise without replacing the core?", a: "Yes — usually the safest path is an API and microservices layer around the existing core." },
      { q: "Do you build white-label banking apps?", a: "Yes, configurable for multiple brands or credit unions." },
      { q: "How do you handle security testing?", a: "SAST, DAST, dependency scanning and independent penetration testing before release." },
    ],
  }),
  industry({
    slug: "insurance",
    label: "Insurance",
    group: "FinTech & Blockchain",
    color: "#5b1fa8",
    icon: "shield",
    tagline: "Policy systems, fraud analysis, CRM",
    title: "Insurance Software Development",
    description:
      "Insurance software development — policy administration, claims automation, fraud analysis and insurance CRM for insurers, MGAs and insurtechs.",
    subtitle:
      "We build insurance software that speeds up every step — from quoting and policy administration to AI-assisted claims and fraud detection — for insurers, MGAs and insurtechs.",
    visual: "board",
    badges: ["Claims in minutes", "AI fraud scoring"],
    stats: [
      { value: "−50%", label: "Claims processing time" },
      { value: "Minutes", label: "To quote and bind online" },
      { value: "+20%", label: "Fraud detection rate" },
    ],
    capabilities: [
      { icon: "doc", title: "Policy administration", text: "Products, rating, issuance, endorsements and renewals." },
      { icon: "card", title: "Digital quote & buy", text: "Online and embedded insurance journeys that convert." },
      { icon: "help", title: "Claims automation", text: "First notice of loss, triage and settlement with AI document reading." },
      { icon: "shield", title: "Fraud analysis", text: "ML models and rules that flag suspicious claims early." },
      { icon: "users", title: "Insurance CRM & portals", text: "Agent, broker and customer portals in one ecosystem." },
      { icon: "chart", title: "Underwriting analytics", text: "Data-driven pricing and risk insights." },
    ],
    challenges: [
      { problem: "Claims take weeks and frustrate customers.", solution: "Digital FNOL and automated triage that settle simple claims fast." },
      { problem: "Launching a new product takes months.", solution: "Configurable products and rating without code changes." },
      { problem: "Fraud is spotted too late.", solution: "Real-time scoring that flags risk at first notice." },
    ],
    stack: [
      { group: "Platforms", items: ["Guidewire", "Duck Creek", "Salesforce", "Majesco"] },
      { group: "AI", items: ["Document AI", "Python", "scikit-learn", "OpenAI"] },
      { group: "Technology", items: ["Java", ".NET", "React", "Azure", "PostgreSQL"] },
    ],
    reasons: [
      { title: "Insurance domain", text: "We know policies, endorsements, reserves and bordereaux." },
      { title: "AI that pays off", text: "Automation focused on measurable loss-ratio gains." },
      { title: "Platform-agnostic", text: "Build custom or extend Guidewire and Duck Creek." },
      { title: "Customer-centric", text: "Journeys that lift conversion and retention." },
    ],
    faq: [
      { q: "Do you build on Guidewire or Duck Creek?", a: "Yes — we extend and integrate with them, or build custom systems where they don't fit." },
      { q: "Can AI really automate claims?", a: "For many simple claims, yes. Complex claims get AI-assisted triage and document extraction while adjusters stay in control." },
      { q: "Do you support embedded insurance?", a: "Yes — APIs and widgets that let partners sell your products at checkout." },
      { q: "Can you work with our actuarial team?", a: "Yes. We turn rating models into production-grade, testable rating engines." },
    ],
  }),
  industry({
    slug: "blockchain-in-finance",
    label: "Blockchain in Finance",
    group: "FinTech & Blockchain",
    color: "#5b1fa8",
    icon: "network",
    tagline: "Crypto, DeFi, DEX, cybersecurity",
    title: "Blockchain in Finance",
    description:
      "Blockchain development for finance — crypto wallets and exchanges, DeFi protocols, DEXs, tokenisation and smart-contract security audits.",
    subtitle:
      "We build secure crypto and DeFi products — wallets, exchanges, DEXs, lending protocols and tokenisation platforms — with smart contracts audited for the threats that matter.",
    visual: "web",
    badges: ["Audited contracts", "Multi-chain"],
    stats: [
      { value: "10+", label: "Chains supported" },
      { value: "100%", label: "Contracts security-reviewed" },
      { value: "24/7", label: "On-chain monitoring" },
    ],
    capabilities: [
      { icon: "card", title: "Crypto wallets", text: "Custodial, non-custodial and MPC wallets for web and mobile." },
      { icon: "chart", title: "Exchanges & DEXs", text: "Centralised exchanges, AMMs and order-book DEXs." },
      { icon: "bank", title: "DeFi protocols", text: "Lending, staking, yield and liquidity protocols." },
      { icon: "box", title: "Tokenisation", text: "Real-world asset tokens, stablecoins and NFTs with compliance controls." },
      { icon: "shield", title: "Smart-contract audits", text: "Manual and automated reviews to find vulnerabilities before attackers do." },
      { icon: "lock", title: "Cybersecurity", text: "Key management, monitoring and incident response for on-chain products." },
    ],
    challenges: [
      { problem: "One contract bug can drain millions.", solution: "Rigorous testing, fuzzing and independent audits before launch." },
      { problem: "Crypto UX scares mainstream users.", solution: "Account abstraction and simple onboarding that hide the complexity." },
      { problem: "Regulation is evolving fast.", solution: "KYC, travel-rule and compliance tooling designed in." },
    ],
    stack: [
      { group: "Chains", items: ["Ethereum", "Solana", "Polygon", "Arbitrum", "Base"] },
      { group: "Contracts & tools", items: ["Solidity", "Rust", "Foundry", "Hardhat", "Slither"] },
      { group: "Infrastructure", items: ["MPC", "The Graph", "Chainlink", "Node.js"] },
    ],
    reasons: [
      { title: "Security first", text: "Audit mindset in every line of contract code." },
      { title: "Finance expertise", text: "We understand markets, custody and compliance." },
      { title: "Great UX", text: "Web3 products that feel as easy as Web2." },
      { title: "Multi-chain", text: "EVM and non-EVM experience." },
    ],
    faq: [
      { q: "Do you audit contracts written by others?", a: "Yes. We review code, test attack scenarios and deliver a prioritised report with fixes." },
      { q: "Which blockchain should we use?", a: "It depends on fees, speed, ecosystem and users. We'll compare options for your use case." },
      { q: "Can you build compliant crypto products?", a: "Yes — with KYC/AML, travel-rule support and controls suited to regulated institutions." },
      { q: "Do you provide post-launch monitoring?", a: "Yes — on-chain monitoring, alerting and incident response." },
    ],
  }),

  /* ================================================================ */
  /* More industries (bottom strip of the menu)                        */
  /* ================================================================ */
  industry({
    slug: "marketplaces",
    label: "Marketplaces",
    group: "More Industries",
    color: "#0a4bb5",
    icon: "cart",
    tagline: "B2B, C2C and C2B platforms",
    title: "Marketplace Development",
    description:
      "Marketplace development — B2B, C2C and C2B platforms with listings, search, payments, payouts, reviews and trust & safety built in.",
    subtitle:
      "Launch and scale a marketplace people trust. We build B2B, C2C and C2B platforms with smart search, secure split payments, reviews and the trust & safety tools that keep both sides coming back.",
    visual: "web",
    badges: ["Split payments", "Smart search"],
    capabilities: [
      { icon: "cart", title: "Listings & catalogues", text: "Flexible listings for products, services, rentals or bookings." },
      { icon: "target", title: "Search & matching", text: "Fast search, filters and recommendations that surface the right offer." },
      { icon: "card", title: "Payments & payouts", text: "Escrow, split payments, commissions and seller payouts." },
      { icon: "star", title: "Reviews & ratings", text: "Trust signals that drive conversion on both sides." },
      { icon: "shield", title: "Trust & safety", text: "Verification, moderation and fraud prevention." },
      { icon: "chart", title: "Admin & analytics", text: "Operations tools and liquidity metrics for your team." },
    ],
    challenges: [
      { problem: "The chicken-and-egg problem stalls growth.", solution: "Supply-side tools and onboarding that build liquidity fast." },
      { problem: "Buyers don't trust unknown sellers.", solution: "Verification, escrow and reviews that create confidence." },
      { problem: "Payments across many sellers are complex.", solution: "Stripe Connect or Adyen for Platforms handling payouts and compliance." },
    ],
    stack: [
      { group: "Payments", items: ["Stripe Connect", "Adyen for Platforms", "PayPal", "Mangopay"] },
      { group: "Search", items: ["Algolia", "Elasticsearch", "Typesense"] },
      { group: "Technology", items: ["Next.js", "React Native", "Node.js", "PostgreSQL"] },
    ],
    reasons: [
      { title: "Marketplace playbook", text: "We know what drives liquidity and retention." },
      { title: "Payments expertise", text: "Complex money flows handled correctly." },
      { title: "Scales with you", text: "From MVP to millions of listings." },
      { title: "Growth-ready", text: "SEO, referrals and analytics built in." },
    ],
    faq: [
      { q: "How fast can we launch an MVP marketplace?", a: "Usually 3–4 months for a focused MVP on web, with mobile apps to follow." },
      { q: "How do you handle seller payouts?", a: "Through platforms like Stripe Connect that manage onboarding, KYC and payouts." },
      { q: "Can you build B2B marketplaces?", a: "Yes — with RFQs, negotiated pricing, invoicing and ERP integrations." },
      { q: "Do you help with SEO?", a: "Yes. Listing pages are server-rendered and structured for search engines." },
    ],
  }),
  industry({
    slug: "retail",
    label: "Retail",
    group: "More Industries",
    color: "#e0533a",
    icon: "bag",
    tagline: "RMS, POS and CRM systems",
    title: "Retail Software Development",
    description:
      "Retail software development — retail management systems, POS, CRM and loyalty, and omnichannel commerce that connects stores and online.",
    subtitle:
      "Connect every store, channel and customer. We build retail management systems, modern POS, CRM and loyalty programmes, and omnichannel commerce that turns shoppers into regulars.",
    visual: "board",
    badges: ["Omnichannel", "Loyalty built in"],
    capabilities: [
      { icon: "warehouse", title: "Retail management (RMS)", text: "Inventory, pricing, promotions and replenishment across stores." },
      { icon: "card", title: "Point of sale", text: "Fast, tablet-based POS that works offline." },
      { icon: "users", title: "CRM & loyalty", text: "Customer profiles, rewards and personalised offers." },
      { icon: "cart", title: "E-commerce", text: "Online stores, click-and-collect and ship-from-store." },
      { icon: "phone", title: "Clienteling apps", text: "Tools that help staff sell and serve on the floor." },
      { icon: "chart", title: "Retail analytics", text: "Sales, stock and customer insights in one place." },
    ],
    challenges: [
      { problem: "Online and in-store stock never agree.", solution: "One real-time inventory across every channel." },
      { problem: "Customers are anonymous in store.", solution: "Loyalty and CRM that recognise them everywhere." },
      { problem: "Checkout queues lose sales.", solution: "Mobile POS and self-checkout that keep lines short." },
    ],
    stack: [
      { group: "Commerce", items: ["Shopify", "commercetools", "Magento", "BigCommerce"] },
      { group: "Hardware & POS", items: ["Square", "Stripe Terminal", "Adyen POS"] },
      { group: "Technology", items: ["React", "Flutter", "Node.js", ".NET", "Azure"] },
    ],
    reasons: [
      { title: "Omnichannel thinking", text: "Stores and digital designed as one experience." },
      { title: "Peak-season ready", text: "Systems load-tested for your busiest days." },
      { title: "Integration-first", text: "Works with your ERP, POS and suppliers." },
      { title: "Data-driven", text: "Insights that improve margins and loyalty." },
    ],
    faq: [
      { q: "Can you replace our old POS?", a: "Yes — we can migrate to a modern, cloud-based POS with offline support and minimal store disruption." },
      { q: "Do you work with Shopify?", a: "Yes, including custom apps, headless storefronts and integrations with in-store systems." },
      { q: "Can you build a loyalty app?", a: "Yes — points, tiers, offers and personalised recommendations on web and mobile." },
      { q: "How do you sync inventory across channels?", a: "With a central inventory service updated in real time from POS, e-commerce and warehouses." },
    ],
  }),
  industry({
    slug: "travel",
    label: "Travel",
    group: "More Industries",
    color: "#3a6be0",
    icon: "plane",
    tagline: "Booking engines, HMS and more",
    title: "Travel Software Development",
    description:
      "Travel software development — booking engines, hotel management systems, trip planning apps and GDS integrations for travel and hospitality brands.",
    subtitle:
      "We build travel and hospitality software that makes booking effortless — booking engines, hotel management systems, trip-planning apps and GDS integrations that boost direct sales.",
    visual: "mobile",
    badges: ["Direct bookings", "GDS connected"],
    capabilities: [
      { icon: "calendar", title: "Booking engines", text: "Flights, hotels, tours and packages with real-time availability." },
      { icon: "warehouse", title: "Hotel management (HMS/PMS)", text: "Reservations, housekeeping, rates and channel management." },
      { icon: "map", title: "Trip planning apps", text: "Itineraries, maps, offline guides and travel documents." },
      { icon: "network", title: "GDS & API integrations", text: "Amadeus, Sabre, Travelport and supplier APIs." },
      { icon: "card", title: "Payments & dynamic pricing", text: "Multi-currency payments and revenue-optimised pricing." },
      { icon: "sparkle", title: "AI travel assistants", text: "Personalised recommendations and conversational booking." },
    ],
    challenges: [
      { problem: "OTAs take a big commission on every booking.", solution: "A fast direct-booking engine that wins customers back." },
      { problem: "Rates and availability drift across channels.", solution: "A channel manager that keeps everything in sync." },
      { problem: "Travellers juggle many apps on one trip.", solution: "One app for itinerary, bookings, documents and support." },
    ],
    stack: [
      { group: "Distribution", items: ["Amadeus", "Sabre", "Travelport", "NDC", "SiteMinder"] },
      { group: "Maps & data", items: ["Google Maps", "Mapbox", "Skyscanner API"] },
      { group: "Technology", items: ["Next.js", "Flutter", "Node.js", "Python", "AWS"] },
    ],
    reasons: [
      { title: "Travel domain knowledge", text: "GDS, NDC, PMS and channel management are familiar." },
      { title: "Conversion-focused", text: "Booking flows optimised to lift direct sales." },
      { title: "Peak-ready", text: "Handles holiday traffic spikes gracefully." },
      { title: "Global by default", text: "Multi-language, multi-currency from day one." },
    ],
    faq: [
      { q: "Can you integrate with Amadeus or Sabre?", a: "Yes — including NDC content and supplier APIs for hotels, cars and activities." },
      { q: "Do you build hotel PMS systems?", a: "Yes, or we integrate your booking engine with an existing PMS and channel manager." },
      { q: "Can you add AI trip planning?", a: "Yes — AI assistants that suggest itineraries and help travellers book conversationally." },
      { q: "Do your apps work offline?", a: "Yes. Itineraries, tickets and maps stay available without a connection." },
    ],
  }),
  industry({
    slug: "media-streaming",
    label: "Media Streaming",
    group: "More Industries",
    color: "#5b1fa8",
    icon: "video",
    tagline: "VoD, OTT and live streaming",
    title: "Media Streaming Software Development",
    description:
      "Video streaming software development — VoD and OTT platforms, live streaming, apps for smart TVs and mobile, DRM and monetisation.",
    subtitle:
      "Stream to every screen. We build VoD, OTT and live streaming platforms with apps for web, mobile and smart TVs — plus DRM, subscriptions and ad monetisation built in.",
    visual: "web",
    badges: ["4K streaming", "Every screen"],
    capabilities: [
      { icon: "video", title: "VoD & OTT platforms", text: "Catalogues, playback and personalised home screens." },
      { icon: "mic", title: "Live streaming", text: "Low-latency live events with chat and reactions." },
      { icon: "phone", title: "Multi-screen apps", text: "Web, iOS, Android, Apple TV, Android TV, Roku and smart TVs." },
      { icon: "lock", title: "DRM & content security", text: "Widevine, FairPlay and PlayReady protection." },
      { icon: "card", title: "Monetisation", text: "SVOD, TVOD, AVOD and hybrid models." },
      { icon: "sparkle", title: "Recommendations", text: "Personalisation that keeps viewers watching." },
    ],
    challenges: [
      { problem: "Buffering makes viewers leave.", solution: "Adaptive bitrate streaming and multi-CDN delivery." },
      { problem: "Building apps for every TV is expensive.", solution: "Shared code and proven frameworks across platforms." },
      { problem: "Content gets pirated.", solution: "Multi-DRM, watermarking and secure token access." },
    ],
    stack: [
      { group: "Streaming", items: ["HLS", "DASH", "AWS MediaLive", "Mux", "Wowza"] },
      { group: "Security & ads", items: ["Widevine", "FairPlay", "PlayReady", "Google IMA"] },
      { group: "Apps", items: ["React", "Swift", "Kotlin", "tvOS", "Roku SceneGraph"] },
    ],
    reasons: [
      { title: "Video expertise", text: "Encoding, players and CDNs are our everyday work." },
      { title: "Every screen covered", text: "One team for web, mobile and TV." },
      { title: "Revenue-ready", text: "Subscriptions and ads built in from launch." },
      { title: "Scales for big events", text: "Architecture tested for traffic spikes." },
    ],
    faq: [
      { q: "Can you build smart TV apps?", a: "Yes — Apple TV, Android TV, Fire TV, Roku, Samsung Tizen and LG webOS." },
      { q: "How do you handle large live events?", a: "With autoscaling, multi-CDN delivery and load testing before every big event." },
      { q: "Which monetisation models do you support?", a: "Subscriptions, pay-per-view, ads and hybrid combinations." },
      { q: "Can you migrate our existing catalogue?", a: "Yes — including metadata, re-encoding and rights information." },
    ],
  }),
  industry({
    slug: "social-networks",
    label: "Social Networks",
    group: "More Industries",
    color: "#0a4bb5",
    icon: "users",
    tagline: "Messaging and community apps",
    title: "Social Network & Community App Development",
    description:
      "Social network and community app development — feeds, real-time messaging, groups, creator tools and moderation for engaged communities.",
    subtitle:
      "Bring people together. We build social networks, messaging and community apps with engaging feeds, real-time chat, groups and creator tools — plus the moderation that keeps communities healthy.",
    visual: "mobile",
    badges: ["Real-time chat", "Safe communities"],
    capabilities: [
      { icon: "news", title: "Feeds & content", text: "Personalised feeds, posts, stories and media uploads." },
      { icon: "chat", title: "Real-time messaging", text: "1:1 and group chat, voice notes and calls." },
      { icon: "users", title: "Groups & communities", text: "Spaces, events and roles for niche communities." },
      { icon: "star", title: "Creator tools", text: "Profiles, subscriptions, tips and analytics for creators." },
      { icon: "shield", title: "Moderation", text: "AI and human moderation, reporting and safety tools." },
      { icon: "bell", title: "Engagement", text: "Notifications and growth loops that bring users back." },
    ],
    challenges: [
      { problem: "New social apps struggle to retain users.", solution: "Onboarding, notifications and feeds tuned for retention." },
      { problem: "Toxic content drives people away.", solution: "AI moderation with human review and clear community tools." },
      { problem: "Real-time features buckle under load.", solution: "Scalable messaging infrastructure built for spikes." },
    ],
    stack: [
      { group: "Real-time", items: ["WebSockets", "Stream", "Sendbird", "Agora"] },
      { group: "Moderation & AI", items: ["OpenAI moderation", "Hive", "AWS Rekognition"] },
      { group: "Technology", items: ["React Native", "Flutter", "Node.js", "Redis", "Cassandra"] },
    ],
    reasons: [
      { title: "Engagement design", text: "Features designed around retention metrics." },
      { title: "Real-time at scale", text: "Messaging that stays fast with millions of users." },
      { title: "Trust & safety", text: "Moderation built in, not added after a crisis." },
      { title: "Privacy-respecting", text: "GDPR-ready data controls for every user." },
    ],
    faq: [
      { q: "Should we build chat ourselves?", a: "For most products, a provider like Stream or Sendbird is faster and cheaper. We build custom when you need full control." },
      { q: "How do you moderate content?", a: "A mix of automated detection, user reporting and moderator tools with clear policies." },
      { q: "Can creators earn money on the platform?", a: "Yes — subscriptions, tips, paid content and payouts." },
      { q: "Can you build a niche or private community app?", a: "Yes — invite-only, paid or branded communities for organisations and brands." },
    ],
  }),
  industry({
    slug: "education",
    label: "Education",
    group: "More Industries",
    color: "#0a7a4b",
    icon: "book",
    tagline: "Digital platforms, LMS and SMS",
    title: "Education Software Development",
    description:
      "Education software development — learning management systems, student management systems and digital learning platforms for schools, universities and edtechs.",
    subtitle:
      "We build learning experiences students actually enjoy — LMS and student management systems, online course platforms and interactive learning apps for schools, universities and edtechs.",
    visual: "board",
    badges: ["LMS + SMS", "Engaging learning"],
    capabilities: [
      { icon: "book", title: "Learning management (LMS)", text: "Courses, assignments, quizzes, grading and certificates." },
      { icon: "users", title: "Student management (SMS)", text: "Admissions, attendance, timetables, fees and reports." },
      { icon: "video", title: "Virtual classrooms", text: "Live classes, recordings, whiteboards and breakout rooms." },
      { icon: "star", title: "Gamified learning", text: "Points, streaks and challenges that motivate learners." },
      { icon: "sparkle", title: "AI tutoring", text: "Personalised learning paths and AI study assistants." },
      { icon: "chart", title: "Learning analytics", text: "Progress insights for teachers, parents and admins." },
    ],
    challenges: [
      { problem: "Online courses have low completion rates.", solution: "Bite-sized, gamified learning with progress nudges." },
      { problem: "Admin work buries teachers.", solution: "Automated grading, attendance and reporting." },
      { problem: "Every student learns differently.", solution: "Adaptive paths and AI support tailored to each learner." },
    ],
    stack: [
      { group: "Standards", items: ["SCORM", "xAPI", "LTI 1.3", "QTI"] },
      { group: "Platforms", items: ["Moodle", "Canvas", "Zoom SDK", "Google Classroom"] },
      { group: "Technology", items: ["Next.js", "Flutter", "Python", "Node.js", "AWS"] },
    ],
    reasons: [
      { title: "Learner-centred", text: "Designed with teachers and students." },
      { title: "Standards-compliant", text: "Works with the tools institutions already use." },
      { title: "Accessible", text: "WCAG-compliant for every learner." },
      { title: "Scales for exams", text: "Ready for peak enrolment and testing days." },
    ],
    faq: [
      { q: "Should we build an LMS or use Moodle?", a: "Moodle or Canvas suits many institutions. Custom makes sense for unique learning models or commercial edtech products — and we can extend existing LMSs too." },
      { q: "Do you support SCORM and LTI?", a: "Yes — SCORM, xAPI and LTI so content and tools work across platforms." },
      { q: "Can you build apps for kids?", a: "Yes, following child-privacy rules like COPPA and age-appropriate design codes." },
      { q: "Can you add AI tutors?", a: "Yes — with guardrails, curriculum alignment and teacher oversight." },
    ],
  }),
];

export const industryCollection: Collection = {
  base: "/industries",
  name: "Industries",
  kind: "Industry software development",
  pages: industries,
  groups: ["HealthTech & MedTech", "Supply Chain & Logistics", "FinTech & Blockchain", "More Industries"],
  theme: (s) => themeFor(industryColor.get(s.slug) ?? "#5b1fa8"),
  copy: {
    capabilities: { eyebrow: "Solutions we build", title: (s) => `${s.label} solutions` },
    stack: { eyebrow: "Standards & technology", title: "Compliance, integrations & stack", text: "The standards, platforms and tools we work with every day in this industry." },
    related: "Explore related industries",
  },
};

export const industryBySlug = (slug: string) => industries.find((s) => s.slug === slug);

/** label → URL, used by the Industries mega menu */
export const industryPageHrefs: Record<string, string> = Object.fromEntries(
  industries.map((s) => [s.label, `${industryCollection.base}/${s.slug}`]),
);
