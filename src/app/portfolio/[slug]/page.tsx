import React from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SectionHeader from "@/components/ui/sectionHeader";
import { projects } from "@/content/projects";
import { CheckCircle2, ArrowLeft, Calendar, User, Tag, Sparkles } from "lucide-react";
import Button from "@/components/ui/button";
import FadeUp from "@/animations/fadeUp";
import { Card } from "@/components/ui/card";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: `${project.title} | CodeKap Case Study`,
    description: `Detailed case study of our system solution for ${project.client}. challenge: ${project.challenge}`,
    keywords: [...project.technologies, project.client, project.category],
    alternates: {
      canonical: `https://codekap.in/portfolio/${project.slug}`,
    }
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-grow pt-36 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          
          {/* Back button */}
          <FadeUp delay={0.05}>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary hover:text-gold transition-colors mb-10"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Case Studies
            </Link>
          </FadeUp>

          {/* Section Header */}
          <SectionHeader
            subtitle="Case Study Detailed Report"
            title={project.title}
            align="left"
            className="mb-12"
          />

          <div className="space-y-12">
            {/* Visual banner */}
            <FadeUp delay={0.1}>
              <div className="aspect-[16/9] w-full relative rounded-3xl overflow-hidden border border-gray-100 shadow-2xl">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </FadeUp>

            {/* Project Metadata Grid */}
            <FadeUp delay={0.12}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 rounded-2xl bg-gray-50 border border-gray-100">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-gray-400 text-xs font-bold uppercase tracking-wider">
                    <User className="h-3.5 w-3.5 text-gold" />
                    <span>Client</span>
                  </div>
                  <p className="text-sm font-bold text-primary">{project.client}</p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-gray-400 text-xs font-bold uppercase tracking-wider">
                    <Calendar className="h-3.5 w-3.5 text-gold" />
                    <span>Year</span>
                  </div>
                  <p className="text-sm font-bold text-primary">{project.year}</p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-gray-400 text-xs font-bold uppercase tracking-wider">
                    <Tag className="h-3.5 w-3.5 text-gold" />
                    <span>Category</span>
                  </div>
                  <p className="text-sm font-bold text-primary">{project.category}</p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-gray-400 text-xs font-bold uppercase tracking-wider">
                    <Sparkles className="h-3.5 w-3.5 text-gold" />
                    <span>Status</span>
                  </div>
                  <p className={`text-sm font-bold ${project.status === "Live" ? "text-emerald-600" : "text-amber-500"}`}>
                    {project.status === "Live" ? "Production Live" : "Project Coming Soon"}
                  </p>
                </div>
              </div>
            </FadeUp>

            {/* Challenge & Solution Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Challenge */}
              <FadeUp delay={0.15}>
                <Card variant="spotlight" className="p-8 border border-gray-150 h-full bg-white space-y-4">
                  <span className="text-[10px] font-bold text-red-500 uppercase tracking-widest">The Challenge</span>
                  <h3 className="text-lg font-headline font-extrabold text-primary">System Bottlenecks & Friction</h3>
                  <p className="text-xs md:text-sm text-text-muted leading-relaxed">
                    {project.challenge}
                  </p>
                </Card>
              </FadeUp>

              {/* Solution */}
              <FadeUp delay={0.17}>
                <Card variant="spotlight" className="p-8 border border-gray-150 h-full bg-white space-y-4">
                  <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">The Solution</span>
                  <h3 className="text-lg font-headline font-extrabold text-primary">Strategic Software Overhaul</h3>
                  <p className="text-xs md:text-sm text-text-muted leading-relaxed">
                    {project.solution}
                  </p>
                </Card>
              </FadeUp>
            </div>

            {/* Results achieved */}
            <FadeUp delay={0.2}>
              <Card className="p-8 md:p-12 border border-gray-100 shadow-xl bg-white space-y-6">
                <h3 className="text-xl font-headline font-extrabold text-primary border-b border-gray-50 pb-4">Key Results & Outcomes</h3>
                <ul className="space-y-4">
                  {project.results.map((res, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                      <span className="text-sm md:text-base text-text-muted font-medium leading-relaxed">{res}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </FadeUp>

            {/* Tech Stack used */}
            <FadeUp delay={0.22}>
              <Card variant="spotlight" className="p-8 border border-gray-150 bg-white space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-primary">Case Study Technology Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="bg-gray-50 border border-gray-150 text-primary text-[10px] font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                      {tech}
                    </span>
                  ))}
                </div>
              </Card>
            </FadeUp>

            {/* Bottom Proposal CTA */}
            <FadeUp delay={0.25}>
              <Card className="bg-primary text-white border border-white/5 p-8 md:p-12 rounded-3xl shadow-2xl text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-[80px]" />
                
                <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                  <span className="text-xs font-bold text-gold uppercase tracking-[0.2em]">Next Steps</span>
                  <h3 className="text-2xl md:text-3.5xl font-headline font-extrabold">Have a similar digital vision?</h3>
                  <p className="text-xs md:text-sm text-white/70 leading-relaxed">
                    Request a free consultation with our PMs. We will design a custom proposal and scope budget based on your corporate requirements.
                  </p>
                  <div className="pt-2">
                    <Link href="/contact">
                      <Button variant="gold" size="lg" isMagnetic>
                        Book Free Consultation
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

// Generate static params for dynamic dynamic routing
export async function generateStaticParams() {
  return projects.map((p) => ({
    slug: p.slug,
  }));
}
