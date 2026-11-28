import React from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import PortfolioSection from "@/components/portfolio";
import Testimonials from "@/components/testimonials";
import CTA from "@/components/cta";
import SectionHeader from "@/components/ui/sectionHeader";
import FadeUp from "@/animations/fadeUp";
import { Laptop, Cpu, Database, Network, ShieldCheck, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { companyDetails } from "@/content/company";

export const metadata = {
  title: "Case Studies & Client Portfolio | CodeKap",
  description: "Browse our software development portfolio, dynamic web platforms, mobile apps, and custom SaaS case studies from real corporate clients.",
  keywords: ["Software Case Studies", "Next.js Portfolio", "Flutter App Portfolio", "Munger Infotech", "Easy To Live", "Craaazy Monks"],
  alternates: {
    canonical: "https://codekap.in/portfolio",
  }
};

export default function PortfolioPage() {
  const techStacks = [
    {
      category: "Frontend Platforms",
      techs: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Three.js"],
      icon: Laptop,
    },
    {
      category: "Backend & Systems",
      techs: ["Node.js", "Laravel", "Python", "Go", "Express"],
      icon: Cpu,
    },
    {
      category: "Mobile Systems",
      techs: ["Flutter", "React Native", "Swift", "Kotlin", "Dart"],
      icon: Network,
    },
    {
      category: "Database & Cloud",
      techs: ["PostgreSQL", "MySQL", "Docker", "AWS", "Vercel", "Cloudflare"],
      icon: Database,
    },
  ];

  const clients = [
    "Munger Infotech",
    "Craaazy Monks",
    "New Age Gaming",
    "Twilight Bowling",
    "AVS Canada",
    "VKings Solutions",
    "The Glam House",
    "FitJaws",
    "Apki Cab",
    "Easy To Live",
    "MyKart",
    "TeamSkout",
    "SegaStone",
    "MSI Group of Institutes",
    "DPF Emission Centre",
    "Maya Garden Magnesia",
    "OSBR Groups",
    "The Zenith",
    "Many More Businesses"
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-grow pt-8 pb-0">
        {/* Unified Portfolio (Hero, Projects, Case Studies, Before/After Slider) */}
        <PortfolioSection />

        {/* Clients Served Grid Section */}
        <section className="py-24 bg-gray-50 border-t border-gray-100" id="clients">
          <div className="max-w-7xl mx-auto px-6">
            <SectionHeader
              subtitle="Trusted Partner"
              title="Vetted & Trusted by Leading Organizations"
              description={`${companyDetails.legalName} has delivered custom software, web platforms, apps, and marketing solutions for businesses in India and internationally.`}
              className="mb-16"
            />

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 max-w-5xl mx-auto">
              {clients.map((client, idx) => (
                <FadeUp key={client} delay={idx * 0.03}>
                  <Card className="p-5 border border-gray-100 bg-white hover:border-gold/30 hover:shadow-md transition-all duration-300 flex items-center justify-between group">
                    <span className="text-xs font-bold text-primary group-hover:text-gold transition-colors duration-300">
                      {client}
                    </span>
                    <Sparkles className="h-3 w-3 text-gold/30 group-hover:text-gold transition-colors shrink-0" />
                  </Card>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* Technologies Used Section */}
        <section className="py-20 bg-white border-t border-gray-100" id="technologies">
          <div className="max-w-7xl mx-auto px-6">
            <SectionHeader
              subtitle="Our Engine"
              title="Modern Enterprise Technology Stack"
              description="We write clean, future-proof, and secure code using modern frameworks and robust cloud platforms."
              className="mb-16"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {techStacks.map((stack, idx) => {
                const Icon = stack.icon;
                return (
                  <FadeUp key={stack.category} delay={idx * 0.05}>
                    <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100 h-full flex flex-col justify-start">
                      <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center text-gold mb-4">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h4 className="text-sm font-headline font-extrabold text-primary mb-3">
                        {stack.category}
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {stack.techs.map((t) => (
                          <span key={t} className="bg-white border border-gray-100 text-primary text-[10px] font-bold px-2 py-0.5 rounded">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </FadeUp>
                );
              })}
            </div>
          </div>
        </section>

        {/* Client Success Stories (Testimonials) */}
        <Testimonials />

        {/* Action Call to Action */}
        <CTA />
      </main>

      <Footer />
    </div>
  );
}
