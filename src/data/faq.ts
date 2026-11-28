export interface FAQItem {
  question: string;
  answer: string;
  category: "General" | "Development" | "Pricing" | "Products" | "AI & Support";
}

export const faqs: FAQItem[] = [
  // General
  {
    question: "Who is CodeKap and what is your legal entity status?",
    answer: "CodeKap is a technology company focused on custom software engineering, SaaS products, AI automation, and digital growth. We operate under the registered corporate name CODEKAPS DIGITAL INNOVATIONS PRIVATE LIMITED, incorporated on 17 April 2025 (CIN: U62099BR2025PTC075212).",
    category: "General"
  },
  {
    question: "Is CODEKAPS DIGITAL INNOVATIONS PRIVATE LIMITED a recognized startup?",
    answer: "Yes. CODEKAPS DIGITAL INNOVATIONS PRIVATE LIMITED is officially recognized by the Department for Promotion of Industry and Internal Trade (DPIIT), Ministry of Commerce and Industry, Government of India, under registration number DIPP204712.",
    category: "General"
  },
  {
    question: "What compliance certifications do you hold?",
    answer: "We are ISO 9001:2015 Certified (Quality Management System, Certificate: QSR/QC/2606462904) and registered with the Ministry of MSME (UDYAM-PB-20-0104502). All our invoicing is fully GST-compliant.",
    category: "General"
  },
  {
    question: "Where are your corporate offices located?",
    answer: "Our operational office is located in Zirakpur, Punjab. Our registered office is situated in Munger, Bihar (811201). We serve businesses across India and international partners globally.",
    category: "General"
  },
  
  // Development
  {
    question: "What core tech stack do you recommend for web platforms?",
    answer: "We specialize in modern frontend and backend architectures. Our default stack for enterprise-grade web applications is React, Next.js (App Router), TypeScript, Tailwind CSS, Node.js, and PostgreSQL, deployed on AWS, Vercel, or Google Cloud.",
    category: "Development"
  },
  {
    question: "Do you develop native or cross-platform mobile apps?",
    answer: "We support both approaches. For cross-platform efficiency, we build using Flutter or React Native, which share a single high-performance codebase for iOS and Android. We also write native Swift and Kotlin apps for projects requiring hardware integration.",
    category: "Development"
  },
  {
    question: "How do you handle source code control and project transparency?",
    answer: "We host all development on private GitHub repositories. Clients receive full collaborator access to track changes, review code commits, and check automated test logs. Weekly Loom sprint video walk-throughs are provided by your dedicated PM.",
    category: "Development"
  },
  {
    question: "Do you provide staging environments before production launches?",
    answer: "Absolutely. We host intermediate builds on staging URLs (e.g., Vercel preview branch domains or private AWS EC2 containers) so your team can test features and sign off on designs before deployment.",
    category: "Development"
  },

  // Pricing
  {
    question: "What are the starting prices for your website development packages?",
    answer: "Our Landing Page package starts at ₹7,999, Business Website starts at ₹14,999, Premium Business Website starts at ₹24,999, and full E-Commerce setups start at ₹34,999. Mobile app development starts at ₹49,999 onwards.",
    category: "Pricing"
  },
  {
    question: "How are custom CRM, ERP, and SaaS quotes calculated?",
    answer: "Custom platforms are evaluated based on data architecture isolation, user seat roles, number of modules (e.g., inventory vs payroll), third-party API hook costs, and development timelines. We supply a detailed scope document with fixed pricing.",
    category: "Pricing"
  },
  {
    question: "What is included in the ₹9,999/month Digital Marketing starter package?",
    answer: "It includes visual branding designs, weekly social media posts, on-page SEO audits, organic lead funnel setup, and monthly performance tracking reports. Ad budget spend is paid directly to the ad network channels.",
    category: "Pricing"
  },
  {
    question: "Are there any hidden costs in your pricing models?",
    answer: "No. All our quotes explicitly state costs for hosting, domain registration, premium API keys, SMS gateways, and post-launch maintenance. We believe in 100% pricing transparency.",
    category: "Pricing"
  },

  // Products
  {
    question: "What is your Smart Society Management Platform?",
    answer: "It is a ready-to-deploy, customizable portal and app ecosystem built for residential communities. Key features include visitor gate security verification, maintenance invoice ledger billing, resident forums, facility bookings, and compliance records.",
    category: "Products"
  },
  {
    question: "Can the Smart Society Management Platform integrate with existing gate hardware?",
    answer: "Yes. Our platform connects to standard ANPR (Automatic Number Plate Recognition) cameras, RFID gate barriers, biometric sensors, and handheld security guard tablets via secure REST APIs.",
    category: "Products"
  },
  {
    question: "What is EduKap LMS?",
    answer: "EduKap LMS is an AI-powered Learning Management System tailored for institutions. It includes student and instructor dashboards, attendance logs, lesson libraries, dynamic anti-cheat online exams, and payroll tracking modules.",
    category: "Products"
  },
  {
    question: "Is EduKap LMS compliant with educational standards?",
    answer: "Yes, it supports multi-tenant school divisions, course materials packaging, and secure administrative reporting dashboards compliant with standard curriculum structures.",
    category: "Products"
  },

  // AI & Support
  {
    question: "How do you secure vectorized user data in your AI solutions?",
    answer: "We ensure absolute privacy. Our custom AI agents and WhatsApp chatbot pipelines utilize enterprise-grade isolated data vaults. We configure private Vector DBs (e.g., Pinecone, pgvector) with encryption keys so user data is never leaked or used to train open models.",
    category: "AI & Support"
  },
  {
    question: "What does your WhatsApp API Business Automation cover?",
    answer: "We build automated lead capture chatbots, order receipts confirmation scripts, automatic appointment booking, and instant support escalations utilizing official WhatsApp Cloud API templates.",
    category: "AI & Support"
  },
  {
    question: "What post-launch maintenance support SLAs do you provide?",
    answer: "Standard web projects receive 1 to 3 months of free support. Custom CRM, ERP, LMS, and SaaS platforms receive 6 months of priority SLA support covering security updates, server uptime, and database backups.",
    category: "AI & Support"
  },
  {
    question: "Do you offer dedicated SEO and PPC management after code delivery?",
    answer: "Yes. We offer ongoing SEO optimization packages, Google Search & Display Ads PPC monitoring, and Meta Ads performance audits to scale your B2B lead acquisition pipelines.",
    category: "AI & Support"
  }
];
