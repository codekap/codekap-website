"use client";

import React from "react";
import FadeUp from "@/animations/fadeUp";
import SectionHeader from "@/components/ui/sectionHeader";

export default function FeatureComparison() {
  const rows = [
    {
      service: "Website Development",
      tech: "Next.js, React, Tailwind, PHP, Laravel, WordPress, Wix",
      bestFor: "Corporate presence, e-commerce storefronts, catalog sites",
      timeline: "2 - 4 Weeks",
      scalability: "High (Edge Delivery, CDN Caching)",
      customization: "Medium - High (Tailored UI layouts)",
      support: "3 Months post-launch support"
    },
    {
      service: "Mobile Apps",
      tech: "Flutter, React Native, Java, Kotlin, Swift, Firebase, Supabase",
      bestFor: "Cross-platform mobile portals and customer utility applications",
      timeline: "6 - 12 Weeks",
      scalability: "High (Multi-tier app store pipelines)",
      customization: "100% Bespoke UI transitions & offline modes",
      support: "6 Months core maintenance SLA"
    },
    {
      service: "Custom Software",
      tech: "Node.js, Express, PostgreSQL, MySQL, MongoDB, Docker, AWS S3",
      bestFor: "Internal business systems, bookings, inventory, and databases",
      timeline: "8 - 16 Weeks",
      scalability: "Enterprise (Elastic load balanced servers)",
      customization: "100% Custom database structures & APIs",
      support: "6 Months dedicated system SLA"
    },
    {
      service: "CRM / ERP Solutions",
      tech: "React, Node.js, Next.js, Express, PostgreSQL",
      bestFor: "Sales pipeline tracking, inventory sync, and payroll logs",
      timeline: "8 - 12 Weeks",
      scalability: "High (Optimized querying & multi-tenancy)",
      customization: "Full operational workflow alignment",
      support: "6 Months maintenance & employee training"
    },
    {
      service: "Digital Marketing",
      tech: "Google Ads, Meta Ads, GA4, Ahrefs, SEMrush, SEO/AEO/GEO",
      bestFor: "Local search acquisition, paid conversions, brand promotions",
      timeline: "Ongoing (Monthly retainer)",
      scalability: "Highly scalable ad budgets",
      customization: "Custom landing paths & conversion funnels",
      support: "24/7 Slack comms & dashboard analytics access"
    },
    {
      service: "AI Solutions",
      tech: "OpenAI, Gemini, Claude, LangChain, Vector Databases",
      bestFor: "Autonomous workflow agents, support chatbots, prompt tuning",
      timeline: "4 - 8 Weeks",
      scalability: "High (API-based serverless LLM scaling)",
      customization: "Custom agent prompt logic & training data",
      support: "3 Months optimization & model tuning"
    }
  ];

  return (
    <section className="py-20 bg-gray-50 border-y border-gray-100 relative z-10" id="comparison">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          subtitle="Service Matrix"
          title="Specifications Comparison Matrix"
          description="Compare technology stacks, timelines, scalability, and customization across CodeKap's core services."
          className="mb-16"
        />

        <FadeUp className="max-w-6xl mx-auto overflow-x-auto rounded-2xl border border-gray-150 shadow-sm bg-white">
          <table className="w-full min-w-[900px] border-collapse text-left text-sm text-primary">
            <thead>
              <tr className="border-b border-gray-150 bg-gray-50/50">
                <th className="p-5 font-headline font-extrabold text-xs uppercase tracking-wider">Service Category</th>
                <th className="p-5 font-headline font-extrabold text-xs uppercase tracking-wider text-gold">Technology Stack</th>
                <th className="p-5 font-headline font-extrabold text-xs uppercase tracking-wider text-gold">Best For</th>
                <th className="p-5 font-headline font-extrabold text-xs uppercase tracking-wider text-gold">Timeline</th>
                <th className="p-5 font-headline font-extrabold text-xs uppercase tracking-wider text-gold">Scalability</th>
                <th className="p-5 font-headline font-extrabold text-xs uppercase tracking-wider text-gold">Customization</th>
                <th className="p-5 font-headline font-extrabold text-xs uppercase tracking-wider text-gold">Support SLA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {rows.map((row) => (
                <tr key={row.service} className="hover:bg-gray-50/50 transition-colors">
                  <td className="p-5 font-headline font-extrabold text-xs text-primary">{row.service}</td>
                  <td className="p-5 text-xs font-mono text-gray-500 font-semibold">{row.tech}</td>
                  <td className="p-5 text-xs text-text-muted font-medium">{row.bestFor}</td>
                  <td className="p-5 text-xs font-semibold text-primary">{row.timeline}</td>
                  <td className="p-5 text-xs text-text-muted font-medium">{row.scalability}</td>
                  <td className="p-5 text-xs font-semibold text-primary">{row.customization}</td>
                  <td className="p-5 text-xs text-text-muted font-medium">{row.support}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </FadeUp>
      </div>
    </section>
  );
}
