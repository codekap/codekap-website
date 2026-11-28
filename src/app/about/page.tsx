import React from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SectionHeader from "@/components/ui/sectionHeader";
import Vision from "@/components/vision";
import Team from "@/components/team";
import TrustSection from "@/components/trust";
import CTA from "@/components/cta";
import { Award, Compass, ShieldCheck, Milestone, Calendar, ArrowRight } from "lucide-react";
import FadeUp from "@/animations/fadeUp";
import { companyDetails } from "@/content/company";
import { statistics } from "@/content/statistics";

export const metadata = {
  title: "About Us & Technology Story | CodeKap",
  description: `Learn about ${companyDetails.legalName}, our Startup India recognition (${companyDetails.dpiit}), ISO ${companyDetails.iso.split("/")[0] || "9001:2015"} certified engineering, and flagship software products.`,
  keywords: ["Startup India DPIIT", "Private Limited Company", "About CodeKap", "Munger", "Bihar", "Zirakpur"],
  alternates: {
    canonical: "https://codekap.in/about",
  }
};

export default function AboutPage() {
  const values = [
    {
      title: "Quality as a Metric",
      desc: "We do not ship shortcuts. Every layout we build, every line of Next.js or Flutter we write must pass structured quality checklists.",
      icon: ShieldCheck,
    },
    {
      title: "Clarity & Direction",
      desc: "No corporate jargon. We outline exact databases schemas, pricing components, and server structures to guide your launch plan.",
      icon: Compass,
    },
    {
      title: "Milestone-Led Execution",
      desc: "Track every developer sprint cycle. Review staging preview branch deployments and check commit histories in private GitHub repos.",
      icon: Milestone,
    }
  ];

  const milestones = [
    {
      year: "2026",
      title: "AI & Flagship Product Rollouts",
      desc: "Expanding custom AI workflow automation models and launching our EduKap LMS and Smart Society platforms.",
    },
    {
      year: companyDetails.incorporationDate.split(" ").slice(-1)[0] || "2025",
      title: "Incorporation & DPIIT Recognition",
      desc: `Incorporated on ${companyDetails.incorporationDate} as a Private Limited firm and recognized under Startup India (${companyDetails.dpiit}).`,
    },
    {
      year: statistics.businessesServed.value,
      title: `${statistics.businessesServed.label}`,
      desc: "Delivered mobile apps, custom SaaS engines, and website solutions to domestic and international clients.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-grow pt-36 pb-20">
        
        {/* Company Story & Hero */}
        <section className="py-16 max-w-7xl mx-auto px-6">
          <SectionHeader
            subtitle="Who We Are"
            title="Building the Future of Enterprise Technology Platforms"
            description={`${companyDetails.legalName} is a technology company engineered to construct reliable, high-performance software systems.`}
            className="mb-16"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-6xl mx-auto">
            {/* Story text */}
            <div className="lg:col-span-6 space-y-6">
              <h3 className="text-xl font-headline font-extrabold text-primary">Our Story</h3>
              <p className="text-sm text-text-muted leading-relaxed font-medium">
                {companyDetails.legalName} was established to address a key operational challenge: the gap between technology concept and robust execution. We foster a technology-first mindset, focusing on digital transformation, software engineering, and product innovation.
              </p>
              <p className="text-sm text-text-muted leading-relaxed font-medium">
                As a DPIIT-recognized startup (Registration No: {companyDetails.dpiit}), we are the creators of premium ready-to-deploy platforms like our <strong>Smart Society Management Platform</strong> (a community operations ecosystem) and <strong>EduKap LMS</strong> (an AI-powered educational portal).
              </p>
              <div className="p-5 rounded-2xl bg-gray-50 border border-gray-100 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  <Award className="h-5 w-5" />
                </div>
                <div className="space-y-1.5 text-xxs font-mono font-bold text-primary">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                    <span>STARTUP INDIA REGISTRATION: <span className="text-gold font-extrabold">{companyDetails.dpiit}</span></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                    <span>ISO CERTIFICATION: <span className="text-gold font-extrabold">ISO {companyDetails.iso.split("/")[0] || "9001:2015"} CERTIFIED</span></span>
                  </div>
                </div>
              </div>
            </div>

            {/* Mission Box */}
            <div className="lg:col-span-6">
              <div className="p-8 md:p-10 rounded-3xl border border-gray-100 bg-primary text-white shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.06),transparent_60%)] pointer-events-none" />
                <span className="text-[10px] font-bold text-gold uppercase tracking-widest block mb-2">Our Mission</span>
                <h4 className="text-2xl font-headline font-extrabold text-white mb-4">
                  To Build Reliable, High-Performance Software with Zero Friction.
                </h4>
                <p className="text-xs text-white/70 leading-relaxed">
                  We empower organizations by engineering custom SaaS engines, websites, and native apps that drive tangible commercial revenue without administrative overhead.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Vision Section */}
        <Vision />

        {/* Company Values */}
        <section className="py-20 bg-gray-50 border-y border-gray-100 relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-gold mb-2 block">Our DNA</span>
              <h3 className="text-2xl md:text-3xl font-headline font-extrabold text-primary">Core Company Values</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {values.map((val) => {
                const Icon = val.icon;
                return (
                  <div key={val.title} className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center text-center">
                    <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold mb-4">
                      <Icon className="h-5.5 w-5.5" />
                    </div>
                    <h4 className="text-base font-headline font-extrabold text-primary mb-2">{val.title}</h4>
                    <p className="text-xs text-text-muted leading-relaxed">{val.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Leadership Section */}
        <Team />

        {/* Certifications & Registrations Emblems */}
        <TrustSection />

        {/* Company Timeline */}
        <section className="py-24 bg-white relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20">
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-gold mb-2 block">Journey Overview</span>
              <h3 className="text-2xl md:text-3xl font-headline font-extrabold text-primary">Operational Timeline</h3>
            </div>

            <div className="max-w-4xl mx-auto relative pl-6 border-l border-gray-100 space-y-12">
              {milestones.map((ms, idx) => (
                <FadeUp key={ms.year} delay={idx * 0.05} className="relative">
                  <div className="absolute -left-[31px] top-1 h-4.5 w-4.5 rounded-full bg-white border-2 border-gold flex items-center justify-center">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  </div>
                  <div className="bg-gray-50 border border-gray-100 p-6 rounded-2xl max-w-2xl">
                    <span className="text-sm font-bold text-gold font-mono block mb-1">{ms.year}</span>
                    <h4 className="text-base font-headline font-extrabold text-primary mb-2">{ms.title}</h4>
                    <p className="text-xs text-text-muted leading-relaxed">{ms.desc}</p>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <CTA />

      </main>

      <Footer />
    </div>
  );
}
