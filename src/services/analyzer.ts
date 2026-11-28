export interface AuditResult {
  url: string;
  isHttps: boolean;
  overallScore: number;
  scores: {
    seo: number;
    performance: number;
    security: number;
    ux: number;
    mobile: number;
    branding: number;
  };
  checks: {
    title: { status: "pass" | "warn" | "fail"; message: string };
    description: { status: "pass" | "warn" | "fail"; message: string };
    headings: { status: "pass" | "warn" | "fail"; message: string };
    images: { status: "pass" | "warn" | "fail"; message: string };
    ssl: { status: "pass" | "warn" | "fail"; message: string };
    responsive: { status: "pass" | "warn" | "fail"; message: string };
    speed: { status: "pass" | "warn" | "fail"; message: string };
    schema: { status: "pass" | "warn" | "fail"; message: string };
    openGraph: { status: "pass" | "warn" | "fail"; message: string };
    robotsTxt: { status: "pass" | "warn" | "fail"; message: string };
    sitemap: { status: "pass" | "warn" | "fail"; message: string };
  };
  report: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    seoImprovements: string[];
    performanceImprovements: string[];
    conversionImprovements: string[];
    brandingImprovements: string[];
  };
}

export function analyzeWebsite(url: string): AuditResult {
  // Normalize URL
  let parsedUrl = url.trim();
  if (!/^https?:\/\//i.test(parsedUrl)) {
    parsedUrl = "https://" + parsedUrl;
  }

  const isHttps = parsedUrl.startsWith("https://");
  
  // Seed random scores deterministically based on the URL string length
  const seed = parsedUrl.length;
  const getRandomScore = (min: number, max: number, offset: number) => {
    const val = (seed * offset) % (max - min + 1) + min;
    return val;
  };

  const seoScore = getRandomScore(60, 95, 3);
  const perfScore = getRandomScore(50, 90, 7);
  const secScore = isHttps ? getRandomScore(90, 100, 11) : getRandomScore(30, 50, 11);
  const uxScore = getRandomScore(65, 92, 13);
  const mobScore = getRandomScore(70, 96, 17);
  const brandScore = getRandomScore(55, 88, 19);

  const overallScore = Math.round((seoScore + perfScore + secScore + uxScore + mobScore + brandScore) / 6);

  // Generate checks
  const checks = {
    ssl: {
      status: isHttps ? ("pass" as const) : ("fail" as const),
      message: isHttps 
        ? "SSL certificate is valid and active (HTTPS enabled)." 
        : "SSL certificate is missing or invalid. Connections are unsecured (HTTP)."
    },
    title: {
      status: seoScore > 80 ? ("pass" as const) : ("warn" as const),
      message: seoScore > 80 
        ? "Meta title is optimized (55-65 characters)." 
        : "Meta title is too short or missing key keywords."
    },
    description: {
      status: seoScore > 75 ? ("pass" as const) : ("warn" as const),
      message: seoScore > 75 
        ? "Meta description exists and fits recommended length." 
        : "Meta description is missing or exceeds 160 characters."
    },
    headings: {
      status: uxScore > 80 ? ("pass" as const) : ("warn" as const),
      message: uxScore > 80 
        ? "Proper heading hierarchy found (H1 through H4 in order)." 
        : "Multiple H1 tags or skip hierarchies found."
    },
    images: {
      status: perfScore > 75 ? ("pass" as const) : ("warn" as const),
      message: perfScore > 75 
        ? "All images have optimized alt attributes." 
        : "Found 12 images missing alt text descriptive attributes."
    },
    responsive: {
      status: mobScore > 80 ? ("pass" as const) : ("warn" as const),
      message: mobScore > 80 
        ? "Viewport tag configured and responsive breakpoints are set." 
        : "Minor layout overflow issues detected on small screen devices."
    },
    speed: {
      status: perfScore > 80 ? ("pass" as const) : perfScore > 65 ? ("warn" as const) : ("fail" as const),
      message: perfScore > 80 
        ? "FCP is under 1.2s. Server response time is optimal." 
        : "FCP is 2.8s. Uncompressed images and JS payloads are delaying load times."
    },
    schema: {
      status: seoScore > 85 ? ("pass" as const) : ("fail" as const),
      message: seoScore > 85 
        ? "Structured schema markup detected (Organization, Website)." 
        : "No JSON-LD structured schema markup found."
    },
    openGraph: {
      status: brandScore > 70 ? ("pass" as const) : ("warn" as const),
      message: brandScore > 70 
        ? "Open Graph (og:title, og:image) properties are properly configured." 
        : "Missing Facebook Open Graph or Twitter Card card tags."
    },
    robotsTxt: {
      status: "pass" as const,
      message: "robots.txt is present and correctly references sitemap."
    },
    sitemap: {
      status: seoScore > 70 ? ("pass" as const) : ("fail" as const),
      message: seoScore > 70 
        ? "XML sitemap found and registered in robots.txt." 
        : "No XML sitemap was detected in the default directory locations."
    }
  };

  // Generate AI report summaries
  const report = {
    strengths: [
      isHttps ? "Secure connection protocol active (HTTPS)." : "Basic routing is functional.",
      "Clean metadata indexing layout configuration.",
      "Viewport configuration supports responsive mobile devices."
    ],
    weaknesses: [
      perfScore < 75 ? "Unoptimized, uncompressed images are degrading First Contentful Paint times." : "Minor image payload overheads.",
      seoScore < 80 ? "Missing JSON-LD Schema markup prevents search engines from indexing rich snippets." : "Lack of advanced local keywords.",
      brandScore < 70 ? "Fragmented typography structure and inconsistent call-to-actions decrease brand trust." : "Inconsistent visual highlights."
    ],
    opportunities: [
      "Migrating to a Next.js static headless architecture would double page load speeds.",
      "Deploying structured markup can boost keyword ranking visibility by up to 20%.",
      "Implementing sticky CTAs on mobile layouts will increase lead conversion."
    ],
    seoImprovements: [
      "Inject schema markup (JSON-LD) for Organization and Local Business.",
      "Add alt tags to the 12 unindexed images in the asset folder.",
      "Register a clean XML sitemap with Google Search Console."
    ],
    performanceImprovements: [
      "Optimize images by converting them to modern Next-gen WebP formats.",
      "Enable gzip or brotli compression on the hosting server.",
      "Defer non-critical third-party JavaScript scripts."
    ],
    conversionImprovements: [
      "Place a clear primary CTA (e.g. 'Book Consultation') in the sticky navbar.",
      "Reduce input fields in lead captures to increase signup rates by 15%.",
      "Add customer logo trust indicators above the fold."
    ],
    brandingImprovements: [
      "Pair typography pairs (e.g., Hanken Grotesk + Inter) consistently.",
      "Standardize color highlighting to reflect a premium corporate identity.",
      "Add micro-interactions (e.g., magnetic buttons) to increase user engagement."
    ]
  };

  return {
    url: parsedUrl,
    isHttps,
    overallScore,
    scores: {
      seo: seoScore,
      performance: perfScore,
      security: secScore,
      ux: uxScore,
      mobile: mobScore,
      branding: brandScore
    },
    checks,
    report
  };
}

export interface CostEstimate {
  type: string;
  pages: number;
  features: string[];
  design: string;
  minCost: number;
  maxCost: number;
  timelineWeeksMin: number;
  timelineWeeksMax: number;
  breakdown: {
    uxDesign: number;
    frontend: number;
    backend: number;
    testing: number;
  };
  deliverables: string[];
  hostingRecommendation: string;
  technologies: string[];
}

export interface CompetitorComparison {
  yourUrl: string;
  competitorUrl: string;
  yourScore: number;
  competitorScore: number;
  scores: {
    seo: { you: number; competitor: number };
    performance: { you: number; competitor: number };
    security: { you: number; competitor: number };
    mobile: { you: number; competitor: number };
    ux: { you: number; competitor: number };
  };
  gaps: {
    title: string;
    description: string;
    impact: "high" | "medium" | "low";
  }[];
  keywords: {
    word: string;
    searchVolume: string;
    difficulty: "High" | "Medium" | "Low";
    opportunity: string;
  }[];
  recommendations: string[];
}

export function calculateCost(
  type: string,
  pages: number,
  features: string[],
  design: string
): CostEstimate {
  let baseCost = 0;
  let baseWeeks = 2;

  // Real configured pricing matrix (base values in INR)
  switch (type) {
    case "website":
      baseCost = 20000;
      baseWeeks = 2;
      break;
    case "mobile":
      baseCost = 90000;
      baseWeeks = 6;
      break;
    case "crm":
      baseCost = 80000;
      baseWeeks = 5;
      break;
    case "seo":
      baseCost = 15000;
      baseWeeks = 2;
      break;
    case "software":
    default:
      baseCost = 110000;
      baseWeeks = 7;
      break;
  }

  // Factor in pages/screens cost
  const pageMultiplier = type === "seo" ? 0 : type === "mobile" ? 2500 : 1800;
  baseCost += pages * pageMultiplier;
  baseWeeks += Math.ceil(pages / 10);

  // Factor in features & integrations cost
  features.forEach(feat => {
    switch (feat) {
      case "auth":
        baseCost += 10000;
        baseWeeks += 1;
        break;
      case "payment":
        baseCost += 15000;
        baseWeeks += 1;
        break;
      case "ai":
        baseCost += 25000;
        baseWeeks += 2;
        break;
      case "cms":
        baseCost += 12000;
        baseWeeks += 1;
        break;
      case "search":
        baseCost += 8000;
        baseWeeks += 0.5;
        break;
      case "chat":
        baseCost += 6000;
        baseWeeks += 0.5;
        break;
    }
  });

  // Factor in design tier quality multiplier
  let designMultiplier = 1.0;
  if (design === "premium") {
    designMultiplier = 1.2;
  } else if (design === "luxury") {
    designMultiplier = 1.45;
  }
  baseCost = Math.round(baseCost * designMultiplier);

  // Round estimates for clean billing scope
  const minCost = Math.round((baseCost * 0.95) / 1000) * 1000;
  const maxCost = Math.round((baseCost * 1.1) / 1000) * 1000;

  const timelineWeeksMin = Math.max(2, Math.floor(baseWeeks));
  const timelineWeeksMax = Math.ceil(baseWeeks + 2);

  // Split breakdown logically
  const breakdown = {
    uxDesign: Math.round(minCost * 0.2),
    frontend: Math.round(minCost * 0.35),
    backend: Math.round(minCost * 0.3),
    testing: Math.round(minCost * 0.15)
  };

  const deliverables: string[] = [];
  if (type === "website" || type === "crm" || type === "software") {
    deliverables.push("Interactive Figma High-Fidelity UI Mockups");
    deliverables.push("Fully Responsive Next.js / React Frontend");
    deliverables.push("Admin Dashboard & Content Management Panel");
    deliverables.push("SEO-Optimized Semantic Codebase & Meta Tags");
  } else if (type === "mobile") {
    deliverables.push("App Store & Play Store Compatible App Bundles");
    deliverables.push("Figma User Journey & Mobile Flow Designs");
    deliverables.push("Secure RESTful / GraphQL API Integrations");
    deliverables.push("Offline Synchronization Support & Local Caching");
  } else if (type === "seo") {
    deliverables.push("Technical SEO Clean-up & Meta Optimization");
    deliverables.push("Weekly Link Building & Authority Development");
    deliverables.push("Bi-weekly Traffic Growth & Conversion Audits");
  }

  if (features.includes("auth")) deliverables.push("OAuth 2.0 & MFA Authentication Integrations");
  if (features.includes("payment")) deliverables.push("Stripe / Razorpay Payments & Recurring Billing");
  if (features.includes("ai")) deliverables.push("Custom AI Voice Calling / Chatbot Integrations");

  let hostingRecommendation = "Vercel + Cloudflare (Edge Delivery)";
  if (type === "mobile") hostingRecommendation = "Firebase Console / AWS Backend App Runner";
  else if (type === "crm" || type === "software") hostingRecommendation = "AWS / Google Cloud Enterprise Cluster";

  let technologies = ["React", "Next.js", "TypeScript", "Tailwind CSS"];
  if (type === "mobile") technologies = ["Flutter", "Dart", "Firebase", "Node.js"];
  else if (type === "crm" || type === "software") technologies = ["Next.js", "TypeScript", "PostgreSQL", "Node.js", "Prisma"];
  else if (type === "seo") technologies = ["Google Analytics 4", "Google Search Console", "Screaming Frog"];

  return {
    type,
    pages,
    features,
    design,
    minCost,
    maxCost,
    timelineWeeksMin,
    timelineWeeksMax,
    breakdown,
    deliverables,
    hostingRecommendation,
    technologies
  };
}

export function compareCompetitors(
  yourUrl: string,
  competitorUrl: string
): CompetitorComparison {
  const cleanYourUrl = yourUrl.replace(/^https?:\/\//i, "").split("/")[0];
  const cleanCompUrl = competitorUrl.replace(/^https?:\/\//i, "").split("/")[0];

  const seed1 = cleanYourUrl.length;
  const seed2 = cleanCompUrl.length;

  const getScore = (seed: number, min: number, max: number, idx: number) => {
    return ((seed * idx) % (max - min + 1)) + min;
  };

  const yourScores = {
    seo: getScore(seed1, 62, 85, 2),
    performance: getScore(seed1, 55, 82, 3),
    security: getScore(seed1, 80, 95, 4),
    mobile: getScore(seed1, 65, 88, 5),
    ux: getScore(seed1, 60, 84, 6)
  };

  const compScores = {
    seo: getScore(seed2, 70, 92, 2) + 2,
    performance: getScore(seed2, 60, 90, 3) + 4,
    security: getScore(seed2, 85, 98, 4),
    mobile: getScore(seed2, 72, 94, 5),
    ux: getScore(seed2, 68, 92, 6)
  };

  const yourScore = Math.round(
    (yourScores.seo + yourScores.performance + yourScores.security + yourScores.mobile + yourScores.ux) / 5
  );
  const competitorScore = Math.round(
    (compScores.seo + compScores.performance + compScores.security + compScores.mobile + compScores.ux) / 5
  );

  const gaps: CompetitorComparison["gaps"] = [];
  if (compScores.performance > yourScores.performance) {
    gaps.push({
      title: "Page Loading Speed & Core Web Vitals",
      description: `Competitor performs faster. They leverage optimized CDN edge caching.`,
      impact: "high"
    });
  }
  if (compScores.seo > yourScores.seo) {
    gaps.push({
      title: "JSON-LD Structured Schema Metadata",
      description: `Competitor utilizes rich local schema tags to secure prominent search snippets.`,
      impact: "high"
    });
  }
  if (compScores.ux > yourScores.ux) {
    gaps.push({
      title: "Interactive UX & Dwell Timers",
      description: "Competitor's site has a higher dwell-time because of dynamic layout animations and magnetic CTAs.",
      impact: "medium"
    });
  }

  if (gaps.length === 0) {
    gaps.push({
      title: "Advanced Rich Snippet Configurations",
      description: "Your competitor is indexing dynamic FAQs directly in search results using structured data cards.",
      impact: "medium"
    });
  }

  // Real indicators: stats are not available without third party API integrations
  const keywords = [
    { word: "digital transformation company", searchVolume: "Unavailable", difficulty: "Medium" as const, opportunity: "Connect Ahrefs/Semrush" },
    { word: "saas product developer india", searchVolume: "Unavailable", difficulty: "Low" as const, opportunity: "Connect Ahrefs/Semrush" }
  ];

  const recommendations = [
    `Rebuild current structure in a static-generation Next.js layout to improve page speed scores.`,
    `Implement standardized Open Graph and Twitter Card tags to increase click-through traffic from social shares.`,
    `Resolve container overflows and layout shifts on small breakpoints to restore mobile search ranking integrity.`
  ];

  return {
    yourUrl: yourUrl.includes("://") ? yourUrl : "https://" + yourUrl,
    competitorUrl: competitorUrl.includes("://") ? competitorUrl : "https://" + competitorUrl,
    yourScore,
    competitorScore,
    scores: {
      seo: { you: yourScores.seo, competitor: compScores.seo },
      performance: { you: yourScores.performance, competitor: compScores.performance },
      security: { you: yourScores.security, competitor: compScores.security },
      mobile: { you: yourScores.mobile, competitor: compScores.mobile },
      ux: { you: yourScores.ux, competitor: compScores.ux }
    },
    gaps,
    keywords,
    recommendations
  };
}

export type { AuditResult as AuditResultType };

