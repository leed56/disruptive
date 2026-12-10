import type { EnquiryTopic } from "@/lib/site";

export interface ServiceDeliverable {
  title: string;
  description: string;
}

export interface ServiceStage {
  stage: "Discover" | "Define" | "Build" | "Improve";
  detail: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  homepageSummary: string;
  examples: string[];
  metaTitle: string;
  metaDescription: string;
  headline: string;
  intro: string;
  whoItIsFor: string[];
  problemsAddressed: string[];
  deliverables: ServiceDeliverable[];
  integrationConsiderations: string[];
  deliveryApproach: ServiceStage[];
  faqs: ServiceFaq[];
  ctaHeadline: string;
  ctaSubtext: string;
  defaultEnquiryTopic: EnquiryTopic;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "ai-applications",
    code: "01",
    title: "AI Applications & Integration",
    shortTitle: "AI Applications",
    homepageSummary:
      "AI assistants, knowledge search, document processing and AI features connected to business workflows.",
    examples: [
      "Internal knowledge search across manuals, policies and SOPs",
      "Structured data extraction from invoices, orders and forms",
      "Support drafting and case summarization for service teams",
    ],
    metaTitle: "AI Applications & Integration",
    metaDescription:
      "Practical AI applications, document processing, internal knowledge search and workflow-integrated assistants built for business operations.",
    headline: "Practical AI built into the tools your team already uses.",
    intro:
      "We design and integrate AI capabilities around specific operational bottlenecks—where retrieving information, reviewing documents or preparing routine responses takes too much manual effort. Every implementation is scoped around real workflows, clear data boundaries and appropriate human oversight.",
    whoItIsFor: [
      "Operations and administrative teams handling high volumes of invoices, applications or PDF records.",
      "Customer support and service desks that need faster access to product manuals, policies and ticket history.",
      "Growing companies whose internal knowledge is scattered across shared drives, emails and spreadsheets.",
      "Software product owners who want to add dependable AI features into an existing web or mobile application.",
    ],
    problemsAddressed: [
      "Staff spending hours searching through folders and documents to answer routine operational questions.",
      "Manual re-typing of figures and fields from supplier invoices, delivery notes or intake forms.",
      "Inconsistent customer responses when policies or product specifications change frequently.",
      "Leadership lacking concise summaries of daily reports, support themes or branch updates.",
      "Uncertainty around how to adopt AI safely without exposing sensitive internal records.",
    ],
    deliverables: [
      {
        title: "Internal Knowledge & Document Search",
        description:
          "Retrieval systems that answer staff questions with citations pointing back to the exact source document and section.",
      },
      {
        title: "Document & Form Extraction Pipelines",
        description:
          "Structured extraction from PDFs, scanned forms and invoices into review queues or directly into ERP and accounting drafts.",
      },
      {
        title: "Workflow-Embedded Assistants",
        description:
          "Contextual assistants inside your CRM, helpdesk or internal portal that draft replies, summarize records or flag anomalies.",
      },
      {
        title: "Human-in-the-Loop Review Interfaces",
        description:
          "Clear approval screens where staff verify extracted fields or suggested outputs before anything is finalized.",
      },
      {
        title: "Access Control & Evaluation Setup",
        description:
          "Permission-aware retrieval, prompt versioning, logging and test sets so behaviour can be measured and refined.",
      },
    ],
    integrationConsiderations: [
      "Role-based access controls ensure users only retrieve information they are already authorized to view.",
      "Model choice (hosted APIs or self-hosted options) is evaluated against your data sensitivity, latency and budget requirements.",
      "Outputs that affect financial, legal or customer-facing decisions are paired with human review steps rather than blind automation.",
      "Existing databases, ERP records and document repositories are connected through controlled APIs so data stays synchronized.",
    ],
    deliveryApproach: [
      {
        stage: "Discover",
        detail:
          "Identify where AI provides genuine operational leverage, inspect sample documents or queries, and define accuracy expectations.",
      },
      {
        stage: "Define",
        detail:
          "Agree on data boundaries, access rules, review workflows and a focused first use case with clear evaluation criteria.",
      },
      {
        stage: "Build",
        detail:
          "Develop the retrieval or extraction pipeline alongside the user interface, testing against real representative examples.",
      },
      {
        stage: "Improve",
        detail:
          "Monitor output quality in production, refine prompts and retrieval rules, and expand to adjacent workflows as value is proven.",
      },
    ],
    faqs: [
      {
        question: "Do we need a brand-new software platform to use AI?",
        answer:
          "No. In many cases, AI capabilities work best when integrated directly into your current portal, ERP, CRM or document workflow rather than creating another disconnected tool.",
      },
      {
        question: "How do you handle accuracy and mistakes in AI outputs?",
        answer:
          "AI systems are probabilistic and should not replace professional judgment. We design source citations, confidence checks and human review steps appropriate to the risk of each task.",
      },
      {
        question: "Will our company data be used to train public AI models?",
        answer:
          "Data handling and provider terms are addressed during scoping. We select API configurations and hosting options aligned with your privacy and governance requirements.",
      },
    ],
    ctaHeadline: "Have a workflow where AI could save your team time?",
    ctaSubtext:
      "Share the process or document bottleneck you are dealing with. We will help you assess whether AI is the right fit and how to scope a practical first step.",
    defaultEnquiryTopic: "AI integration",
  },
  {
    slug: "custom-software",
    code: "02",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    homepageSummary:
      "Purpose-built applications and platforms shaped around business requirements.",
    examples: [
      "ERP, inventory, procurement and multi-branch management systems",
      "Education, institute, laboratory and reporting platforms",
      "Internal approval workflows and management dashboards",
    ],
    metaTitle: "Custom Software Development",
    metaDescription:
      "Purpose-built business software, ERP, POS, inventory, education and laboratory platforms designed around how your organization actually operates.",
    headline: "Software shaped around your operations—not the other way around.",
    intro:
      "Off-the-shelf software often forces teams into awkward workarounds, parallel spreadsheets and manual reconciliations. We design and engineer custom business platforms that reflect your exact workflows, permissions, reporting structures and growth plans.",
    whoItIsFor: [
      "Businesses that have outgrown spreadsheets and need a dependable central system for daily operations.",
      "Organizations whose core processes do not fit rigid off-the-shelf SaaS packages.",
      "Founders and product teams turning a validated domain concept into a commercial software platform.",
      "Multi-branch operators needing unified visibility across inventory, sales, staff and approvals.",
    ],
    problemsAddressed: [
      "Critical business data trapped across disconnected spreadsheets, notebooks and messaging threads.",
      "Paying for bloated software subscriptions while still maintaining manual workarounds.",
      "Lack of real-time visibility for management into stock levels, job statuses or branch performance.",
      "High error rates caused by manual handoffs between departments.",
      "Role and approval gaps where staff see too much or wait too long for sign-off.",
    ],
    deliverables: [
      {
        title: "Operational Web Platforms",
        description:
          "Multi-user business applications with role-based permissions, audit trails and clean daily workspaces.",
      },
      {
        title: "Domain-Specific Business Systems",
        description:
          "Tailored ERP, POS, inventory, institute management, laboratory reporting and service management platforms.",
      },
      {
        title: "Reporting & Owner Dashboards",
        description:
          "Clear operational summaries, exportable reports and real-time indicators built directly from live transactional data.",
      },
      {
        title: "Data Modeling & Architecture",
        description:
          "Structured relational databases and maintainable backend services designed for long-term reliability.",
      },
      {
        title: "Documentation & Handover",
        description:
          "Clear technical documentation, deployment procedures and onboarding materials for your internal staff.",
      },
    ],
    integrationConsiderations: [
      "Accounting packages, payment gateways, SMS/email providers and barcode or receipt hardware can be integrated cleanly.",
      "Legacy spreadsheet records or older database tables can be migrated through structured import and validation scripts.",
      "APIs are designed cleanly from the start so mobile apps, partner portals or future modules can connect without rewrites.",
    ],
    deliveryApproach: [
      {
        stage: "Discover",
        detail:
          "Map your current workflows, user roles, exceptions and reporting needs so we solve the real operational problem.",
      },
      {
        stage: "Define",
        detail:
          "Produce clear screen flows, data structures and a prioritized release plan—starting with the highest-impact core modules.",
      },
      {
        stage: "Build",
        detail:
          "Deliver working software in reviewable increments so your team can test real screens and confirm business logic early.",
      },
      {
        stage: "Improve",
        detail:
          "Support rollout, gather feedback from daily users and refine modules as your operations evolve.",
      },
    ],
    faqs: [
      {
        question: "Can we build the system in phases instead of all at once?",
        answer:
          "Yes. We regularly structure custom platforms into focused phases so your team gets usable value early while keeping scope and budget controlled.",
      },
      {
        question: "Who owns the custom software once it is built?",
        answer:
          "Ownership, licensing and intellectual property terms are clearly defined and agreed in the project proposal and contract before development begins.",
      },
      {
        question: "Can you migrate our existing spreadsheets or records into the new system?",
        answer:
          "Yes. Data cleanup, mapping and migration from spreadsheets or legacy databases are planned as part of the delivery scope when required.",
      },
    ],
    ctaHeadline: "Planning a custom platform or internal business system?",
    ctaSubtext:
      "Tell us how your operations run today and what is slowing your team down. We will help define a clear, phased path forward.",
    defaultEnquiryTopic: "New software or application",
  },
  {
    slug: "web-and-mobile",
    code: "03",
    title: "Web & Mobile Applications",
    shortTitle: "Web & Mobile",
    homepageSummary:
      "Responsive web applications and mobile experiences for customers, teams and business owners.",
    examples: [
      "Customer portals, booking platforms and self-service web apps",
      "iOS and Android apps for field teams, delivery staff and customers",
      "Executive mobile companions for approvals and live operational views",
    ],
    metaTitle: "Web & Mobile Applications",
    metaDescription:
      "Responsive web applications and iOS/Android mobile apps engineered for clarity, speed and dependable daily use.",
    headline: "Clear, fast web and mobile applications built for everyday use.",
    intro:
      "Whether your users are customers placing orders on a phone, field staff recording updates on site or managers reviewing approvals on a laptop, usability determines adoption. We build responsive web applications and iOS/Android mobile apps with clean interfaces and dependable backend foundations.",
    whoItIsFor: [
      "Businesses launching customer-facing digital products, portals or booking experiences.",
      "Companies equipping sales, delivery, inspection or service teams with dedicated mobile tools.",
      "Organizations replacing clunky desktop-only portals with modern, mobile-friendly web apps.",
      "Founders turning a validated product idea into a polished web and mobile release.",
    ],
    problemsAddressed: [
      "Slow or confusing customer journeys that cause drop-offs on mobile devices.",
      "Field teams relying on paper forms or chat messages to send updates back to the office.",
      "Separate web and mobile tools that fall out of sync with core business records.",
      "Interfaces designed without considering real connectivity constraints or non-technical users.",
    ],
    deliverables: [
      {
        title: "Responsive Web Applications",
        description:
          "Fast, accessible web portals and SaaS applications that work cleanly across desktop, tablet and mobile browsers.",
      },
      {
        title: "iOS & Android Mobile Apps",
        description:
          "Well-structured mobile apps engineered for smooth performance, intuitive navigation and straightforward store deployment.",
      },
      {
        title: "UX & Interface Design",
        description:
          "Structured information architecture, wireframes and high-clarity visual interfaces tailored to your users.",
      },
      {
        title: "Unified Backend & APIs",
        description:
          "Shared authentication, notifications, file storage and business logic powering both web and mobile experiences.",
      },
      {
        title: "Release & Store Preparation",
        description:
          "Testing across screen sizes, build configuration and support for Apple App Store and Google Play submissions.",
      },
    ],
    integrationConsiderations: [
      "Push notifications, SMS/OTP verification, maps, camera capture and payment gateways are integrated using reliable, maintainable libraries.",
      "Offline-tolerant workflows and graceful retry handling can be incorporated where field connectivity is inconsistent.",
      "Apps connect directly to your central business database or ERP so office and mobile users always see consistent data.",
    ],
    deliveryApproach: [
      {
        stage: "Discover",
        detail:
          "Understand who will use the app, on which devices, and what tasks must be effortless in daily use.",
      },
      {
        stage: "Define",
        detail:
          "Design key user journeys, decide whether web, cross-platform mobile or native fits best, and lock down release scope.",
      },
      {
        stage: "Build",
        detail:
          "Develop frontend, mobile and backend components in testable milestones with regular device reviews.",
      },
      {
        stage: "Improve",
        detail:
          "Support release rollout, monitor stability and iterate on features based on real user behaviour.",
      },
    ],
    faqs: [
      {
        question: "Should we build a responsive web app or native mobile apps?",
        answer:
          "It depends on how users interact with the product. If you need push notifications, offline access, camera/scanner workflows or App Store presence, mobile apps make sense; otherwise a responsive web app is often faster and more cost-effective to launch.",
      },
      {
        question: "Do you build for both iOS and Android?",
        answer:
          "Yes. We help you choose the right approach—cross-platform or native—based on your feature requirements, performance needs and long-term maintenance budget.",
      },
      {
        question: "Can the mobile app connect to our existing web platform?",
        answer:
          "Yes. We can connect to your existing APIs or build a clean integration layer so your mobile app and web system stay synchronized.",
      },
    ],
    ctaHeadline: "Ready to build a web or mobile application?",
    ctaSubtext:
      "Tell us who the product is for and what it needs to do. We will help you choose the right technical approach and plan a clean release.",
    defaultEnquiryTopic: "New software or application",
  },
  {
    slug: "business-automation",
    code: "04",
    title: "Business Automation & Integrations",
    shortTitle: "Automation & Integrations",
    homepageSummary:
      "Workflow automation, API integrations, notifications and connected business processes.",
    examples: [
      "Syncing orders, invoices and inventory between e-commerce, POS and accounting",
      "Automated approval routing, reminders and status notifications",
      "Scheduled data consolidation and management reporting pipelines",
    ],
    metaTitle: "Business Automation & Integrations",
    metaDescription:
      "Connect disconnected business tools, eliminate manual re-entry and automate routine operational workflows with reliable integrations.",
    headline: "Connect your systems and remove repetitive manual handoffs.",
    intro:
      "Many growing businesses run on five or six separate tools that do not talk to each other—forcing staff to copy data between platforms, chase approvals manually and reconcile conflicting numbers. We build reliable integrations and workflow automations that keep your systems synchronized.",
    whoItIsFor: [
      "Operations teams copying orders, customer details or invoices between platforms every day.",
      "Finance and admin teams reconciling mismatched data across POS, e-commerce and accounting software.",
      "Service businesses that need consistent notifications, follow-ups and status updates without manual chasing.",
      "Managers waiting days for compiled spreadsheets because data lives in separate tools.",
    ],
    problemsAddressed: [
      "Duplicate data entry across CRM, ERP, accounting and e-commerce platforms.",
      "Delayed customer or internal notifications when order, job or approval statuses change.",
      "Fragile spreadsheet exports and manual imports that break when formats change.",
      "Missed follow-ups or stalled approvals with no clear audit trail.",
      "Siloed data preventing accurate daily reporting.",
    ],
    deliverables: [
      {
        title: "Custom API & System Integrations",
        description:
          "Dependable connectors between your ERP, accounting software, CRM, e-commerce store, payment gateway and internal databases.",
      },
      {
        title: "Automated Workflow & Approval Pipelines",
        description:
          "Event-driven processes that route requests, trigger updates and keep records moving without manual intervention.",
      },
      {
        title: "Notification & Alert Systems",
        description:
          "Timely email, SMS, WhatsApp or internal alerts triggered by real business events and thresholds.",
      },
      {
        title: "Data Synchronization & Reporting Feeds",
        description:
          "Scheduled or real-time pipelines that consolidate operational data into clean reporting views.",
      },
      {
        title: "Error Handling & Monitoring",
        description:
          "Retry logic, dead-letter handling and clear failure alerts so integrations do not fail silently.",
      },
    ],
    integrationConsiderations: [
      "We account for API rate limits, network interruptions and duplicate webhook events so data stays consistent.",
      "Every integration includes clear logging and alerting so your team knows immediately if an upstream service is unavailable.",
      "Where an older system lacks modern APIs, we assess secure database-level or structured file-exchange alternatives.",
    ],
    deliveryApproach: [
      {
        stage: "Discover",
        detail:
          "Trace how data currently moves between people and tools, and identify the highest-friction manual steps.",
      },
      {
        stage: "Define",
        detail:
          "Map source-of-truth rules, field mappings, edge cases and failure-recovery behaviour before writing code.",
      },
      {
        stage: "Build",
        detail:
          "Implement and test integrations against staging data, verifying idempotency, retries and logging.",
      },
      {
        stage: "Improve",
        detail:
          "Monitor live runs, refine thresholds and extend automation to additional workflows as needs grow.",
      },
    ],
    faqs: [
      {
        question: "Can you integrate with third-party software we already pay for?",
        answer:
          "In most cases, yes. As long as the platform offers APIs, webhooks or supported export/import mechanisms, we can evaluate and build a reliable connection.",
      },
      {
        question: "What happens if one of the connected services goes down?",
        answer:
          "We design integrations with retries, queueing and clear error alerts so transactions are not silently lost when a third-party service experiences downtime.",
      },
      {
        question: "Do you build custom code or use automation platforms?",
        answer:
          "We recommend whichever fits the reliability, volume and long-term cost of your workflow—often custom backend services for core business data, or lightweight connectors for simpler operational tasks.",
      },
    ],
    ctaHeadline: "Spending too much time moving data between tools?",
    ctaSubtext:
      "Tell us which systems you use and where manual handoffs happen. We will help you map a clean, dependable integration plan.",
    defaultEnquiryTopic: "Automation or integration",
  },
  {
    slug: "software-modernization",
    code: "05",
    title: "Software Modernization",
    shortTitle: "Software Modernization",
    homepageSummary:
      "Improve existing applications, redesign interfaces, resolve technical limitations and introduce new capabilities.",
    examples: [
      "Redesigning outdated interfaces for clarity and mobile usability",
      "Resolving performance bottlenecks and fragile legacy code",
      "Adding new modules, reporting or AI capabilities to working systems",
    ],
    metaTitle: "Software Modernization",
    metaDescription:
      "Improve existing business software, redesign outdated interfaces, resolve technical debt and add new capabilities without unnecessary disruption.",
    headline: "Make the software you already rely on faster, clearer and ready for what is next.",
    intro:
      "Replacing a working business system from scratch is not always necessary—or wise. When an existing application holds vital operational knowledge but suffers from slow screens, dated UX or maintenance headaches, we help you modernize it thoughtfully and safely.",
    whoItIsFor: [
      "Businesses running critical legacy web or desktop software that has become slow or hard to change.",
      "Organizations that inherited an unfinished or poorly structured codebase from a previous vendor.",
      "Teams whose staff struggle with confusing screens and high training overhead.",
      "Companies wanting to add modern integrations, mobile access or AI features to an existing platform.",
    ],
    problemsAddressed: [
      "Sluggish page loads, slow reports and database bottlenecks during peak hours.",
      "Outdated user interfaces that slow down staff and fail on tablets or mobile screens.",
      "Fragile code where small changes frequently break unrelated features.",
      "Unsupported frameworks, security exposure or difficult deployment processes.",
      "Inability to add new features or connect modern third-party tools.",
    ],
    deliverables: [
      {
        title: "Technical & Usability Assessment",
        description:
          "A clear review of your existing codebase, database, performance bottlenecks and highest-impact improvement opportunities.",
      },
      {
        title: "Interface & Workflow Redesign",
        description:
          "Cleaner, faster screens that reduce clicks, improve readability and support modern devices without losing familiar workflows.",
      },
      {
        title: "Incremental Architecture Upgrades",
        description:
          "Step-by-step framework updates, query optimization, modular refactoring and automated testing to restore stability.",
      },
      {
        title: "New Capability Extensions",
        description:
          "Adding APIs, role permissions, reporting dashboards, integrations or AI assistants onto your existing foundation.",
      },
      {
        title: "Controlled Migration Plans",
        description:
          "Careful rollout strategies that protect live operational data and minimize disruption to daily work.",
      },
    ],
    integrationConsiderations: [
      "We assess whether targeted refactoring, strangler-pattern replacement or a phased rebuild gives you the best risk-to-cost balance.",
      "Data integrity and rollback safety are prioritized whenever database schemas or core workflows are updated.",
      "Existing user habits are respected so staff can transition smoothly without operational downtime.",
    ],
    deliveryApproach: [
      {
        stage: "Discover",
        detail:
          "Inspect the existing system, talk with daily users and separate urgent reliability issues from longer-term enhancements.",
      },
      {
        stage: "Define",
        detail:
          "Agree on a staged improvement plan—stabilizing what matters first rather than recommending an unnecessary full rewrite.",
      },
      {
        stage: "Build",
        detail:
          "Ship improvements in controlled releases with thorough verification against live workflows and data.",
      },
      {
        stage: "Improve",
        detail:
          "Continue refining performance, security and features as your team settles into the modernized system.",
      },
    ],
    faqs: [
      {
        question: "Can you work with software built by another developer or agency?",
        answer:
          "Yes, provided you have access to the source code and hosting environment. We start with a structured code and architecture review to give you an honest assessment before committing to changes.",
      },
      {
        question: "Will we have to stop using our system while it is modernized?",
        answer:
          "In most cases, modernization is carried out incrementally in parallel environments so your team can keep working with minimal disruption during cutovers.",
      },
      {
        question: "How do we decide between improving our current system and rebuilding it?",
        answer:
          "During discovery we weigh the health of the existing codebase, ongoing maintenance cost and your future roadmap, then present a clear recommendation with trade-offs.",
      },
    ],
    ctaHeadline: "Have an existing system that is holding your team back?",
    ctaSubtext:
      "Tell us what software you are running and what is not working well. We will help you evaluate the most practical way to improve it.",
    defaultEnquiryTopic: "Improve an existing system",
  },
  {
    slug: "cloud-and-support",
    code: "06",
    title: "Cloud, Deployment & Ongoing Support",
    shortTitle: "Cloud & Support",
    homepageSummary:
      "Deployment, monitoring, maintenance and continued product improvement.",
    examples: [
      "Structured cloud hosting, staging environments and automated deployments",
      "Application monitoring, backup routines and security updates",
      "Ongoing feature enhancements and dependable technical support",
    ],
    metaTitle: "Cloud, Deployment & Ongoing Support",
    metaDescription:
      "Dependable cloud deployment, monitoring, maintenance and ongoing engineering support to keep business software reliable after launch.",
    headline: "Keep your software dependable, secure and evolving after launch.",
    intro:
      "Launching software is the start of its operational life, not the finish line. Businesses change, dependencies age and real usage reveals new opportunities. We provide structured cloud deployment, monitoring and ongoing engineering support so your systems stay healthy over time.",
    whoItIsFor: [
      "Businesses launching a new application that need clean, repeatable production hosting.",
      "Organizations without a full internal DevOps or software maintenance team.",
      "Companies that want a long-term engineering partner for regular enhancements and fixes.",
      "Teams experiencing unreliable deployments, manual server work or poor visibility into outages.",
    ],
    problemsAddressed: [
      "Risky manual deployments that cause avoidable downtime or configuration drift.",
      "Lack of reliable backups, monitoring or clear recovery procedures.",
      "Security patches and dependency updates piling up without an owner.",
      "Slow response when operational bugs or urgent business changes arise.",
      "Software gradually falling behind business needs after the initial launch.",
    ],
    deliverables: [
      {
        title: "Cloud Setup & Deployment Pipelines",
        description:
          "Clean staging and production environments with repeatable CI/CD deployments and environment separation.",
      },
      {
        title: "Monitoring, Logging & Backups",
        description:
          "Uptime checks, error tracking, structured logs and scheduled database backup verification.",
      },
      {
        title: "Maintenance & Security Hygiene",
        description:
          "Routine dependency updates, SSL/domain management, performance tuning and vulnerability reviews.",
      },
      {
        title: "Ongoing Product Iteration",
        description:
          "Planned enhancements, new reports, workflow adjustments and user-requested improvements over time.",
      },
    ],
    integrationConsiderations: [
      "Infrastructure is provisioned in your own cloud accounts so you retain full ownership and direct billing visibility.",
      "Support scope, response expectations and maintenance windows are clearly defined in the agreed support arrangement.",
      "We prioritize simple, maintainable cloud architectures over unnecessary infrastructure complexity.",
    ],
    deliveryApproach: [
      {
        stage: "Discover",
        detail:
          "Review your current hosting, deployment process, backup posture and operational criticality.",
      },
      {
        stage: "Define",
        detail:
          "Agree on infrastructure improvements, monitoring coverage and an ongoing support cadence that matches your needs.",
      },
      {
        stage: "Build",
        detail:
          "Establish clean deployment pipelines, automated backups and observability across staging and production.",
      },
      {
        stage: "Improve",
        detail:
          "Provide ongoing maintenance, resolve issues promptly and ship scheduled product improvements.",
      },
    ],
    faqs: [
      {
        question: "Do you only support software that Disruptive Solutions built?",
        answer:
          "While many clients continue with us after a build, we can also take on maintenance and ongoing improvement for existing applications following an initial technical review.",
      },
      {
        question: "Are hosting and cloud infrastructure accounts in our name?",
        answer:
          "Yes. We recommend hosting accounts, domains and third-party subscriptions remain under your organization's ownership.",
      },
      {
        question: "How are support and ongoing enhancements structured?",
        answer:
          "Support scope, response arrangements and ongoing development capacity are agreed in the proposal or support contract based on your operational requirements.",
      },
    ],
    ctaHeadline: "Need reliable deployment or ongoing engineering support?",
    ctaSubtext:
      "Tell us about your application and hosting setup. We will help you put a dependable maintenance and improvement plan in place.",
    defaultEnquiryTopic: "Ongoing development and support",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
