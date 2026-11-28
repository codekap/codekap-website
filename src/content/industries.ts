export interface IndustryItem {
  name: string;
  description: string;
  deliverables: string[];
  slug: string;
}

export const industries: IndustryItem[] = [
  {
    name: "E-Commerce & Retail",
    description: "Fully customized online storefronts, catalog filters, stripe payments, inventory synchronization, and automated billing panels.",
    deliverables: ["Product catalogs", "Checkout pipelines", "Admin dashboards", "Customer profile portals"],
    slug: "ecommerce"
  },
  {
    name: "Education & Institutions (LMS)",
    description: "AI-powered school dashboards, virtual class schedules, curriculum directories, grading systems, and student notifications.",
    deliverables: ["Student portals", "Teacher dashboards", "Quiz engines", "Parent progress views"],
    slug: "education"
  },
  {
    name: "Real Estate & Housing Communities",
    description: "Gate security operations, community visitor tracking, facility scheduling, and automated maintenance invoicing templates.",
    deliverables: ["Visitor gate apps", "Maintenance billing portals", "Notice boards", "Staff tokens"],
    slug: "real-estate"
  },
  {
    name: "Restaurant, Hospitality & Leisure",
    description: "Weekend booking engines, table allocations, interactive restaurant pages, and B2C social marketing ads templates.",
    deliverables: ["Reservation tools", "Digital menus", "Conversion tracking", "Client notifications"],
    slug: "hospitality"
  },
  {
    name: "IT Solutions & Computer Hardware",
    description: "B2B sales catalogs, query collections, local search visibility directories, and local SEO keywords optimization.",
    deliverables: ["Corporate websites", "Inventory showcase", "Lead forms", "Local map rankings"],
    slug: "it-solutions"
  }
];
