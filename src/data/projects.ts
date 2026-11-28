export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  client: string;
  industry: string;
  problem: string;
  challenge: string;
  solutionDelivered: string;
  solution: string;
  technologiesUsed: string[];
  technologies: string[];
  servicesProvided: string[];
  category: string;
  image: string;
  gallery: string[];
  results: string[];
  year: string;
  status: "Live" | "Coming Soon";
}

export const projects: ProjectItem[] = [
  {
    id: "munger-infotech",
    slug: "munger-infotech",
    title: "Munger Infotech Business Setup",
    subtitle: "PHP catalog portal, billing engine, and regional SEO setup",
    client: "Munger Infotech",
    industry: "Computer Sales & IT Solutions",
    problem: "Munger Infotech required a unified online footprint to display hardware catalog inventory, collect local sales inquiries, and run local SEO keyword attribution.",
    challenge: "Handling manual paperwork billing records and relying solely on local walk-in traffic for software sales queries.",
    solutionDelivered: "CodeKap worked with Munger Infotech on its business website, digital presence, SEO/digital marketing and business software requirements.",
    solution: "Developed an inventory showcase catalog website, set up local SEO mappings, and implemented billing and invoicing software built on PHP.",
    technologiesUsed: ["PHP", "MySQL", "HTML5", "Bootstrap"],
    technologies: ["PHP", "MySQL", "HTML5", "Bootstrap"],
    servicesProvided: ["Website Development", "Digital Marketing", "SEO", "Billing & Accounting System"],
    category: "Website Development",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80",
    gallery: [],
    results: [
      "Website development & catalog completed.",
      "Billing and accounting system implemented.",
      "SEO setup and digital presence established."
    ],
    year: "2025",
    status: "Live"
  },
  {
    id: "easy-to-live",
    slug: "easy-to-live",
    title: "Easy To Live Rental Platform",
    subtitle: "React web interface, Firebase/Supabase integrations, and AWS S3",
    client: "Easy To Live",
    industry: "Rental & Utility Booking Platform",
    problem: "Easy To Live needed a real-time platform to handle utility booking logs, coordinate rental properties, and manage media uploads.",
    challenge: "Preventing double-booking conflicts and handling high-volume host property photo uploads without speed drops.",
    solutionDelivered: "Developed the mobile application, website, UI/UX layouts, branding identity, and backend cloud integrations.",
    solution: "Engineered guest dashboard interfaces, configured Supabase and Firebase data layers, and integrated AWS S3 media pipelines.",
    technologiesUsed: ["React", "Node.js", "Firebase", "Supabase", "AWS S3"],
    technologies: ["React", "Node.js", "Firebase", "Supabase", "AWS S3"],
    servicesProvided: ["Mobile Application", "Website", "UI/UX", "Branding", "Backend & Cloud Integration"],
    category: "Custom Software",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80",
    gallery: [],
    results: [
      "Mobile application and website launched.",
      "Supabase & Firebase backend database systems integrated.",
      "AWS S3 file upload pipeline implemented."
    ],
    year: "2026",
    status: "Live"
  },
  {
    id: "craaazy-monks",
    slug: "craaazy-monks",
    title: "Craaazy Monks Digital Branding",
    subtitle: "PHP website development, Google Analytics, and Meta Ads setups",
    client: "Craaazy Monks",
    industry: "Restaurant & Kids Play Area",
    problem: "The brand needed an interactive portal to handle seat allocations and run hyper-local B2C marketing campaigns.",
    challenge: "Maintaining weekend footfall consistency and tracking ROI on traditional advertising.",
    solutionDelivered: "CodeKap designed and developed their business website, managed social media campaigns, and structured local digital presence.",
    solution: "Built the business website on PHP, managed local Meta Ads campaigns, and implemented Google Analytics tracking.",
    technologiesUsed: ["PHP", "Meta Ads Management", "Google Analytics"],
    technologies: ["PHP", "Meta Ads Management", "Google Analytics"],
    servicesProvided: ["Website Development", "Digital Marketing", "Social Media Marketing", "Brand & Digital Presence"],
    category: "Branding & Marketing",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
    gallery: [],
    results: [
      "Website development and menu catalog completed.",
      "Meta Ads campaign structures set up and managed.",
      "Social media presence and brand guidelines established."
    ],
    year: "2025",
    status: "Live"
  },
  {
    id: "vkings-solutions",
    slug: "vkings-solutions",
    title: "VKings Solutions Web Showcase",
    subtitle: "Custom web design and corporate business profile",
    client: "VKings Solutions",
    industry: "IT Services & Web Development",
    problem: "The client required a professional corporate website to showcase technical consulting services.",
    challenge: "Drafting visual hierarchies that align with modern consulting aesthetics.",
    solutionDelivered: "Website Development",
    solution: "Designed and built their corporate business website.",
    technologiesUsed: ["Technology details available on request"],
    technologies: ["Technology details available on request"],
    servicesProvided: ["Website Development"],
    category: "Website Development",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    gallery: [],
    results: [
      "Website development completed successfully."
    ],
    year: "2025",
    status: "Live"
  },
  {
    id: "apki-cab",
    slug: "apki-cab",
    title: "Apki Cab Mobility System",
    subtitle: "Android Kotlin client applications and Firebase tracking",
    client: "Apki Cab",
    industry: "Cab / Mobility Platform",
    problem: "The client needed a mobility application to coordinate booking requests and assign trips.",
    challenge: "Handling driver tracking coordinates and booking flow updates.",
    solutionDelivered: "Mobile Application / Cab Platform",
    solution: "Engineered mobility application client apps using Kotlin and Android Studio connected to Firebase.",
    technologiesUsed: ["Android Studio", "Kotlin", "Firebase"],
    technologies: ["Android Studio", "Kotlin", "Firebase"],
    servicesProvided: ["Mobile Application", "Cab Platform Development"],
    category: "Mobile Applications",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80",
    gallery: [],
    results: [
      "Android application built and configured.",
      "Firebase database system integrated for real-time logs."
    ],
    year: "2025",
    status: "Live"
  },
  {
    id: "sonakart",
    slug: "sonakart",
    title: "Sonakart Jewellery Catalog",
    subtitle: "Luxury catalog brand storefront",
    client: "Sonakart",
    industry: "Jewellery Brand",
    problem: "Sonakart wanted a digital catalog interface to present luxury gold collections and route purchase leads to sales staff.",
    challenge: "Traditional PDF catalogs were difficult to update and slow to load for high-resolution gold items.",
    solutionDelivered: "CodeKap built a clean, premium visual catalog, set up brand guidelines, and configured edge networks for rapid load speeds.",
    solution: "Designed and implemented a Next.js e-catalog storefront with fast caching via Cloudflare CDN.",
    technologiesUsed: ["Next.js", "Tailwind CSS", "Cloudflare", "Figma"],
    technologies: ["Next.js", "Tailwind CSS", "Cloudflare", "Figma"],
    servicesProvided: ["Website Development", "Brand Identity Setup", "WhatsApp Lead Routing"],
    category: "Website Development",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80",
    gallery: [],
    results: [
      "Catalog page loads optimized via edge networks.",
      "Integrated direct WhatsApp lead routing buttons.",
      "Interactive product catalog and search interface."
    ],
    year: "2025",
    status: "Live"
  },
  {
    id: "sarcasmx",
    slug: "sarcasmx",
    title: "SarcasmX Fashion Drop",
    subtitle: "D2C streetwear collection launch site",
    client: "SarcasmX",
    industry: "Fashion / Clothing Brand",
    problem: "SarcasmX required a fast landing page to release capsule fashion items and integrate tracking pixels for ad retargeting.",
    challenge: "Needed a clean landing page layout that could sustain traffic surges during hype releases.",
    solutionDelivered: "We built an optimized, high-converting launch page, aligned branding guidelines, and set up Meta tracking pixels.",
    solution: "Developed a Next.js static launch page integrated with Meta Tracking Pixels and custom CSS layouts.",
    technologiesUsed: ["React", "TypeScript", "Tailwind CSS", "Meta Pixels"],
    technologies: ["React", "TypeScript", "Tailwind CSS", "Meta Pixels"],
    servicesProvided: ["Website Development", "Meta Pixel Configuration", "Campaign Integration"],
    category: "Website Development",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
    gallery: [],
    results: [
      "Optimized static release pages running on edge CDN.",
      "Tracking pixel setup configured for audience marketing.",
      "Responsive layout rendering across mobile viewports."
    ],
    year: "2026",
    status: "Live"
  }
];
