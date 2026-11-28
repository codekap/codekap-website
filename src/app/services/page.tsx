import React from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SectionHeader from "@/components/ui/sectionHeader";
import { services } from "@/content/services";
import { 
  Globe, 
  Smartphone, 
  Code, 
  Users, 
  Briefcase, 
  GraduationCap, 
  Folder, 
  Cloud, 
  Brain, 
  Cpu, 
  Server, 
  Shield, 
  Compass, 
  Megaphone, 
  Search,
  CheckCircle,
  ArrowRight
} from "lucide-react";
import Button from "@/components/ui/button";
import FadeUp from "@/animations/fadeUp";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import ProcessTimeline from "@/components/process";
import FAQSection from "@/components/faq";
import CTA from "@/components/cta";

const iconMap: { [key: string]: React.ComponentType<any> } = {
  Globe,
  Smartphone,
  Code,
  Users,
  Briefcase,
  GraduationCap,
  Folder,
  Cloud,
  Brain,
  Cpu,
  Server,
  Shield,
  Compass,
  Megaphone,
  Search
};

export const metadata = {
  title: "Software Development & Technology Services | CodeKap",
  description: "End-to-end digital transformation, custom software, ERP/CRM development, LMS platforms, AI automation pipelines, and B2B growth marketing.",
  keywords: ["Software Development", "SaaS Development", "AI Automation", "Web Development India", "Mobile App Development", "LMS Development", "ERP Systems"],
  alternates: {
    canonical: "https://codekap.in/services",
  }
};

export default function ServicesPage() {
  const categories = [
    {
      name: "Web & Mobile Engineering",
      desc: "High-performance custom web ecosystems, headless architectures, and scalable mobile app developments.",
      items: services.filter(s => s.category === "Web & Mobile")
    },
    {
      name: "Enterprise Systems",
      desc: "Robust customized internal portals, CRMs, ERPs, LMS systems, and HR management databases.",
      items: services.filter(s => s.category === "Enterprise Systems")
    },
    {
      name: "AI & Cloud Automation",
      desc: "Intelligent autonomous LLM integrations, robotic process automation, and zero-downtime cloud hosting.",
      items: services.filter(s => s.category === "AI & Automation")
    },
    {
      name: "Growth & Marketing",
      desc: "Data-backed SEO marketing, targeted campaign configurations, and corporate brand positioning guides.",
      items: services.filter(s => s.category === "Growth & Marketing")
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-grow pt-36 pb-0">
        
        {/* Service Hero */}
        <section className="py-16 max-w-7xl mx-auto px-6">
          <SectionHeader
            subtitle="Core Pillars"
            title="Software Development & Technology Services"
            description="We bridge the gap between creative startup agility and corporate reliability. Explore our specialized engineering, SaaS product, and automation services."
            className="mb-16"
          />

          {/* Categorized Pillars Lists */}
          <div className="space-y-24">
            {categories.map((cat, catIdx) => (
              <div key={cat.name} className="space-y-10">
                <FadeUp delay={0.05}>
                  <div className="border-b border-gray-150 pb-4 max-w-3xl">
                    <span className="text-xs font-bold text-gold uppercase tracking-[0.2em] block mb-1">Category 0{catIdx + 1}</span>
                    <h3 className="text-2xl font-headline font-black text-primary">{cat.name}</h3>
                    <p className="text-xs text-text-muted mt-1">{cat.desc}</p>
                  </div>
                </FadeUp>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {cat.items.map((service, idx) => {
                    const IconComp = iconMap[service.icon] || Globe;

                    return (
                      <FadeUp key={service.id} delay={(idx * 0.05) + 0.1} className="h-full">
                        <Card className="p-8 border border-gray-100 shadow-md hover:shadow-xl hover:border-gold/30 transition-all duration-500 bg-white h-full flex flex-col justify-between group">
                          <div>
                            <div className="flex justify-between items-center mb-6">
                              <div className="w-12 h-12 rounded-xl bg-primary text-white flex items-center justify-center shadow-md group-hover:bg-gold transition-colors duration-500">
                                <IconComp className="h-5.5 w-5.5 text-gold group-hover:text-white transition-colors duration-500" />
                              </div>
                              <span className="text-[10px] font-mono font-bold text-gray-400">
                                Pillar {service.number}
                              </span>
                            </div>

                            <h4 className="text-lg font-headline font-extrabold text-primary mb-3">
                              {service.title}
                            </h4>
                            <p className="text-xs text-text-muted leading-relaxed mb-6">
                              {service.description}
                            </p>

                            <div className="border-t border-gray-50 pt-4 mb-6">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-primary block mb-3">Scope & Features</span>
                              <ul className="space-y-2">
                                {service.features.slice(0, 4).map((feat) => (
                                  <li key={feat} className="flex items-start gap-2.5">
                                    <CheckCircle className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                                    <span className="text-xs text-text-muted font-medium">{feat}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div className="pt-4 border-t border-gray-50 flex items-center justify-between mt-auto">
                            <Link href={`/contact?service=${service.slug}`}>
                              <span className="text-xs font-bold text-gold hover:text-primary transition-colors cursor-pointer">
                                Request Proposal
                              </span>
                            </Link>
                            <Link href={`/services/${service.slug}`} className="inline-flex items-center gap-1 text-xs font-bold text-primary group-hover:text-gold transition-colors">
                              <span>Learn More</span>
                              <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                            </Link>
                          </div>
                        </Card>
                      </FadeUp>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Process Timeline Section */}
        <ProcessTimeline />

        {/* FAQ Section */}
        <FAQSection />

        {/* CTA */}
        <CTA />

      </main>

      <Footer />
    </div>
  );
}
