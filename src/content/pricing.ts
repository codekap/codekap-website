export interface PricingPackage {
  name: string;
  tagline: string;
  price: string;
  timeline: string;
  support: string;
  features: string[];
  isPopular: boolean;
}

export interface PricingPlan {
  websites: PricingPackage[];
  software: PricingPackage[];
  marketing: PricingPackage[];
}

export const pricingPlans: PricingPlan = {
  websites: [
    {
      name: "Landing Page",
      tagline: "Single page layout designed for immediate lead capture.",
      price: "₹7,999 onwards",
      timeline: "3 - 5 Days",
      support: "1 Month Free Maintenance",
      features: [
        "Bespoke single-page scroll layout",
        "Fully responsive mobile & desktop UI",
        "Contact form & Lead capture integrations",
        "Social links & WhatsApp chat buttons",
        "Fast static page speed setup"
      ],
      isPopular: false
    },
    {
      name: "Business Website",
      tagline: "Sleek multi-page corporate website for establishing authority.",
      price: "₹14,999 onwards",
      timeline: "1 - 2 Weeks",
      support: "2 Months Free Support",
      features: [
        "Up to 5 custom pages layout",
        "Professional corporate design system",
        "Contact forms & Google Maps maps",
        "Detailed services catalog panels",
        "Technical SEO tag setup"
      ],
      isPopular: true
    },
    {
      name: "Premium Website",
      tagline: "High-end website with rich animations and interactive widgets.",
      price: "₹24,999 onwards",
      timeline: "2 - 3 Weeks",
      support: "3 Months Priority Support",
      features: [
        "Up to 10 custom pages layout",
        "Vibrant micro-animations & hovers",
        "Blog / Resource manual setup",
        "Custom interactive quote widgets",
        "Advanced performance audits"
      ],
      isPopular: false
    },
    {
      name: "E-Commerce",
      tagline: "Full online store with shopping cart and secure checkout.",
      price: "₹34,999 onwards",
      timeline: "3 - 4 Weeks",
      support: "3 Months Priority Support",
      features: [
        "Up to 15 dynamic pages",
        "Interactive shopping cart & catalog",
        "Stripe / Razorpay payments checkout",
        "Automated billing invoices PDF",
        "Admin product inventory panel"
      ],
      isPopular: false
    }
  ],
  software: [
    {
      name: "Android App",
      tagline: "High-performance native mobile apps on Google Play Store.",
      price: "₹49,999 onwards",
      timeline: "4 - 6 Weeks",
      support: "3 Months Priority Support",
      features: [
        "Native or Hybrid mobile layouts",
        "Custom user signup & profiles",
        "Push notifications config",
        "API & database integrations",
        "Play Store deployment assets"
      ],
      isPopular: true
    },
    {
      name: "Custom CRM",
      tagline: "Streamlined customer relationship management tailored to your sales flow.",
      price: "Custom Quote",
      timeline: "6 - 8 Weeks",
      support: "6 Months SLA Support",
      features: [
        "Custom lead attribution pipelines",
        "Sales automation & workflows",
        "Customer interaction history logs",
        "Real-time analytics dashboards"
      ],
      isPopular: false
    },
    {
      name: "Custom ERP",
      tagline: "Bespoke operations & inventory management systems.",
      price: "Custom Quote",
      timeline: "8 - 12 Weeks",
      support: "6 Months SLA Support",
      features: [
        "Real-time inventory stock grids",
        "Payroll & employee timesheets",
        "Financial accounting ledgers",
        "Supply procurement triggers"
      ],
      isPopular: false
    },
    {
      name: "Custom LMS",
      tagline: "Educational portal with class schedules and assessments.",
      price: "Custom Quote",
      timeline: "6 - 8 Weeks",
      support: "6 Months SLA Support",
      features: [
        "Course curriculum publisher",
        "Geo-fenced student attendance",
        "Grading rubrics & online tests",
        "Teacher payroll logs audits"
      ],
      isPopular: false
    },
    {
      name: "SaaS Platform",
      tagline: "Multi-tenant software subscription services with custom checkout.",
      price: "Custom Quote",
      timeline: "8 - 12 Weeks",
      support: "6 Months SLA Support",
      features: [
        "Multi-tenant database isolation",
        "Subscription checkout & Stripe checkout",
        "User roles & access policies",
        "SaaS metrics dashboard panels"
      ],
      isPopular: false
    }
  ],
  marketing: [
    {
      name: "Digital Marketing",
      tagline: "Dedicated campaigns focused on social branding and organic conversions.",
      price: "₹9,999/month onwards",
      timeline: "Ongoing Monthly",
      support: "Dedicated Marketing PM",
      features: [
        "Social media posting & creatives",
        "Technical SEO weekly checkups",
        "B2B organic lead funnel campaigns",
        "Monthly conversions metric audit"
      ],
      isPopular: true
    },
    {
      name: "Google Ads",
      tagline: "PPC campaigns designed for high buyer-intent keywords.",
      price: "Custom Quote",
      timeline: "1 Week Setup",
      support: "PPC Specialist SLA",
      features: [
        "Bid strategy research & CPC tuning",
        "Negative keywords list configuration",
        "Landing page layout audit",
        "Conversion tracking analytics setup"
      ],
      isPopular: false
    },
    {
      name: "Branding",
      tagline: "Visual brand identity guidelines to command market authority.",
      price: "Custom Quote",
      timeline: "2 Weeks Deliverable",
      support: "3 Structural Revisions",
      features: [
        "Premium custom logo designs",
        "Identity systems & fonts pairing",
        "Corporate profile deck layout",
        "Marketing collaterals & envelopes"
      ],
      isPopular: false
    }
  ]
};
