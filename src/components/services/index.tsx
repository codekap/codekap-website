"use client";

import React from "react";
import { Globe, Smartphone, Code, Brain, Megaphone, Server, ArrowRight } from "lucide-react";
import FadeUp from "@/animations/fadeUp";
import SectionHeader from "@/components/ui/sectionHeader";
import { Card } from "@/components/ui/card";
import Link from "next/link";

const iconMap: { [key: string]: React.ComponentType<any> } = {
  Globe: Globe,
  Smartphone: Smartphone,
  Code: Code,
  Brain: Brain,
  Megaphone: Megaphone,
  Server: Server
};

export default function Services() {
  const servicesData = [
    {
      id: "web-dev",
      slug: "web-dev",
      title: "Web Development",
      description: "High-performance corporate, e-commerce, and custom web systems designed on React, Next.js, PHP, Laravel, WordPress, and Wix with modern styling (Tailwind, HTML5, CSS3).",
      icon: "Globe",
      tech: "Next.js · Laravel · PHP · WordPress · Wix"
    },
    {
      id: "mobile-dev",
      slug: "mobile-dev",
      title: "Mobile Development",
      description: "Fluid native Android (Java/Kotlin), iOS (Swift), and hybrid (Flutter/React Native) mobile apps integrated with Firebase, Supabase, and cloud media pipelines.",
      icon: "Smartphone",
      tech: "Flutter · React Native · Swift · Kotlin"
    },
    {
      id: "custom-software",
      slug: "custom-software",
      title: "Custom Software & ERP",
      description: "Bespoke business management systems, custom CRM & ERP platforms, learning management portals (LMS), booking engines, inventory boards, and billing software.",
      icon: "Code",
      tech: "CRM · ERP · LMS · Billing · Inventory"
    },
    {
      id: "cloud-backend",
      slug: "cloud-solutions",
      title: "Cloud & Backend Systems",
      description: "Secure, high-concurrency server pipelines powered by Node.js/Express, MySQL, PostgreSQL, and MongoDB, deployed on AWS with Cloudflare and Docker containers.",
      icon: "Server",
      tech: "Node.js · Postgres · Docker · AWS · Linux"
    },
    {
      id: "marketing",
      slug: "marketing",
      title: "Digital Marketing & SEO",
      description: "Organic search scaling with advanced SEO, AEO, and GEO search tuning, paired with high-conversion Google Ads, Meta Ads, and social brand campaigns.",
      icon: "Megaphone",
      tech: "SEO · AEO · GEO · Google/Meta Ads"
    },
    {
      id: "ai-automation",
      slug: "ai-automation",
      title: "AI & Automation",
      description: "Deploying autonomous AI agents via OpenAI, Gemini, and Claude pipelines, WhatsApp automation triggers, chatbot assistants, and prompt engineering.",
      icon: "Brain",
      tech: "OpenAI · Claude · Gemini · WhatsApp API"
    }
  ];

  return (
    <section className="py-24 bg-white relative z-10" id="services">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          subtitle="Services & Capabilities"
          title="Digital Engineering Pillars"
          description="We build robust products and ecosystems. Browse our core technological capabilities designed to drive scalability."
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {servicesData.map((service, idx) => {
            const Icon = iconMap[service.icon] || Globe;

            return (
              <FadeUp key={service.id} delay={idx * 0.05}>
                <Card className="p-8 border border-gray-100 hover:border-gold/30 hover:shadow-xl hover:bg-white transition-all duration-350 bg-white h-full flex flex-col justify-between group relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gold/2 rounded-full blur-xl group-hover:bg-gold/5 transition-all pointer-events-none" />

                  <div>
                    {/* Icon */}
                    <div className="w-11 h-11 rounded-xl bg-primary text-white flex items-center justify-center shadow-md group-hover:bg-gold group-hover:text-white transition-all duration-500 mb-6">
                      <Icon className="h-5 w-5 text-gold group-hover:text-white transition-colors" />
                    </div>

                    <h3 className="text-base font-headline font-black text-primary mb-3">
                      {service.title}
                    </h3>
                    <p className="text-xs text-text-muted leading-relaxed mb-6 font-medium">
                      {service.description}
                    </p>
                  </div>

                  {/* Footer link */}
                  <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-gray-400">
                      {service.tech}
                    </span>
                    
                    <Link href={`/services/${service.slug}`} className="inline-flex items-center gap-1.5 text-xs font-bold text-gold hover:text-primary transition-colors">
                      <span>Learn More</span>
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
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
