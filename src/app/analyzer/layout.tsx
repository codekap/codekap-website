import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Website Audit & Performance Analyzer | CodeKap",
  description: "Run an automated diagnostic audit scan on your website speed, technical SEO parameters, SSL configurations, and compliance credentials.",
  keywords: ["Website Speed Test", "SEO Checker", "CodeKap Analyzer", "SSL Audit"],
  alternates: {
    canonical: "https://codekap.in/analyzer",
  }
};

export default function AnalyzerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
