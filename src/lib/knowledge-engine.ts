import { companyDetails } from "@/content/company";
import { contactDetails } from "@/content/contact";
import { socialLinks } from "@/content/social";
import { statistics } from "@/content/statistics";
import { services } from "@/content/services";
import { pricingPlans } from "@/content/pricing";
import { projects } from "@/content/projects";
import { blogPosts } from "@/content/blogs";
import { pressArticles } from "@/content/press";
import { flagshipProducts } from "@/content/products";
import { team } from "@/content/team";
import { testimonials } from "@/content/testimonials";
import { faqs } from "@/content/faq";
import { technologies } from "@/content/technologies";
import { industries } from "@/content/industries";

export interface KnowledgeDoc {
  id: string;
  category:
    | "company"
    | "services"
    | "pricing"
    | "projects"
    | "blogs"
    | "faq"
    | "contact"
    | "team"
    | "press"
    | "products"
    | "reviews"
    | "technologies"
    | "industries"
    | "general";
  title: string;
  keywords: string[];
  description: string;
  bullets?: string[];
  ctaText?: string;
  ctaLink?: string;
  relatedLinks?: { name: string; href: string }[];
}

export function getKnowledgeDocs(): KnowledgeDoc[] {
  const docs: KnowledgeDoc[] = [];

  // 1. Company General Info
  docs.push({
    id: "company-about",
    category: "company",
    title: `About ${companyDetails.name}`,
    keywords: ["who is codekap", "about us", "legal name", "startup india", "dpiit", "iso certified", "msme", "incorporation", "founding"],
    description: `${companyDetails.legalName} (operating as ${companyDetails.name}) is a Startup India recognized and ISO 9001:2015 certified technology company incorporated on ${companyDetails.incorporationDate}. We build websites, mobile apps, enterprise SaaS, and custom AI systems.`,
    bullets: [
      `Legal Registered Name: ${companyDetails.legalName}`,
      `DPIIT Startup India No: ${companyDetails.dpiit}`,
      `ISO Certification: ${companyDetails.iso}`,
      `MSME Registration: ${companyDetails.msme}`,
      `PAN Registered: ${companyDetails.pan}`,
      `CIN Identifier: ${companyDetails.cin}`
    ],
    ctaText: "Read Our Story",
    ctaLink: "/about"
  });

  // 2. Services
  services.forEach((s) => {
    docs.push({
      id: `service-${s.id}`,
      category: "services",
      title: s.title,
      keywords: [s.title.toLowerCase(), s.slug, s.category.toLowerCase(), "custom software", "development", "build", "api"],
      description: s.description,
      bullets: s.features,
      ctaText: `Explore ${s.title}`,
      ctaLink: `/services/${s.slug}`,
      relatedLinks: s.technologies.map(t => ({ name: t, href: "/services" }))
    });
  });

  // 3. Pricing & Costs
  // Websites Pricing
  docs.push({
    id: "pricing-websites",
    category: "pricing",
    title: "Website Development Cost & Pricing Packages",
    keywords: ["website cost", "website price", "landing page pricing", "ecommerce price", "how much website"],
    description: "Our website engineering packages are structured for different corporate sizes, with transparent rates and free maintenance SLAs.",
    bullets: pricingPlans.websites.map(
      (p) => `${p.name}: ${p.price} (Timeline: ${p.timeline}, Support: ${p.support})`
    ),
    ctaText: "Use Cost Calculator",
    ctaLink: "/pricing"
  });

  // Software & Apps Pricing
  docs.push({
    id: "pricing-software",
    category: "pricing",
    title: "Mobile App & Custom Software Pricing",
    keywords: ["mobile app cost", "crm price", "erp pricing", "saas cost", "app price", "custom quote"],
    description: "We build custom CRM, ERP, and SaaS products. Native Android/iOS applications start from ₹49,999, while custom enterprise platforms are provided on bespoke SLA scoping quotes.",
    bullets: pricingPlans.software.map(
      (p) => `${p.name}: ${p.price} (Timeline: ${p.timeline}, Support: ${p.support})`
    ),
    ctaText: "Get Custom Quote",
    ctaLink: "/contact"
  });

  // Growth & Marketing Pricing
  docs.push({
    id: "pricing-marketing",
    category: "pricing",
    title: "Branding & Digital Marketing Pricing",
    keywords: ["seo cost", "marketing price", "ads cost", "branding price", "seo price", "ad setup"],
    description: "Organic search campaigns and paid CPC management. Our monthly SEO and branding optimization plans start from ₹9,999/month.",
    bullets: pricingPlans.marketing.map(
      (p) => `${p.name}: ${p.price} (Timeline: ${p.timeline}, Support: ${p.support})`
    ),
    ctaText: "Contact Marketing Lead",
    ctaLink: "/contact"
  });

  // 4. Projects & Portfolio
  projects.forEach((p) => {
    docs.push({
      id: `project-${p.id}`,
      category: "projects",
      title: p.title,
      keywords: [p.client.toLowerCase(), p.industry.toLowerCase(), "case study", p.slug, "portfolio", "delivered"],
      description: `${p.subtitle}. Industry: ${p.industry}. Problem Solved: ${p.problem}`,
      bullets: p.results,
      ctaText: "View Case Study",
      ctaLink: `/portfolio/${p.slug}`
    });
  });

  // 5. Technologies
  technologies.forEach((t) => {
    docs.push({
      id: `tech-${t.category.toLowerCase().replace(/[^a-z0-9]/g, "-")}`,
      category: "technologies",
      title: t.category,
      keywords: [t.category.toLowerCase(), ...t.items.map(i => i.toLowerCase()), "tech stack", "languages", "database"],
      description: t.description,
      bullets: t.items,
      ctaText: "Contact Engineering",
      ctaLink: "/contact"
    });
  });

  // 6. Industries
  industries.forEach((ind) => {
    docs.push({
      id: `industry-${ind.slug}`,
      category: "industries",
      title: ind.name,
      keywords: [ind.name.toLowerCase(), ind.slug, "sectors", "verticals", "business models"],
      description: ind.description,
      bullets: ind.deliverables.map(d => `Deliverable: ${d}`),
      ctaText: "Request Sector Spec",
      ctaLink: "/contact"
    });
  });

  // 7. FAQs
  faqs.forEach((f, index) => {
    docs.push({
      id: `faq-${index}`,
      category: "faq",
      title: f.question,
      keywords: ["faq", "help", f.question.toLowerCase(), f.category.toLowerCase()],
      description: f.answer
    });
  });

  // 8. Team
  team.forEach((t) => {
    docs.push({
      id: `team-${t.id}`,
      category: "team",
      title: `${t.name} - ${t.role}`,
      keywords: [t.name.toLowerCase(), t.role.toLowerCase(), t.department.toLowerCase(), "leadership", "founder", "engineer"],
      description: t.bio,
      bullets: [`Department: ${t.department}`, `Contact Email: ${t.email}`],
      ctaText: "Meet Leadership Team",
      ctaLink: "/about#team"
    });
  });

  // 9. Blogs
  blogPosts.forEach((b) => {
    docs.push({
      id: `blog-${b.id}`,
      category: "blogs",
      title: b.title,
      keywords: [b.title.toLowerCase(), b.category.toLowerCase(), b.slug, "insights", "resources", "articles"],
      description: b.excerpt,
      bullets: b.toc.map((t) => t.text),
      ctaText: "Read Article",
      ctaLink: `/resources/${b.slug}`
    });
  });

  // 10. Press room
  pressArticles.forEach((p) => {
    docs.push({
      id: `press-${p.id}`,
      category: "press",
      title: `Featured in ${p.name}`,
      keywords: ["press", "newsroom", p.name.toLowerCase(), "featured in", "editorial"],
      description: p.teaser,
      bullets: [p.excerpt],
      ctaText: "Read Original Release",
      ctaLink: p.url
    });
  });

  // 11. Contact & Office Locations
  docs.push({
    id: "contact-office",
    category: "contact",
    title: "Corporate Offices, Hours & Support Channels",
    keywords: ["office address", "where is office", "operational address", "registered office", "email address", "phone number", "whatsapp link", "business hours", "timing", "response sla"],
    description: `Working Hours: ${contactDetails.workingHours}. Corporate Office: ${contactDetails.addressCorporate}. Registered Office: ${contactDetails.addressRegistered}.`,
    bullets: [
      `Corporate Phone: ${contactDetails.phone}`,
      `Primary Email: ${contactDetails.emailPrimary}`,
      `Operational Hours: ${contactDetails.workingHours}`,
      `SLA Response Priority: Under 2 Hours`
    ],
    ctaText: "Connect Online",
    ctaLink: "/contact"
  });

  // 12. Reviews & Testimonials
  testimonials.forEach((t) => {
    docs.push({
      id: `review-${t.id}`,
      category: "reviews",
      title: `Review by ${t.name} (${t.company})`,
      keywords: ["testimonials", "review", t.name.toLowerCase(), t.company.toLowerCase(), "client quote"],
      description: `"${t.quote}"`,
      bullets: [`Rating: ${t.rating} Stars / 5`, `Review Date: ${t.date}`, `Role: ${t.role}`],
      ctaText: "View Google Reviews",
      ctaLink: "/#reviews"
    });
  });

  // 13. Products
  flagshipProducts.forEach((p) => {
    docs.push({
      id: `product-${p.id}`,
      category: "products",
      title: p.title,
      keywords: [p.title.toLowerCase(), p.slug, "saas product", "flagship", "software solution"],
      description: p.description,
      bullets: p.deliverables,
      ctaText: `Explore ${p.title}`,
      ctaLink: `/products/${p.slug}`
    });
  });

  // 14. Technical, Startup, and Business Expansion
  const expansionDocs: KnowledgeDoc[] = [
    {
      id: "tech-dns",
      category: "technologies",
      title: "What is DNS?",
      keywords: ["dns", "nameservers", "domain name system", "phonebook", "ip address"],
      description: "DNS (Domain Name System) is like the internet's phonebook. It converts readable domain names like codekap.in into server IP addresses so browsers know where to retrieve files.",
      bullets: [
        "Nameservers: Direct queries to hosting providers.",
        "A Record: Points domain to IPv4 addresses.",
        "CNAME Record: Aliases one domain name to another."
      ]
    },
    {
      id: "tech-mx",
      category: "technologies",
      title: "What is an MX Record?",
      keywords: ["mx record", "mail exchange", "emails not working", "email records", "dns mail"],
      description: "MX (Mail Exchanger) Records specify email servers responsible for receiving email messages on behalf of your domain. Incorrect configurations will prevent your business emails from arriving.",
      bullets: [
        "Configures Google Workspace, Microsoft 365, or Zoho Mail hosts.",
        "Requires priority levels (lower numbers have higher priority)."
      ]
    },
    {
      id: "tech-email-security",
      category: "technologies",
      title: "What are TXT, SPF, DKIM, and DMARC Records?",
      keywords: ["txt record", "spf", "dkim", "dmarc", "email spoofing", "spam protection", "email security"],
      description: "DNS authentication protocols that verify your outgoing emails are authorized and have not been altered in transit, protecting your business domain from spoofing, spam, and phishing folders.",
      bullets: [
        "SPF: Declares which IP addresses are authorized to send mail.",
        "DKIM: Attaches cryptographic signatures to outgoing mail headers.",
        "DMARC: Instructs receiving servers how to handle mails failing SPF or DKIM checks."
      ]
    },
    {
      id: "tech-cloudflare",
      category: "technologies",
      title: "What is Cloudflare?",
      keywords: ["cloudflare", "cdn", "caching", "ddos protection", "ssl dns", "edge caching", "dns server"],
      description: "Cloudflare is a secure CDN (Content Delivery Network) that acts as a proxy between visitors and website servers. It provides caching, DNS propagation, free SSL certificates, and DDoS protection.",
      bullets: [
        "Accelerates page speeds by caching assets at edge datacenters.",
        "Protects against malicious bots and network floods."
      ]
    },
    {
      id: "tech-ssl",
      category: "technologies",
      title: "What is SSL / HTTPS?",
      keywords: ["ssl", "https", "encrypt", "padlock", "secure connection", "http"],
      description: "SSL (Secure Sockets Layer) encrypts the communication link between a visitor's browser and your website host, converting HTTP into HTTPS. This secures form entries, cookies, and credit details.",
      bullets: [
        "Secures user authentication pipelines.",
        "Essential SEO ranking factor enforced by modern web browsers."
      ]
    },
    {
      id: "tech-caching",
      category: "technologies",
      title: "What is Caching?",
      keywords: ["caching", "speed optimization", "redis", "varnish", "edge cache", "fast loading"],
      description: "Caching stores static copies of web files in high-speed temporary storage (like RAM or edge servers). This bypasses slow database queries on subsequent loads to accelerate response times.",
      bullets: [
        "Browser Caching: Saves files directly on visitors' devices.",
        "Server-side Caching: Uses stores like Redis or Memcached."
      ]
    },
    {
      id: "tech-hosting-types",
      category: "technologies",
      title: "What are Shared, VPS, Dedicated, and Load Balancers?",
      keywords: ["hosting", "shared hosting", "vps", "dedicated server", "load balancer", "cloud hosting", "aws ec2"],
      description: "Different infrastructure layers for deploying software applications depending on scale, traffic volume, and budget requirements.",
      bullets: [
        "Shared Hosting: Multiple websites share one server's resources (budget friendly).",
        "VPS (Virtual Private Server): Dedicated portion of server resources allocated virtually.",
        "Dedicated Server: An entire physical computer leased exclusively to your website.",
        "Load Balancer: Distributes incoming network traffic across multiple servers to prevent crashes."
      ]
    },
    {
      id: "tech-databases",
      category: "technologies",
      title: "What are MySQL, PostgreSQL, MongoDB, Firebase, and Supabase?",
      keywords: ["database", "mysql", "postgresql", "mongodb", "firebase", "supabase", "firestore", "sql vs nosql"],
      description: "Data storage technologies designed to structure and query your application's user profiles, transaction logs, and content files.",
      bullets: [
        "MySQL & PostgreSQL: Relational SQL stores (great for ACID transactions).",
        "MongoDB: Document NoSQL database (excellent for flexible schema formats).",
        "Firebase: Google's Backend-as-a-Service (real-time Firestore, Auth, Functions).",
        "Supabase: Open-source Firebase alternative built on PostgreSQL (strong relations)."
      ]
    },
    {
      id: "tech-apis",
      category: "technologies",
      title: "What are APIs, REST, GraphQL, JWT, and OAuth?",
      keywords: ["api", "rest api", "graphql", "jwt", "oauth", "token", "authentication", "api integration"],
      description: "APIs (Application Programming Interfaces) allow different systems to communicate. REST and GraphQL dictate data structures, while JWT and OAuth govern access security.",
      bullets: [
        "REST API: Standard endpoints returning JSON models.",
        "GraphQL: Allows clients to request precise fields in a single query query.",
        "JWT (JSON Web Token): Securely transmits verified client identity states.",
        "OAuth: Token-based protocol for third-party integrations (e.g. Sign in with Google)."
      ]
    },
    {
      id: "tech-devops",
      category: "technologies",
      title: "What are Docker, Git, GitHub, and CI/CD?",
      keywords: ["docker", "git", "github", "cicd", "containers", "version control", "deployment pipeline"],
      description: "DevOps tools designed to track code modifications, package runtimes, and automate server releases without manual uploads.",
      bullets: [
        "Git: Version control tool for tracking source code file edits.",
        "GitHub: Cloud repository host hosting team collaboration branches.",
        "Docker: Virtualizes apps inside containers to run identically on local & production.",
        "CI/CD: Continual Integration/Delivery pipelines testing and deploying commits automatically."
      ]
    },
    {
      id: "tech-web-servers",
      category: "technologies",
      title: "What are Nginx, Apache, PHP, Laravel, and Node.js?",
      keywords: ["nginx", "apache", "php", "laravel", "nodejs", "express", "backend frameworks", "server host"],
      description: "Backend runtimes and server wrappers that process requests, communicate with databases, and return HTML/JSON files.",
      bullets: [
        "Nginx & Apache: Web servers that route traffic to backend runtimes.",
        "PHP & Laravel: Server-side scripting runtime and robust structural framework.",
        "Node.js & Express: JavaScript engine for real-time applications and APIs."
      ]
    },
    {
      id: "tech-frontend-platforms",
      category: "technologies",
      title: "What are React, Next.js, Flutter, React Native, Java, Kotlin, and Python?",
      keywords: ["react", "nextjs", "flutter", "react native", "java", "kotlin", "python", "programming languages"],
      description: "Popular software frameworks for crafting responsive web frontends, cross-platform apps, and AI/data models.",
      bullets: [
        "React & Next.js: Component frontends optimized with Server Components and static exports.",
        "Flutter & React Native: Cross-platform mobile SDKs targeting Android/iOS with unified codebases.",
        "Java & Kotlin: Android-native software languages.",
        "Python: The premier language for data engineering and LLM automation."
      ]
    },
    {
      id: "tech-ai-agents",
      category: "technologies",
      title: "What are LLMs, RAG, Vector Databases, and AI Agents?",
      keywords: ["llm", "rag", "vector database", "ai agents", "openai", "gemini", "claude", "prompt engineering", "pinecone", "pgvector"],
      description: "Core modules of modern generative software systems that automate customer support, search catalogs, and summarize long text files.",
      bullets: [
        "LLMs: Large Language Models (OpenAI GPT-4, Gemini Pro, Claude Sonnet) trained on text.",
        "RAG (Retrieval-Augmented Generation): Appends specific internal files to LLM contexts.",
        "Vector Databases: Stores semantic vectors (Pinecone, pgvector) to enable context searches.",
        "AI Agents: Autonomous loops that use tools (APIs) to complete structured schedules."
      ]
    },
    {
      id: "startup-legal",
      category: "company",
      title: "What are GST, Private Limited, MSME, and Startup India?",
      keywords: ["gst", "private limited", "pvt ltd", "msme", "startup india", "udyam registration", "compliance info"],
      description: "Corporate designations and tax parameters that govern businesses in India. CodeKap is fully registered under these registries:",
      bullets: [
        `Private Limited: Incorporated as ${companyDetails.legalName} on ${companyDetails.incorporationDate}.`,
        `Startup India: Recognized under DPIIT registry certificate number: ${companyDetails.dpiit}.`,
        `MSME: Registered Udyam Number: ${companyDetails.msme}.`,
        `GST: Goods & Services Tax compliant.`
      ]
    },
    {
      id: "startup-ip",
      category: "company",
      title: "What are Trademarks, Patents, and Copyrights?",
      keywords: ["trademark", "patent", "copyright", "ip protection", "digital signature", "intellectual property"],
      description: "Legal protections for intellectual property (IP) assets generated during custom software engineering phases.",
      bullets: [
        "Trademark: Protects logos, brand names, and slogans (e.g. CodeKap).",
        "Copyright: Secures original source code, layout artwork, and copy contents.",
        "Patent: Protects novel, non-obvious industrial mechanisms or code architectures."
      ]
    },
    {
      id: "biz-marketing",
      category: "industries",
      title: "What are Leads, Funnels, ROI, CAC, and LTV?",
      keywords: ["lead", "sales funnel", "conversion rate", "roi", "cac", "ltv", "business metrics"],
      description: "Strategic indicators used in custom CRM pipelines and marketing campaigns to track sales productivity and project margins.",
      bullets: [
        "Lead: A prospect showing interest in a business capability.",
        "Sales Funnel: Step-by-step path visitors take to convert into clients.",
        "Conversion Rate: Percentage of prospects executing required CTAs.",
        "CAC (Customer Acquisition Cost): Spend needed to secure one paying customer.",
        "LTV (Lifetime Value): Total gross profit generated by a single customer."
      ]
    },
    {
      id: "biz-operations",
      category: "industries",
      title: "What are CRM, ERP, Landing Pages, and Pipelines?",
      keywords: ["crm", "erp", "landing page", "sales pipeline", "marketing automation"],
      description: "Business automation modules designed to streamline internal client tracking and product logistics.",
      bullets: [
        "CRM: Manages clients, sales leads, follow-ups, and customer support databases.",
        "ERP: Coordinates inventory volumes, billing ledgers, staff shifts, and manufacturing logs.",
        "Landing Page: High-converting single-page template focused on a single promotion CTA.",
        "Sales Pipeline: Visual stage tracking of sales deals from query to sign-off."
      ]
    },
    {
      id: "search-optimization",
      category: "services",
      title: "What are SEO, AEO, and GEO?",
      keywords: ["seo", "aeo", "geo", "search optimization", "ai search ranking", "generative engine optimization"],
      description: "Optimization frameworks that make your brand discoverable across traditional browsers, voice assistants, and AI platforms.",
      bullets: [
        "SEO (Search Engine Optimization): Optimizes layouts for Google algorithms.",
        "AEO (Answer Engine Optimization): Formats structures for voice inputs and short Q&A feeds.",
        "GEO (Generative Engine Optimization): Formats contents to get recommended inside LLM charts (Gemini, ChatGPT, Perplexity)."
      ]
    },
    {
      id: "tech-recommendation",
      category: "general",
      title: "Which technology should I choose for my project?",
      keywords: ["which technology", "technology recommendation", "framework choice", "architecture choose"],
      description: "Framework selection depends entirely on your project's scaling goals, user volume, and startup budget parameters:",
      bullets: [
        "Simple/Corporate Website: PHP, WordPress, or Next.js (depending on dynamic API requirements and budget).",
        "Large/Scaling SaaS Platform: Next.js or React frontend, with a Laravel, Node.js, or Go backend, using PostgreSQL databases, packaged in Docker containers on AWS clouds."
      ],
      ctaText: "Ask Engineering Lead",
      ctaLink: "/contact"
    },
    {
      id: "codekap-capability",
      category: "general",
      title: "Can CodeKap build this project?",
      keywords: ["can you build", "can codekap build", "codekap capability", "supported services"],
      description: "CodeKap develops custom corporate websites, e-commerce stores, native iOS & Android applications, bespoke CRM/ERP systems, and agentic AI automations. We do not construct illegal, gambling, or copyright-infringing platforms.",
      bullets: [
        "Supported: Next.js portals, Flutter mobile apps, custom database dashboards, SEO campaigns.",
        "Unsupported: Casino/Betting systems, adult content platforms, spam/hacking tools."
      ],
      ctaText: "Submit Project Spec",
      ctaLink: "/contact"
    }
  ];

  docs.push(...expansionDocs);

  return docs;
}
