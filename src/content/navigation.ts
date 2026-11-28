export interface NavLink {
  name: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: NavLink[];
}

export const mainNavLinks: NavLink[] = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Products", href: "/products" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Pricing", href: "/pricing" },
  { name: "Resources", href: "/resources" },
  { name: "Contact", href: "/contact" }
];

export const footerLinks: FooterSection[] = [
  {
    title: "Engineering",
    links: [
      { name: "Services", href: "/services" },
      { name: "Products", href: "/products" },
      { name: "Portfolio", href: "/portfolio" },
      { name: "Website Analyzer", href: "/analyzer" }
    ]
  },
  {
    title: "Company",
    links: [
      { name: "About Us", href: "/about" },
      { name: "Work With Us", href: "/careers" },
      { name: "Press & Media", href: "/press" },
      { name: "Contact Us", href: "/contact" }
    ]
  },
  {
    title: "Compliance",
    links: [
      { name: "Terms of Service", href: "/terms" },
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Refund Policy", href: "/refund" }
    ]
  }
];
