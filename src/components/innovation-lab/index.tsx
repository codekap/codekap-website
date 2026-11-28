"use client";

import React from "react";
import SectionHeader from "@/components/ui/sectionHeader";
import { Card } from "@/components/ui/card";
import FadeUp from "@/animations/fadeUp";
import { Cpu, Eye, BookOpen, AlertTriangle, ShieldCheck, Sparkles, Database } from "lucide-react";

interface LabItem {
  title: string;
  status: "Currently Under Development" | "Patent Applied";
  desc: string;
  badgeColor: string;
  icon: any;
  tech: string;
}

export default function InnovationLab() {
  const products: LabItem[] = [
    {
      title: "CodeKap ERP",
      status: "Currently Under Development",
      desc: "An all-in-one business operating system mapping real-time accounting, payroll, inventory tracking, and tax ledgers.",
      badgeColor: "bg-amber-50 border-amber-100 text-amber-600",
      icon: Cpu,
      tech: "Next.js · Nest.js · PostgreSQL"
    },
    {
      title: "AI Smart Society Platform",
      status: "Currently Under Development",
      desc: "An intelligent security gate log and maintenance invoicing app ecosystem for residential and commercial societies.",
      badgeColor: "bg-amber-50 border-amber-100 text-amber-600",
      icon: Database,
      tech: "React Native · Python (AI) · Docker"
    },
    {
      title: "EduKap AI LMS",
      status: "Currently Under Development",
      desc: "An AI-powered Learning Management System featuring automated exam questions profiling and institutions dashboard.",
      badgeColor: "bg-amber-50 border-amber-100 text-amber-600",
      icon: BookOpen,
      tech: "Next.js · LangChain · FastAPI"
    },
    {
      title: "AI Breast Cancer Detection",
      status: "Patent Applied",
      desc: "Advanced early-stage breast cancer diagnostic scanner utilizing artificial intelligence image processing pipelines.",
      badgeColor: "bg-emerald-50 border-emerald-100 text-emerald-600",
      icon: ShieldCheck,
      tech: "Python · TensorFlow · Medical CNN"
    },
    {
      title: "Business Automation Suite",
      status: "Currently Under Development",
      desc: "Robust middleware connectors utilizing WhatsApp Business APIs, Zapier webhooks, and automated database sync scripts.",
      badgeColor: "bg-amber-50 border-amber-100 text-amber-600",
      icon: Sparkles,
      tech: "Make.com · Python · WhatsApp API"
    }
  ];

  return (
    <section className="py-24 bg-white relative z-10 border-t border-gray-100" id="innovation-lab">
      {/* Decorative blobs */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-gold/3 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          subtitle="Innovation Lab"
          title="Innovation Never Stops."
          description="We are constantly building tools for tomorrow. Review our active research pipeline, patent applications, and in-development assets."
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {products.map((item, idx) => {
            const Icon = item.icon;

            return (
              <FadeUp key={item.title} delay={idx * 0.06}>
                <Card className="p-8 border border-gray-100 hover:border-gold/30 hover:shadow-xl hover:bg-white transition-all duration-350 bg-white h-full flex flex-col justify-between group relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gold/2 rounded-full blur-xl group-hover:bg-gold/5 transition-all pointer-events-none" />

                  <div className="space-y-6">
                    {/* Header */}
                    <div className="flex justify-between items-start">
                      <div className="w-11 h-11 rounded-xl bg-primary text-white flex items-center justify-center shadow-md group-hover:bg-gold group-hover:text-white transition-all duration-500">
                        <Icon className="h-5.5 w-5.5 text-gold group-hover:text-white transition-colors" />
                      </div>
                      
                      <span className={`${item.badgeColor} border text-[8px] font-extrabold uppercase px-2.5 py-1 rounded-full select-none`}>
                        {item.status}
                      </span>
                    </div>

                    <h3 className="text-base font-headline font-black text-primary">
                      {item.title}
                    </h3>
                    
                    <p className="text-xs text-text-muted leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  {/* Footer tech */}
                  <div className="pt-4 border-t border-gray-50 flex items-center justify-between text-[10px] text-gray-400 mt-6">
                    <span className="font-bold uppercase tracking-wider text-gold">Frameworks:</span>
                    <span className="font-mono font-medium">{item.tech}</span>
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
