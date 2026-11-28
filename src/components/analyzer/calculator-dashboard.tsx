"use client";

import React from "react";
import { DollarSign, Calendar, Server, Cpu, RefreshCw, Layers, CheckCircle2, ArrowRight } from "lucide-react";
import Button from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import FadeUp from "@/animations/fadeUp";
import { CostEstimate } from "@/services/analyzer";

interface CalculatorDashboardProps {
  estimate: CostEstimate;
  onReset: () => void;
}

export default function CalculatorDashboard({ estimate, onReset }: CalculatorDashboardProps) {
  const {
    type,
    pages,
    features,
    design,
    minCost,
    maxCost,
    timelineWeeksMin,
    timelineWeeksMax,
    breakdown,
    deliverables,
    hostingRecommendation,
    technologies
  } = estimate;

  // Format currency in Indian Rupees
  const formatINR = (value: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(value);
  };

  const getTypeName = (t: string) => {
    switch (t) {
      case "website": return "Website Development";
      case "mobile": return "Mobile App Development";
      case "crm": return "CRM Development";
      case "seo": return "SEO & Growth Campaign";
      case "software": return "Custom Software Solution";
      default: return t;
    }
  };

  // Generate timeline phases based on weeks
  const getTimelinePhases = (minWeeks: number) => {
    const phases = [];
    const w1 = Math.ceil(minWeeks * 0.25);
    const w2 = Math.ceil(minWeeks * 0.6);
    
    phases.push({
      title: "UI/UX & Wireframing",
      weeks: `Weeks 1-${w1}`,
      desc: "Creating high-fidelity design mockups in Figma, setting design systems and style tokens."
    });
    phases.push({
      title: "Core Architecture & Coding",
      weeks: `Weeks ${w1 + 1}-${w2}`,
      desc: "Translating mockups into Next.js/Flutter components, configuring states, routing, and databases."
    });
    phases.push({
      title: "Integration & Testing",
      weeks: `Weeks ${w2 + 1}-${minWeeks}`,
      desc: "Connecting third-party APIs, performing user acceptance testing, responsive adjustments, and security checkups."
    });
    return phases;
  };

  const phases = getTimelinePhases(timelineWeeksMin);

  return (
    <div className="w-full space-y-10">
      <FadeUp>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-150 pb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold mb-1 block">Analysis Result</span>
            <h2 className="text-2xl md:text-3xl font-headline font-black text-primary">Itemized Project Sizing</h2>
          </div>
          <Button variant="outline" size="sm" onClick={onReset} className="border-gray-250 text-primary hover:bg-gray-50 shrink-0">
            <RefreshCw className="mr-2 h-4 w-4" />
            New Estimate
          </Button>
        </div>
      </FadeUp>

      {/* Main Stats Hero */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Cost Estimation Card */}
        <FadeUp delay={0.1}>
          <Card variant="spotlight" className="p-8 border border-gray-100 shadow-2xl relative overflow-hidden bg-primary text-white">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <DollarSign className="h-40 w-40 text-gold" />
            </div>
            
            <div className="space-y-6 relative z-10">
              <span className="text-xs font-bold uppercase tracking-wider text-gold">Estimated Budget Scope</span>
              <div className="space-y-1">
                <h3 className="text-4xl md:text-5xl font-headline font-black text-gold">
                  {formatINR(minCost)} - {formatINR(maxCost)}
                </h3>
                <p className="text-xs text-gray-300">
                  Calculated based on a {getTypeName(type)} ({pages} scope units) with {design} design standards.
                </p>
                <p className="text-[10px] text-gold/90 font-bold mt-2">
                  * Indicative estimate — final pricing depends on project scope and requirements.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
                <div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider block">Estimated Timeline</span>
                  <span className="text-lg font-bold text-white flex items-center gap-1.5 mt-1">
                    <Calendar className="h-4.5 w-4.5 text-gold" />
                    {timelineWeeksMin} - {timelineWeeksMax} Weeks
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider block">Est. Launch Date</span>
                  <span className="text-lg font-bold text-white mt-1 block">
                    {new Date(Date.now() + timelineWeeksMin * 7 * 24 * 60 * 60 * 1000).toLocaleDateString("en-IN", {
                      month: "short",
                      year: "numeric"
                    })}
                  </span>
                </div>
              </div>
            </div>
          </Card>
        </FadeUp>

        {/* Cost Breakdown Progress Bars */}
        <FadeUp delay={0.2}>
          <Card className="p-8 border border-gray-100 shadow-2xl bg-white">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-headline font-bold text-primary">Budget Resource Split</h3>
                <p className="text-xs text-text-muted mt-1">Itemized distribution across specialized development roles.</p>
              </div>

              <div className="space-y-4 pt-2">
                {[
                  { name: "UI/UX & Interactive Design", value: breakdown.uxDesign, pct: 20 },
                  { name: "Frontend Development", value: breakdown.frontend, pct: 35 },
                  { name: "Backend APIs & Database Architecture", value: breakdown.backend, pct: 30 },
                  { name: "QA, Automation Testing & Launch", value: breakdown.testing, pct: 15 }
                ].map((item, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold text-primary">
                      <span>{item.name}</span>
                      <span className="text-gold font-mono">{formatINR(item.value)} ({item.pct}%)</span>
                    </div>
                    <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gold rounded-full"
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </FadeUp>
      </div>

      {/* Timeline phases & tech specs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Timeline roadmap */}
        <div className="lg:col-span-2 space-y-6">
          <FadeUp delay={0.3}>
            <Card className="p-8 border border-gray-100 shadow-xl bg-white">
              <h3 className="text-lg font-headline font-bold text-primary mb-6">Development Roadmap Phases</h3>
              
              <div className="relative border-l border-gray-100 pl-6 space-y-8 ml-2">
                {phases.map((phase, idx) => (
                  <div key={idx} className="relative">
                    <div className="absolute -left-[31px] top-0.5 bg-white border border-gold h-5.5 w-5.5 rounded-full flex items-center justify-center font-mono text-[10px] font-bold text-gold shadow-md">
                      0{idx + 1}
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                        <span className="font-bold text-sm text-primary">{phase.title}</span>
                        <span className="px-2 py-0.5 bg-gray-50 border border-gray-100 text-gold font-mono text-[10px] font-bold rounded">
                          {phase.weeks}
                        </span>
                      </div>
                      <p className="text-xs text-text-muted leading-relaxed">{phase.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </FadeUp>
        </div>

        {/* Specs column */}
        <div className="space-y-6">
          {/* Hosting */}
          <FadeUp delay={0.4}>
            <Card className="p-6 border border-gray-100 shadow-xl bg-white space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gold/10 text-gold rounded-lg">
                  <Server className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider block">Recommended Hosting</span>
                  <span className="font-bold text-sm text-primary">{hostingRecommendation}</span>
                </div>
              </div>
            </Card>
          </FadeUp>

          {/* Tech Stack */}
          <FadeUp delay={0.5}>
            <Card className="p-6 border border-gray-100 shadow-xl bg-white space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gold/10 text-gold rounded-lg">
                  <Cpu className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider block">Optimal Tech Stack</span>
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {technologies.map((tech) => (
                      <span key={tech} className="px-2 py-0.5 bg-gray-50 border border-gray-150 text-primary text-[10px] font-bold rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </FadeUp>

          {/* Deliverables */}
          <FadeUp delay={0.6}>
            <Card className="p-6 border border-gray-100 shadow-xl bg-white space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-primary block">Guaranteed Deliverables</span>
              <ul className="space-y-2.5">
                {deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-text-muted">
                    <CheckCircle2 className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </FadeUp>
        </div>
      </div>
    </div>
  );
}
