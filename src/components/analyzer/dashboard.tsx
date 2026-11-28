"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertTriangle, XCircle, ArrowRight, Sparkles, RefreshCw, BarChart2, ShieldCheck, Cpu } from "lucide-react";
import { Card } from "@/components/ui/card";
import Button from "@/components/ui/button";
import FadeUp from "@/animations/fadeUp";
import { AuditResultType } from "@/services/analyzer";
import { motion } from "framer-motion";

interface DashboardProps {
  result: AuditResultType;
  onReset: () => void;
}

export default function Dashboard({ result, onReset }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "checks" | "recommendations">("overview");

  // Helper for check status colors & icons
  const getStatusIcon = (status: "pass" | "warn" | "fail") => {
    switch (status) {
      case "pass":
        return <CheckCircle2 className="h-5 w-5 text-emerald-500 fill-emerald-50" />;
      case "warn":
        return <AlertTriangle className="h-5 w-5 text-amber-500 fill-amber-50" />;
      case "fail":
        return <XCircle className="h-5 w-5 text-red-500 fill-red-50" />;
    }
  };

  // Helper for progress ring stroke calculations
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (result.overallScore / 100) * circumference;

  return (
    <div className="space-y-10">
      {/* Header Info */}
      <FadeUp className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-primary text-white p-8 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden">
        {/* Floating gradient */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-[80px]" />
        
        <div className="space-y-2 relative z-10">
          <span className="text-[10px] font-bold text-gold uppercase tracking-widest">Diagnostic Report</span>
          <h2 className="text-2xl md:text-3xl font-headline font-extrabold">{result.url}</h2>
          <p className="text-xs text-white/70">Scan executed successfully. AI Analysis completed.</p>
        </div>

        <Button
          variant="outline"
          size="sm"
          className="border-white/20 text-white hover:bg-white/10 shrink-0 relative z-10"
          onClick={onReset}
        >
          <RefreshCw className="mr-2 h-3.5 w-3.5" />
          Analyze New URL
        </Button>
      </FadeUp>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Overall Dial & Individual Score Bars */}
        <div className="lg:col-span-4 space-y-6">
          {/* Overall Dial */}
          <FadeUp delay={0.05}>
            <Card variant="spotlight" className="p-8 text-center flex flex-col items-center justify-center border border-gray-150 shadow-lg bg-white">
              <span className="text-[10px] font-bold text-gold uppercase tracking-widest mb-6">Overall Health</span>
              
              {/* Circular SVG Progress Dial */}
              <div className="relative h-40 w-40 flex items-center justify-center mb-6">
                <svg className="h-full w-full transform -rotate-95" viewBox="0 0 160 160">
                  <circle
                    className="text-gray-100"
                    strokeWidth="10"
                    stroke="currentColor"
                    fill="transparent"
                    r={radius}
                    cx="80"
                    cy="80"
                  />
                  <motion.circle
                    className="text-gold"
                    strokeWidth="10"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r={radius}
                    cx="80"
                    cy="80"
                  />
                </svg>
                
                <div className="absolute flex flex-col items-center justify-center">
                  <span className="text-4xl md:text-5xl font-headline font-extrabold text-primary tracking-tighter">
                    {result.overallScore}%
                  </span>
                  <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider mt-0.5">
                    Health index
                  </span>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-primary uppercase tracking-wider bg-gray-50 border border-gray-100 px-4 py-1.5 rounded-full">
                <ShieldCheck className="h-4 w-4 text-gold" />
                <span>Audit Verified</span>
              </div>
            </Card>
          </FadeUp>

          {/* Core pillar Scores */}
          <FadeUp delay={0.1}>
            <Card variant="spotlight" className="p-6 md:p-8 space-y-5 border border-gray-150 bg-white">
              <span className="text-[10px] font-bold text-gold uppercase tracking-widest mb-2 block">Pillar Diagnostics</span>
              
              {Object.entries(result.scores).map(([key, score]) => (
                <div key={key} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-primary">
                    <span>{key} Score</span>
                    <span className="text-gold">{score}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-primary"
                      initial={{ width: "0%" }}
                      whileInView={{ width: `${score}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))}
            </Card>
          </FadeUp>
        </div>

        {/* Right Column: Tabbed Content Area */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Navigation Tabs */}
          <FadeUp delay={0.05}>
            <div className="flex border-b border-gray-100 bg-white p-1 rounded-xl border">
              {(["overview", "checks", "recommendations"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-grow py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                    activeTab === tab
                      ? "bg-primary text-white shadow-sm"
                      : "bg-transparent text-primary/70 hover:text-gold"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </FadeUp>

          {/* TAB 1: OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* AI summary Strengths & Weaknesses */}
              <FadeUp delay={0.1}>
                <Card variant="spotlight" className="p-8 space-y-6 border border-gray-150 bg-white">
                  <div className="flex items-center gap-2 text-primary font-headline font-extrabold text-lg border-b border-gray-50 pb-4">
                    <Sparkles className="h-5 w-5 text-gold" />
                    <h3>AI Summary Diagnostics</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Strengths */}
                    <div className="space-y-4">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-emerald-600 flex items-center gap-1.5">
                        <CheckCircle2 className="h-4 w-4 fill-emerald-50" />
                        Key Strengths
                      </h4>
                      <ul className="space-y-3">
                        {result.report.strengths.map((str, i) => (
                          <li key={i} className="text-xs md:text-sm text-text-muted leading-relaxed flex items-start gap-2.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0 mt-2" />
                            <span>{str}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Weaknesses */}
                    <div className="space-y-4">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-red-500 flex items-center gap-1.5">
                        <XCircle className="h-4 w-4 fill-red-50" />
                        Weaknesses
                      </h4>
                      <ul className="space-y-3">
                        {result.report.weaknesses.map((weak, i) => (
                          <li key={i} className="text-xs md:text-sm text-text-muted leading-relaxed flex items-start gap-2.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-red-500 shrink-0 mt-2" />
                            <span>{weak}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
              </FadeUp>

              {/* Opportunities */}
              <FadeUp delay={0.15}>
                <Card variant="spotlight" className="p-8 space-y-4 border border-gray-150 bg-white">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-gold flex items-center gap-1.5">
                    <Cpu className="h-4.5 w-4.5" />
                    Missed Opportunities
                  </h4>
                  <ul className="space-y-3">
                    {result.report.opportunities.map((opp, i) => (
                      <li key={i} className="text-xs md:text-sm text-text-muted leading-relaxed flex items-start gap-2.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-gold shrink-0 mt-2" />
                        <span>{opp}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </FadeUp>
            </div>
          )}

          {/* TAB 2: AUTOMATED CHECKS */}
          {activeTab === "checks" && (
            <FadeUp delay={0.1}>
              <Card variant="spotlight" className="p-8 space-y-6 border border-gray-150 bg-white">
                <div className="flex items-center gap-2 text-primary font-headline font-extrabold text-lg border-b border-gray-50 pb-4">
                  <BarChart2 className="h-5 w-5 text-gold" />
                  <h3>Automated Indicators Scan Checklist</h3>
                </div>

                <div className="space-y-4 divide-y divide-gray-50">
                  {Object.entries(result.checks).map(([key, check]) => (
                    <div key={key} className="flex gap-4 pt-4 first:pt-0">
                      <span className="shrink-0 mt-0.5">{getStatusIcon(check.status)}</span>
                      <div className="space-y-1">
                        <h5 className="text-xs font-bold uppercase tracking-wider text-primary">
                          {key.replace(/([A-Z])/g, " $1")} Check
                        </h5>
                        <p className="text-xs md:text-sm text-text-muted leading-relaxed">
                          {check.message}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </FadeUp>
          )}

          {/* TAB 3: RECOMMENDATIONS */}
          {activeTab === "recommendations" && (
            <div className="space-y-6">
              <FadeUp delay={0.1}>
                <Card variant="spotlight" className="p-8 space-y-6 border border-gray-150 bg-white">
                  <div className="flex items-center gap-2 text-primary font-headline font-extrabold text-lg border-b border-gray-50 pb-4">
                    <CheckCircle2 className="h-5 w-5 text-gold" />
                    <h3>Actionable Technical Recommendations</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* SEO Improvements */}
                    <div className="space-y-3">
                      <h5 className="text-xs font-bold uppercase tracking-wider text-gold">SEO Improvements</h5>
                      <ul className="space-y-2">
                        {result.report.seoImprovements.map((rec, i) => (
                          <li key={i} className="text-xs text-text-muted flex items-start gap-2">
                            <span className="text-gold mt-0.5">•</span>
                            <span>{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Performance Improvements */}
                    <div className="space-y-3">
                      <h5 className="text-xs font-bold uppercase tracking-wider text-gold">Performance Improvements</h5>
                      <ul className="space-y-2">
                        {result.report.performanceImprovements.map((rec, i) => (
                          <li key={i} className="text-xs text-text-muted flex items-start gap-2">
                            <span className="text-gold mt-0.5">•</span>
                            <span>{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Conversion Improvements */}
                    <div className="space-y-3">
                      <h5 className="text-xs font-bold uppercase tracking-wider text-gold">Conversion Optimization</h5>
                      <ul className="space-y-2">
                        {result.report.conversionImprovements.map((rec, i) => (
                          <li key={i} className="text-xs text-text-muted flex items-start gap-2">
                            <span className="text-gold mt-0.5">•</span>
                            <span>{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Branding Improvements */}
                    <div className="space-y-3">
                      <h5 className="text-xs font-bold uppercase tracking-wider text-gold">UX & Branding</h5>
                      <ul className="space-y-2">
                        {result.report.brandingImprovements.map((rec, i) => (
                          <li key={i} className="text-xs text-text-muted flex items-start gap-2">
                            <span className="text-gold mt-0.5">•</span>
                            <span>{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
              </FadeUp>
            </div>
          )}

          {/* Lead Conversion CTA Section */}
          <FadeUp delay={0.2}>
            <Card className="bg-primary text-white border border-white/5 p-8 text-center relative overflow-hidden rounded-3xl shadow-xl">
              {/* Glow backdrop */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-gold/10 rounded-full blur-[60px]" />
              
              <div className="relative z-10 max-w-xl mx-auto space-y-6">
                <span className="text-xs font-bold text-gold uppercase tracking-[0.2em]">Next Steps</span>
                <h4 className="text-xl md:text-2xl font-headline font-extrabold">Need Help Fixing These Diagnostic Issues?</h4>
                <p className="text-xs md:text-sm text-white/70 leading-relaxed">
                  Our vetted engineering team can audit, optimize, and redesign your website structure. Schedule a free technical call to resolve latency, SEO, and UX failures.
                </p>

                <div className="flex flex-wrap gap-3 justify-center items-center pt-2">
                  <Button
                    variant="gold"
                    size="sm"
                    isMagnetic
                    onClick={() => window.location.href = "/contact"}
                  >
                    Book Free Consultation
                    <ArrowRight className="ml-2 h-3.5 w-3.5" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    isMagnetic
                    className="border-white/20 text-white hover:bg-white hover:text-primary"
                    onClick={() => window.location.href = "/contact?service=redesign"}
                  >
                    Request Website Redesign
                  </Button>
                </div>
              </div>
            </Card>
          </FadeUp>

        </div>
      </div>
    </div>
  );
}
