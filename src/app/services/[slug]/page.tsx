import React from "react";
import { notFound } from "next/navigation";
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
  ArrowLeft
} from "lucide-react";
import Button from "@/components/ui/button";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import FadeUp from "@/animations/fadeUp";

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

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: `${service.title} | CodeKap Technical Service`,
    description: service.description,
    keywords: [...service.technologies, ...service.features],
    alternates: {
      canonical: `https://codekap.in/services/${service.slug}`,
    }
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const IconComp = iconMap[service.icon] || Globe;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-grow pt-36 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          
          {/* Back button */}
          <FadeUp delay={0.05}>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary hover:text-gold transition-colors mb-10"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Services
            </Link>
          </FadeUp>

          {/* Section Header */}
          <SectionHeader
            subtitle={`Service Pillar ${service.number}`}
            title={service.title}
            align="left"
            className="mb-12"
          />

          <div className="space-y-12">
            {/* Core Overview Card */}
            <FadeUp delay={0.1}>
              <Card variant="spotlight" className="p-8 md:p-12 border border-gray-100 shadow-xl bg-white space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center shadow-lg shadow-gray-100">
                    <IconComp className="h-6 w-6 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-xl font-headline font-extrabold text-primary">Service Scope</h3>
                    <p className="text-xs text-text-muted mt-0.5">Enterprise engineering checklist & specs</p>
                  </div>
                </div>

                <p className="text-sm md:text-base text-text-muted leading-relaxed">
                  {service.description} We work directly with your stakeholders to integrate these digital features, ensuring that your system architectures remain modular, scalable, and fully prepared for high concurrent traffic spikes.
                </p>

                {/* Technologies List */}
                <div className="space-y-3 pt-4 border-t border-gray-50">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-primary">Core Technology Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {service.technologies.map((tech) => (
                      <span key={tech} className="bg-gray-50 border border-gray-150 text-primary text-[10px] font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            </FadeUp>

            {/* Scope Deliverables */}
            <FadeUp delay={0.15}>
              <Card className="p-8 md:p-12 border border-gray-100 shadow-lg bg-white space-y-6">
                <h3 className="text-xl font-headline font-extrabold text-primary border-b border-gray-50 pb-4">Scope & Core Deliverables</h3>
                <ul className="space-y-4">
                  {service.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <span className="text-sm md:text-base text-primary font-bold">{feat}</span>
                        <p className="text-xs text-text-muted leading-relaxed">
                          Rigorous code implementation, responsive testing across layout frames, and continuous automated verification.
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Card>
            </FadeUp>

            {/* Request a Quote CTA */}
            <FadeUp delay={0.2}>
              <Card className="bg-primary text-white border border-white/5 p-8 md:p-12 rounded-3xl shadow-2xl text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-[80px]" />
                
                <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                  <span className="text-xs font-bold text-gold uppercase tracking-[0.2em]">Start Project</span>
                  <h3 className="text-2xl md:text-3.5xl font-headline font-extrabold">Ready to build your {service.title}?</h3>
                  <p className="text-xs md:text-sm text-white/70 leading-relaxed">
                    Request a free technical audit and strategy call. Our PMs will design a custom proposal and scope budget based on your requirements.
                  </p>
                  <div className="pt-2">
                    <Link href={`/contact?service=${service.slug}`}>
                      <Button variant="gold" size="lg" isMagnetic>
                        Request Proposal
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            </FadeUp>
          </div>
          
        </div>
      </main>

      <Footer />
    </div>
  );
}

// Generate static params for the 6 services
export async function generateStaticParams() {
  return services.map((s) => ({
    slug: s.slug,
  }));
}
