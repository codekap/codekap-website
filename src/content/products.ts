export interface ProductItem {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  icon: string; // Lucide icon name
  features: { title: string; desc: string }[];
  technologies: string[];
  deliverables: string[];
}

export const flagshipProducts: ProductItem[] = [
  {
    id: "smart-society",
    slug: "smart-society",
    title: "AI Smart Society Platform",
    tagline: "Bespoke residential community governance and operations framework.",
    description: "CODEKAPS DIGITAL INNOVATIONS PRIVATE LIMITED presents a comprehensive community management platform designed around residents, property management, local services, communication, requests and society operations. Currently under active development.",
    icon: "Building",
    features: [
      { title: "Visitor Management", desc: "Digital gate logs, QR-code entry invites, and visitor authentication check gates." },
      { title: "Invoicing & Billing", desc: "Automated billing runs, invoice ledger sync, and digital receipt dispatch integrations." },
      { title: "Operations Console", desc: "Structured request filing, technician task routing, and administrative consoles." },
      { title: "Resident Dashboard", desc: "Digital announcement channels, common utility booking schedules, and resident communication tools." }
    ],
    technologies: ["React", "Next.js", "Flutter", "Node.js", "PostgreSQL", "Firebase"],
    deliverables: [
      "Administrative Web Operations Dashboard",
      "Resident iOS & Android Mobile Apps",
      "Security Gate Tablet Application"
    ]
  },
  {
    id: "edukap-lms",
    slug: "edukap-lms",
    title: "EduKap AI LMS",
    tagline: "AI-powered school & institutional learning management ecosystem.",
    description: "CODEKAPS DIGITAL INNOVATIONS PRIVATE LIMITED presents an AI-powered learning and competitive-exam platform being developed for education, online assessments, and exam-preparation use cases.",
    icon: "GraduationCap",
    features: [
      { title: "AI Diagnostic Engine", desc: "Smart question curation, personalized quiz tracking, and weakness analysis dashboards." },
      { title: "Curriculum Manager", desc: "Multi-format content hosting (lecture videos, PDFs) and assignment routing rules." },
      { title: "Online Testing", desc: "Structured evaluation portals, timed quiz controls, and automated multiple-choice scoring." },
      { title: "Student Progress Panel", desc: "Comprehensive weak-point tracking graphs, scores timelines, and grade indices." }
    ],
    technologies: ["Next.js", "TypeScript", "Python (AI model scripts)", "PostgreSQL", "AWS S3"],
    deliverables: [
      "Institutional Administrator Management Console",
      "Teacher Portal & Classroom Dashboard",
      "Student Web Portal & Hybrid App Mobile Bundles"
    ]
  },
  {
    id: "codekap-erp",
    slug: "codekap-erp",
    title: "CodeKap ERP",
    tagline: "Enterprise resource planning system and internal operational engines.",
    description: "CodeKap's planned business management and operations platform designed to bring business workflows, CRM, finance, billing, team operations and internal processes into one ecosystem. Under Active Development.",
    icon: "Cpu",
    features: [
      { title: "Workflow Orchestrator", desc: "Unified project sprints tracking, team tasks allocation tables, and performance audit logs." },
      { title: "CRM & Pipelines", desc: "Secure B2B leads intake pipeline, corporate accounts details lists, and follow-up alerts." },
      { title: "Billing & Invoicing", desc: "Automated tax invoice computation scripts, payments matching pipelines, and revenue ledgers." },
      { title: "Asset Sync Controls", desc: "Centralized client project documents storage system, credential logs, and system accesses." }
    ],
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Redis"],
    deliverables: [
      "Centralized ERP Web Operations Command Console",
      "Billing Ledger & Tax Invoices Sync Modules",
      "Secure Vault Credentials Integration Manager"
    ]
  },
  {
    id: "kairo",
    slug: "kairo",
    title: "Kairo Productivity Companion",
    tagline: "Mobile-first focus tracker and workflow scheduling companion for builders.",
    description: "Kairo is an upcoming proprietary productivity platform designed to help modern remote developers and designers schedule deep-work blocks, eliminate cognitive drift, and synchronize focus states. Currently in private beta.",
    icon: "Clock",
    features: [
      { title: "Focus Blocks", desc: "Minimalist flow timers designed to facilitate distraction-free software development sprints." },
      { title: "Zero-Friction Tasks", desc: "Local-first keyboard-driven task listing with zero administrative overhead." },
      { title: "Team Status Sync", desc: "Lightweight status syncing to communicate deep-work availability to active Slack/Discord teams." },
      { title: "Offline-Ready Sync", desc: "Local-first SQLite storage designed to sync metrics once web connections resume." }
    ],
    technologies: ["React Native", "Expo", "SQLite", "Node.js", "Tailwind CSS"],
    deliverables: [
      "iOS App Store Mobile Application (Beta)",
      "Android Play Store Mobile Application (Beta)",
      "Developer Focus Analytics Web Panel"
    ]
  }
];
