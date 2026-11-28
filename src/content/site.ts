export interface SiteMetadata {
  title: string;
  description: string;
  url: string;
  keywords: string[];
  ogImage: string;
  favicon: string;
  robots: string;
}

export const siteMetadata: SiteMetadata = {
  title: "CodeKap | Software, SaaS & AI Engineering Company",
  description: "We build websites, mobile apps, AI solutions and custom software that help businesses scale with confidence. Vetted, Startup India recognized enterprise software partner.",
  url: "https://www.codekap.in",
  keywords: [
    "CodeKap", "Software Development India", "SaaS Engineering Zirakpur", 
    "AI Agent Automation Punjab", "Startup India recognized", 
    "ISO certified tech company", "CodeKaps Digital Innovations"
  ],
  ogImage: "https://www.codekap.in/images/og-image.jpg",
  favicon: "/favicon.ico",
  robots: "index, follow"
};
