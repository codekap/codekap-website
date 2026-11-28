export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  category: "Web & Mobile" | "Enterprise Systems" | "AI & Automation" | "Growth & Marketing";
  description: string;
  icon: string; // Lucide icon name
  features: string[];
  technologies: string[];
}

export const services: ServiceItem[] = [
  // 1. Website Development
  {
    id: "web-dev",
    slug: "web-dev",
    number: "01",
    title: "Website Development",
    category: "Web & Mobile",
    description: "High-performance, secure, and SEO-optimized web solutions using React, Next.js, and modern headless architectures. We build corporate, business, landing page, portfolio, e-commerce, hotel, educational, travel, and real estate websites.",
    icon: "Globe",
    features: [
      "Corporate & Business Websites",
      "High-Converting Landing Pages",
      "E-Commerce & Retail Stores",
      "Hotel & Travel Booking Sites",
      "Real Estate Listings Portals",
      "Educational Institution Portals",
      "Bespoke Custom Web Applications"
    ],
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vercel", "Cloudflare"]
  },
  // 2. Mobile App Development
  {
    id: "mobile-dev",
    slug: "mobile-dev",
    number: "02",
    title: "Mobile App Development",
    category: "Web & Mobile",
    description: "Native and hybrid mobile applications focused on fluid animations, offline capabilities, and seamless integration with hardware ecosystems. We deliver iOS, Android, and cross-platform apps.",
    icon: "Smartphone",
    features: [
      "Native iOS (Swift) Development",
      "Native Android (Kotlin) Development",
      "Cross-Platform Hybrid (Flutter & React Native)",
      "Secure Enterprise Mobile Apps",
      "Society & Community Applications",
      "Educational & Student Apps",
      "Business & CRM Connected Apps"
    ],
    technologies: ["Flutter", "React Native", "Swift", "Kotlin", "Firebase", "SQLite"]
  },
  // 3. Custom Software
  {
    id: "custom-software",
    slug: "custom-software",
    number: "03",
    title: "Custom Software",
    category: "Web & Mobile",
    description: "Tailored business software solutions engineered to address your organization's unique operational bottlenecks and integration requirements.",
    icon: "Code",
    features: [
      "Custom Workflow Management",
      "Legacy Codebase Re-engineering",
      "Bespoke Internal Tools & Utility Portals",
      "Third-Party API & Middleware Integrations"
    ],
    technologies: ["Node.js", "TypeScript", "Go", "PostgreSQL", "Docker", "AWS"]
  },
  // 4. CRM
  {
    id: "crm",
    slug: "crm",
    number: "04",
    title: "CRM Solutions",
    category: "Enterprise Systems",
    description: "Custom Customer Relationship Management systems designed to streamline lead acquisition, track customer history, and automate sales pipelines.",
    icon: "Users",
    features: [
      "Lead Capture & Pipeline Management",
      "Customer Interaction History Tracking",
      "Sales Automation & Auto-responders",
      "Custom Analytical Reporting Dashboards"
    ],
    technologies: ["Next.js", "Prisma", "PostgreSQL", "Tailwind CSS", "Node.js"]
  },
  // 5. ERP
  {
    id: "erp",
    slug: "erp",
    number: "05",
    title: "ERP Solutions",
    category: "Enterprise Systems",
    description: "Enterprise Resource Planning frameworks built to synchronize your supply chain, inventory, human resources, accounting, and operations.",
    icon: "Briefcase",
    features: [
      "Real-Time Inventory & Stock Tracking",
      "Integrated Accounting & Financial Ledgers",
      "HR Payroll & Performance Management",
      "Supply Chain & Procurement Workflows"
    ],
    technologies: ["React", "Express", "Node.js", "PostgreSQL", "Docker"]
  },
  // 6. LMS
  {
    id: "lms",
    slug: "lms",
    number: "06",
    title: "LMS Solutions",
    category: "Enterprise Systems",
    description: "Learning Management Systems enabling online course delivery, dynamic student assessments, attendance tracking, and grading metrics.",
    icon: "GraduationCap",
    features: [
      "Online Course & Curriculum Publishers",
      "Interactive Quiz & Assessment Engines",
      "Student Attendance & Grade tracking",
      "Parent & Institution Control Panels"
    ],
    technologies: ["Next.js", "Node.js", "PostgreSQL", "AWS S3", "Tailwind CSS"]
  },
  // 7. HRMS
  {
    id: "hrms",
    slug: "hrms",
    number: "07",
    title: "HRMS Solutions",
    category: "Enterprise Systems",
    description: "Human Resource Management Systems to simplify employee onboarding, document tracking, leave scheduling, and payroll disbursement.",
    icon: "Folder",
    features: [
      "Employee Database & Profile Tracking",
      "Leave Requests & Approval Workflows",
      "Digital Onboarding Documentation",
      "Timesheets & Holiday Calendars"
    ],
    technologies: ["React", "Nest.js", "PostgreSQL", "Docker", "Tailwind CSS"]
  },
  // 8. SaaS Development
  {
    id: "saas-dev",
    slug: "saas-dev",
    number: "08",
    title: "SaaS Development",
    category: "Web & Mobile",
    description: "Full-cycle multi-tenant software development from MVP creation to global cloud scaling. We design secure database isolation and automated billing.",
    icon: "Cloud",
    features: [
      "Multi-Tenant Database Architectures",
      "Subscription Billing & Invoicing (Stripe/Razorpay)",
      "Bespoke Dashboard Analytics Engines",
      "Global Microservice Deployments"
    ],
    technologies: ["Next.js", "PostgreSQL", "Stripe", "Docker", "Vercel", "Cloudflare"]
  },
  // 9. AI Automation
  {
    id: "ai-automation",
    slug: "ai-automation",
    number: "09",
    title: "AI Automation",
    category: "AI & Automation",
    description: "Integrating Large Language Models (LLMs) and custom AI pipelines directly into your operational workflow to automate customer support and information extraction.",
    icon: "Brain",
    features: [
      "Custom AI Chatbots & Customer Agents",
      "Autonomous Workflow Automation Agents",
      "RAG & Private Document Training",
      "WhatsApp & API Automated Integrations"
    ],
    technologies: ["OpenAI API", "Gemini API", "Python", "LangChain", "Vector DBs"]
  },
  // 10. Business Automation
  {
    id: "business-automation",
    slug: "business-automation",
    number: "10",
    title: "Business Automation",
    category: "AI & Automation",
    description: "Systematizing repetitive tasks, syncing CRM data, and configuring API webhooks to save operational hours.",
    icon: "Cpu",
    features: [
      "WhatsApp API Business Integrations",
      "Custom Cron Schedules & Webhook Handlers",
      "Zapier & Make Automation Pipelines",
      "Database Synchronization Workflows"
    ],
    technologies: ["Python", "Node.js", "Make.com", "Zapier", "REST APIs"]
  },
  // 11. Cloud Solutions
  {
    id: "cloud-solutions",
    slug: "cloud-solutions",
    number: "11",
    title: "Cloud Solutions",
    category: "AI & Automation",
    description: "Configuring elastic cloud infrastructures, container orchestration pipelines, and DDoS edge protection.",
    icon: "Server",
    features: [
      "AWS & Google Cloud Setup & Tuning",
      "Docker Containerization & Kubernetes",
      "Cloudflare CDN & Edge Routing",
      "Serverless Scalable Backend Hosting"
    ],
    technologies: ["AWS", "Google Cloud", "Docker", "Kubernetes", "Cloudflare"]
  },
  // 12. Maintenance
  {
    id: "maintenance",
    slug: "maintenance",
    number: "12",
    title: "Support & Maintenance",
    category: "AI & Automation",
    description: "24/7 dedicated support contracts, security audits, database backups, and framework upgrades to ensure zero downtime.",
    icon: "Shield",
    features: [
      "Continuous Server Uptime Monitoring",
      "Regular Security Vulnerability Auditing",
      "Framework & Package Dependency Updates",
      "Automated DB Backups & Disaster Recovery"
    ],
    technologies: ["UptimeRobot", "GitHub Actions", "AWS CloudWatch", "Docker"]
  },
  // 13. Technology Consulting
  {
    id: "technology-consulting",
    slug: "technology-consulting",
    number: "13",
    title: "Technology Consulting",
    category: "AI & Automation",
    description: "Reviewing legacy architecture, drafting database sizing, recommending tech stacks, and conducting pre-funding codebase checks.",
    icon: "Compass",
    features: [
      "High-Fidelity Technical Audits",
      "Database & Infrastructure Sizing Plans",
      "Modular Framework Recommendations",
      "Code Reviews & Security Assessments"
    ],
    technologies: ["System Design", "Sizing Audits", "Figma", "AWS Architecture"]
  },
  // 14. Digital Marketing
  {
    id: "marketing",
    slug: "marketing",
    number: "14",
    title: "Digital Marketing",
    category: "Growth & Marketing",
    description: "Data-driven scale strategies designed to drive conversion, improve retention, and maximize paid advertising ROI.",
    icon: "Megaphone",
    features: [
      "Google Search & Display Advertising",
      "Meta Ads (Facebook & Instagram)",
      "LinkedIn B2B Lead Acquisition Campaigns",
      "Performance Funnel Tracking & Optimizations"
    ],
    technologies: ["Google Ads", "Meta Ads Manager", "LinkedIn Campaign Manager", "Google Analytics"]
  },
  // 15. SEO
  {
    id: "seo",
    slug: "seo",
    number: "15",
    title: "SEO Campaigns",
    category: "Growth & Marketing",
    description: "Technical SEO audits, keyword gap mapping, on-page optimization, and authority link-building to scale search impressions.",
    icon: "Search",
    features: [
      "Comprehensive Technical SEO Audits",
      "Competitor Keyword Gap Analysis",
      "Local SEO Map Optimization",
      "Semantic HTML & Metadata Hardening"
    ],
    technologies: ["Google Search Console", "Ahrefs", "SEMrush", "Screaming Frog"]
  }
];
