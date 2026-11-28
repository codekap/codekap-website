export interface PressArticle {
  id: string;
  name: string;
  url: string;
  teaser: string;
  date: string;
  readTime: string;
  excerpt: string;
  logoChar: string;
  color: string;
}

export const pressArticles: PressArticle[] = [
  {
    id: "bulletin",
    name: "Indian Prime Bulletin",
    url: "http://indianprimebulletin.com/2025/07/26/codekap-unleashed-the-new-age-digital-innovation-powerhouse-ready-to-disrupt-dominate/",
    teaser: "CodeKap emerges as a key player in B2B SaaS developments, custom ERP/CRM architectures.",
    date: "26 July 2025",
    readTime: "2 min read",
    excerpt: "CODEKAPS DIGITAL INNOVATIONS PRIVATE LIMITED is establishing custom software pipelines, scalable SaaS portals, and automated B2B workflows to disrupt and dominate the technology ecosystem.",
    logoChar: "IPB",
    color: "#D4AF37"
  },
  {
    id: "eshn",
    name: "ESHN News",
    url: "https://eshnnews.com/2025/07/26/codekap-unleashed-the-new-age-digital-innovation-powerhouse-ready-to-disrupt-dominate/",
    teaser: "Highlighting CodeKap's startup scaling architectures, engineering execution, and SaaS product portfolio.",
    date: "26 July 2025",
    readTime: "3 min read",
    excerpt: "A look into how CodeKap combines custom technology services with scalable startup product growth, mapping admissions engines and real-time database management systems.",
    logoChar: "ESHN",
    color: "#1A1A1A"
  },
  {
    id: "hbt",
    name: "Hindustan Business Times",
    url: "https://hindustanbusinesstimes.com/2025/07/26/codekap-unleashed-the-new-age-digital-innovation-powerhouse-ready-to-disrupt-dominate/",
    teaser: "A deep dive into CodeKap's operations in Zirakpur and Munger, redefining software agency operations.",
    date: "26 July 2025",
    readTime: "2 min read",
    excerpt: "Analyzing the company's regional and international operations, providing quality-controlled software lifecycles accredited by ISO 9001:2015 specifications.",
    logoChar: "HBT",
    color: "#8B0000"
  },
  {
    id: "pta",
    name: "Prime Time Alert",
    url: "https://primetimealert.com/2025/07/26/codekap-unleashed-the-new-age-digital-innovation-powerhouse-ready-to-disrupt-dominate/",
    teaser: "How CodeKap combines custom technology services with scalable startup product growth.",
    date: "26 July 2025",
    readTime: "2 min read",
    excerpt: "Highlighting the engineering rollout of proprietary tools like the Website Analyzer and dynamically scoped pricing calculators.",
    logoChar: "PTA",
    color: "#000080"
  },
  {
    id: "insider",
    name: "Hindustan Insider",
    url: "https://hindustaninsider.in/2025/07/26/codekap-unleashed-the-new-age-digital-innovation-powerhouse-ready-to-disrupt-dominate/",
    teaser: "How CodeKap combines custom technology services with scalable startup product growth.",
    date: "26 July 2025",
    readTime: "3 min read",
    excerpt: "Exploring the firm's product-first mindset, deploying robust ERP suites, admissions calculators, and community visitor trackers.",
    logoChar: "HI",
    color: "#006400"
  }
];
