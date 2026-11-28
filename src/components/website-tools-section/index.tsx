"use client";

import React from "react";
import SectionHeader from "@/components/ui/sectionHeader";
import { Card } from "@/components/ui/card";
import FadeUp from "@/animations/fadeUp";
import { Calculator, Search, ShieldCheck, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function WebsiteToolsSection() {
  const tools = [
    {
      title: "Technical Website Analyzer",
      desc: "Diagnose your page loading speeds, technical meta tag SEO headers, and edge security configs instantly.",
      icon: Search,
      href: "/analyzer",
      btnText: "Launch Analyzer Engine"
    },
    {
      title: "Website Cost Calculator",
      desc: "Configure project features, integrations, and database scopes to compute a budget invoice estimate.",
      icon: Calculator,
      href: "/pricing",
      btnText: "Open Calculator Console"
    },
    {
      title: "Competitor Domain Compare",
      desc: "Benchmark your domain ranking indicators side-by-side against target competitor URLs.",
      icon: ShieldCheck,
      href: "/analyzer",
      btnText: "Launch Competitor Tool"
    }
  ];

  return (
    <section className="py-24 bg-gray-50 border-t border-gray-100 relative z-10" id="tools">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          subtitle="Utility Calculators"
          title="Interactive Web Diagnostics & Tools"
          description="We engineer proprietary tooling to automate manual project discovery and site audits. Launch our diagnostic consoles instantly."
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {tools.map((tool, idx) => {
            const IconComp = tool.icon;

            return (
              <FadeUp key={tool.title} delay={idx * 0.05}>
                <Card className="p-8 border border-gray-100 hover:border-gold/30 hover:shadow-xl hover:bg-white bg-white transition-all duration-300 h-full flex flex-col justify-between group relative overflow-hidden">
                  <div className="space-y-4">
                    <div className="w-10 h-10 rounded-xl bg-gold/10 text-gold flex items-center justify-center group-hover:bg-gold group-hover:text-white transition-all duration-500">
                      <IconComp className="h-5 w-5" />
                    </div>
                    
                    <h3 className="font-headline font-black text-sm text-primary">
                      {tool.title}
                    </h3>
                    
                    <p className="text-xs text-text-muted leading-relaxed font-medium">
                      {tool.desc}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-gray-50">
                    <Link href={tool.href}>
                      <span className="w-full text-center flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-primary hover:bg-gold text-white font-bold text-xs uppercase tracking-widest transition-colors cursor-pointer">
                        {tool.btnText}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </Link>
                  </div>
                </Card>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
