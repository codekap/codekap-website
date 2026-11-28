"use client";

import React from "react";
import SectionHeader from "@/components/ui/sectionHeader";
import { Card } from "@/components/ui/card";
import FadeUp from "@/animations/fadeUp";
import { Building, GraduationCap, Cpu, Search, Calculator, ShieldCheck, ArrowRight, Sparkles } from "lucide-react";
import Button from "@/components/ui/button";
import Link from "next/link";

interface ProductCard {
  title: string;
  desc: string;
  tag: string;
  isComingSoon: boolean;
  slug: string;
  icon: any;
  bullet: string;
}

export default function FlagshipProductsSection() {
  const items: ProductCard[] = [
    {
      title: "Smart Society Platform",
      desc: "High-security operational gated residential database and billing ecosystem.",
      tag: "Operations OS",
      isComingSoon: true,
      slug: "/contact?inquiry=smart-society",
      icon: Building,
      bullet: "Visitor Management & Billing"
    },
    {
      title: "EduKap AI LMS",
      desc: "AI-powered Learning Management System featuring quiz diagnostics and performance tracking.",
      tag: "EdTech AI",
      isComingSoon: true,
      slug: "/contact?inquiry=edukap-lms",
      icon: GraduationCap,
      bullet: "Student & Instructor Boards"
    },
    {
      title: "CodeKap ERP",
      desc: "Complete enterprise resource planner mapping inventory, payroll logs, and billing ledgers.",
      tag: "Business OS",
      isComingSoon: true,
      slug: "/contact?inquiry=codekap-erp",
      icon: Cpu,
      bullet: "Stock & HR Sync Integration"
    },
    {
      title: "Website Analyzer",
      desc: "Automated scanner diagnostic for page speed logs, technical SEO tags, and security layers.",
      tag: "SEO Diagnostics",
      isComingSoon: false,
      slug: "/analyzer",
      icon: Search,
      bullet: "Instant Audit Report Output"
    },
    {
      title: "Website Cost Calculator",
      desc: "Dynamic budgeting calculator configured with our verified startup pricing indices.",
      tag: "Budgeting Tool",
      isComingSoon: false,
      slug: "/pricing",
      icon: Calculator,
      bullet: "Saves Scopes Audit Hours"
    },
    {
      title: "Competitor Compare",
      desc: "Analyze and benchmark your website performance metrics directly against competitor domains.",
      tag: "Market Diagnostics",
      isComingSoon: false,
      slug: "/analyzer",
      icon: ShieldCheck,
      bullet: "Domain Speed Comparisons"
    }
  ];

  return (
    <section className="py-24 bg-gray-50 border-t border-gray-100 relative z-10" id="products">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          subtitle="Software Products"
          title="Signature Products & Proprietary Platforms"
          description="We do not just build software. We engineer systems. Explore our ready-to-deploy platforms and diagnostic tools designed to streamline B2B growth."
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {items.map((prod, idx) => {
            const Icon = prod.icon;
            
            return (
              <FadeUp key={prod.title} delay={idx * 0.06}>
                <Card className="p-8 border border-gray-100 hover:border-gold/30 hover:shadow-xl hover:bg-white transition-all duration-350 bg-white h-full flex flex-col justify-between group relative overflow-hidden">
                  {/* Subtle gold glow */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gold/2 rounded-full blur-2xl group-hover:bg-gold/5 transition-all duration-500 pointer-events-none" />

                  <div>
                    {/* Header */}
                    <div className="flex justify-between items-start mb-6">
                      <div className="w-12 h-12 rounded-xl bg-primary text-white flex items-center justify-center shadow-md group-hover:bg-gold group-hover:text-white transition-all duration-500">
                        <Icon className="h-5.5 w-5.5 text-gold group-hover:text-white transition-colors" />
                      </div>
                      
                      {prod.isComingSoon ? (
                        <span className="bg-gold/10 border border-gold/20 text-gold text-[8px] font-extrabold uppercase px-2 py-0.5 rounded-full flex items-center gap-1 select-none">
                          <Sparkles className="h-2 w-2" /> Coming Soon
                        </span>
                      ) : (
                        <span className="bg-emerald-50 border border-emerald-100 text-emerald-600 text-[8px] font-extrabold uppercase px-2 py-0.5 rounded-full select-none">
                          Live Utility
                        </span>
                      )}
                    </div>

                    {/* Content */}
                    <span className="text-[9px] font-bold text-gold uppercase tracking-widest block mb-1">
                      {prod.tag}
                    </span>
                    <h3 className="text-lg font-headline font-extrabold text-primary mb-3">
                      {prod.title}
                    </h3>
                    <p className="text-xs text-text-muted leading-relaxed mb-6">
                      {prod.desc}
                    </p>

                    {/* Bullet */}
                    <div className="border-t border-gray-50 pt-4 mb-6 flex items-center gap-2 text-[10px] font-bold text-primary">
                      <ShieldCheck className="h-4 w-4 text-gold shrink-0" />
                      <span>{prod.bullet}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
                    <Link href={prod.slug}>
                      <span className="text-xs font-bold text-gold hover:text-primary transition-colors cursor-pointer">
                        {prod.isComingSoon ? "Request Demo" : "Access Tool"}
                      </span>
                    </Link>
                    
                    <Link href={prod.slug} className="inline-flex items-center gap-1 text-xs font-bold text-primary group-hover:text-gold transition-colors">
                      <span>Explore</span>
                      <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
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
