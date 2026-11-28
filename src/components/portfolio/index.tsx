"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import FadeUp from "@/animations/fadeUp";
import SectionHeader from "@/components/ui/sectionHeader";
import { projects } from "@/content/projects";

export default function Portfolio() {
  // Filter the target featured projects
  const featuredProjects = projects.filter((p) => 
    ["munger-infotech", "easy-to-live", "craaazy-monks", "vkings-solutions", "apki-cab"].includes(p.id)
  );

  return (
    <section className="py-24 bg-gray-50 border-y border-gray-100 relative z-10" id="portfolio">
      <div className="absolute inset-0 bg-gold/1 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 space-y-16">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <SectionHeader
            subtitle="Case Studies"
            title="Vetted Projects & Outcomes"
            description="We build digital products that drive measurable business outcomes. Browse our production-ready client case studies."
            align="left"
            className="mb-0 max-w-2xl"
          />
          <Link
            href="/portfolio"
            className="group inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary hover:text-gold transition-colors duration-300"
          >
            <span>View All Projects</span>
            <ArrowRight className="h-4.5 w-4.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Project Cards Grid (2x2 Layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {featuredProjects.map((project, idx) => (
            <FadeUp key={project.id} delay={idx * 0.08}>
              <div className="rounded-[1.8rem] bg-white border border-gray-100 p-8 shadow-md hover:shadow-xl hover:border-gold/30 transition-all duration-300 flex flex-col justify-between h-full group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gold/2 rounded-full blur-2xl group-hover:bg-gold/5 transition-all duration-500 pointer-events-none" />

                <div className="space-y-6">
                  {/* Badge header */}
                  <div className="flex justify-between items-center text-[10px] font-bold text-gray-400">
                    <span className="bg-gray-50 border border-gray-100 text-primary px-3 py-1 rounded-full uppercase tracking-wider">
                      {project.industry}
                    </span>
                    <span className="font-mono">{project.year}</span>
                  </div>

                  <h3 className="text-xl font-headline font-black text-primary">
                    {project.title}
                  </h3>

                  {/* Problem & Solution parameters */}
                  <div className="space-y-4 pt-4 border-t border-gray-50 text-xs">
                    <div>
                      <span className="font-extrabold uppercase text-gold tracking-wider block mb-1">Problem Statement</span>
                      <p className="text-text-muted leading-relaxed font-medium">{project.problem}</p>
                    </div>
                    <div>
                      <span className="font-extrabold uppercase text-gold tracking-wider block mb-1">Solution Delivered</span>
                      <p className="text-text-muted leading-relaxed font-medium">{project.solutionDelivered}</p>
                    </div>
                  </div>

                  {/* Tech & Services */}
                  <div className="space-y-3 pt-4 border-t border-gray-50 text-[10px]">
                    <div>
                      <span className="font-bold text-primary block mb-2 uppercase tracking-wider">Technologies Used</span>
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologiesUsed.map((t) => (
                          <span key={t} className="bg-gray-50 text-primary border border-gray-100 px-2 py-0.5 rounded font-bold">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="font-bold text-primary block mb-2 uppercase tracking-wider">Services Provided</span>
                      <div className="flex flex-wrap gap-1.5">
                        {project.servicesProvided.map((s) => (
                          <span key={s} className="bg-gold/5 text-gold border border-gold/10 px-2 py-0.5 rounded font-bold">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-gray-50 flex items-center justify-between">
                  <span className="text-xs font-bold text-primary flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    <span>{project.status}</span>
                  </span>
                  <Link href={`/portfolio/${project.slug}`} className="inline-flex items-center gap-1.5 text-xs font-bold text-gold hover:text-primary transition-colors">
                    <span>Case Studies & Specs</span>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

      </div>
    </section>
  );
}
