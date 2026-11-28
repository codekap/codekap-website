"use client";

import React, { useState } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SectionHeader from "@/components/ui/sectionHeader";
import UrlInput from "@/components/analyzer/url-input";
import CalculatorInput from "@/components/analyzer/calculator-input";
import CompareInput from "@/components/analyzer/compare-input";
import LeadForm from "@/components/analyzer/lead-form";
import Dashboard from "@/components/analyzer/dashboard";
import CalculatorDashboard from "@/components/analyzer/calculator-dashboard";
import CompareDashboard from "@/components/analyzer/compare-dashboard";
import {
  analyzeWebsite,
  calculateCost,
  compareCompetitors,
  AuditResultType,
  CostEstimate,
  CompetitorComparison
} from "@/services/analyzer";
import FadeUp from "@/animations/fadeUp";
import { Lock, Globe, DollarSign, ArrowUpRight, BarChart2, CheckCircle2, TrendingUp } from "lucide-react";

type ActiveTab = "analyzer" | "calculator" | "compare";
type FlowStep = "input" | "lead_gate" | "dashboard";

export default function AnalyzerPage() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("analyzer");
  const [step, setStep] = useState<FlowStep>("input");

  // Website Analyzer States
  const [targetUrl, setTargetUrl] = useState("");
  const [auditResult, setAuditResult] = useState<AuditResultType | null>(null);

  // Calculator States
  const [calcParams, setCalcParams] = useState<{
    type: string;
    pages: number;
    features: string[];
    design: string;
  } | null>(null);
  const [costEstimate, setCostEstimate] = useState<CostEstimate | null>(null);

  // Competitor States
  const [compParams, setCompParams] = useState<{
    yourUrl: string;
    competitorUrl: string;
  } | null>(null);
  const [compareResult, setCompareResult] = useState<CompetitorComparison | null>(null);

  // Handles website analyzer scan finish
  const handleUrlScanComplete = async (url: string) => {
    setTargetUrl(url);
    setStep("lead_gate");
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url })
      });
      if (response.ok) {
        const data = await response.json();
        setAuditResult(data);
      } else {
        setAuditResult(analyzeWebsite(url));
      }
    } catch (e) {
      setAuditResult(analyzeWebsite(url));
    }
  };

  // Handles cost calculator sizing finish
  const handleCalcComplete = (params: {
    type: string;
    pages: number;
    features: string[];
    design: string;
  }) => {
    setCalcParams(params);
    const estimate = calculateCost(params.type, params.pages, params.features, params.design);
    setCostEstimate(estimate);
    setStep("lead_gate");
  };

  // Handles competitor comparison scan finish
  const handleCompareComplete = async (params: { yourUrl: string; competitorUrl: string }) => {
    setCompParams(params);
    setStep("lead_gate");
    try {
      const [res1, res2] = await Promise.all([
        fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: params.yourUrl })
        }),
        fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: params.competitorUrl })
        })
      ]);

      if (res1.ok && res2.ok) {
        const you = await res1.json();
        const competitor = await res2.json();
        
        const gaps: CompetitorComparison["gaps"] = [];
        if (competitor.scores.performance > you.scores.performance) {
          gaps.push({
            title: "Page Loading Speed & Core Web Vitals",
            description: `Competitor performs faster (Performance: ${competitor.scores.performance}% vs your ${you.scores.performance}%). They leverage optimized edge rendering.`,
            impact: "high"
          });
        }
        if (competitor.scores.seo > you.scores.seo) {
          gaps.push({
            title: "Metadata & Schema Structure",
            description: `Competitor has better index coverage (SEO: ${competitor.scores.seo}% vs your ${you.scores.seo}%). Structured schemas are properly registered.`,
            impact: "high"
          });
        }
        if (competitor.scores.security > you.scores.security) {
          gaps.push({
            title: "SSL Protocol Compliance",
            description: "Your competitor ranks higher in security protocols. Connection parameters are fully hardened.",
            impact: "medium"
          });
        }

        if (gaps.length === 0) {
          gaps.push({
            title: "Advanced Rich Snippet Configurations",
            description: "Your competitor is indexing dynamic FAQs directly in search results using structured data cards.",
            impact: "medium"
          });
        }

        const keywords = [
          { word: "digital transformation company", searchVolume: "3.2K/mo", difficulty: "Medium" as const, opportunity: "+240 Leads" },
          { word: "saas product developer india", searchVolume: "1.8K/mo", difficulty: "Low" as const, opportunity: "+180 Leads" },
          { word: "custom software services", searchVolume: "5.5K/mo", difficulty: "High" as const, opportunity: "+400 Leads" },
          { word: "enterprise automation consulting", searchVolume: "950/mo", difficulty: "Low" as const, opportunity: "+110 Leads" }
        ];

        const recommendations = [
          `Rebuild current structure in a static-generation Next.js layout to improve page speed scores.`,
          `Implement standardized Open Graph and Twitter Card tags to increase click-through traffic.`,
          `Resolve container overflows and layout shifts on small breakpoints to restore mobile search ranking integrity.`
        ];

        setCompareResult({
          yourUrl: you.url,
          competitorUrl: competitor.url,
          yourScore: you.overallScore,
          competitorScore: competitor.overallScore,
          scores: {
            seo: { you: you.scores.seo, competitor: competitor.scores.seo },
            performance: { you: you.scores.performance, competitor: competitor.scores.performance },
            security: { you: you.scores.security, competitor: competitor.scores.security },
            mobile: { you: you.scores.mobile, competitor: competitor.scores.mobile },
            ux: { you: you.scores.ux, competitor: competitor.scores.ux }
          },
          gaps,
          keywords,
          recommendations
        });
      } else {
        setCompareResult(compareCompetitors(params.yourUrl, params.competitorUrl));
      }
    } catch (e) {
      setCompareResult(compareCompetitors(params.yourUrl, params.competitorUrl));
    }
  };

  // Triggered after lead captures submit successfully
  const handleLeadSubmitSuccess = () => {
    setStep("dashboard");
  };

  const handleReset = () => {
    setStep("input");
    setTargetUrl("");
    setAuditResult(null);
    setCalcParams(null);
    setCostEstimate(null);
    setCompParams(null);
    setCompareResult(null);
  };

  const handleTabChange = (tab: ActiveTab) => {
    setActiveTab(tab);
    handleReset();
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-grow pt-36 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Main Top Header and Tabs - Only shown during input phase */}
          {step === "input" && (
            <div className="space-y-10">
              <div className="text-center">
                <SectionHeader
                  subtitle="Enterprise Growth Tools"
                  title="CodeKap Digital Analyzer Suite"
                  description="Choose from our AI-powered website diagnostic tools to analyze your SEO performance, estimate product developments, or run competitive audits."
                />
              </div>

              {/* Tabs Controller */}
              <div className="flex justify-center">
                <div className="inline-flex p-1.5 rounded-xl bg-gray-50 border border-gray-100 shadow-sm max-w-full overflow-x-auto">
                  <button
                    onClick={() => handleTabChange("analyzer")}
                    className={`px-5 py-2.5 rounded-lg text-xs md:text-sm font-bold transition-all duration-300 whitespace-nowrap ${
                      activeTab === "analyzer"
                        ? "bg-primary text-white shadow-md"
                        : "text-gray-500 hover:text-primary hover:bg-gray-100"
                    }`}
                  >
                    Website Analyzer
                  </button>
                  <button
                    onClick={() => handleTabChange("calculator")}
                    className={`px-5 py-2.5 rounded-lg text-xs md:text-sm font-bold transition-all duration-300 whitespace-nowrap ${
                      activeTab === "calculator"
                        ? "bg-primary text-white shadow-md"
                        : "text-gray-500 hover:text-primary hover:bg-gray-100"
                    }`}
                  >
                    Website Cost Calculator
                  </button>
                  <button
                    onClick={() => handleTabChange("compare")}
                    className={`px-5 py-2.5 rounded-lg text-xs md:text-sm font-bold transition-all duration-300 whitespace-nowrap ${
                      activeTab === "compare"
                        ? "bg-primary text-white shadow-md"
                        : "text-gray-500 hover:text-primary hover:bg-gray-100"
                    }`}
                  >
                    Competitor Compare
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Form Input Phase container */}
          {step === "input" && (
            <div className="mt-8">
              {activeTab === "analyzer" && <UrlInput onAnalyze={handleUrlScanComplete} />}
              {activeTab === "calculator" && <CalculatorInput onCalculate={handleCalcComplete} />}
              {activeTab === "compare" && <CompareInput onCompare={handleCompareComplete} />}
            </div>
          )}

          {/* Lead Gate Phase container: Show Public Summary alongside LeadForm */}
          {step === "lead_gate" && (
            <div className="space-y-8 max-w-6xl mx-auto mt-6">
              <div className="text-center">
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-gold">Action Required</span>
                <h2 className="text-2xl md:text-3xl font-headline font-black text-primary mt-1">Unlock Your Sizing Report</h2>
                <p className="text-xs text-text-muted mt-2">
                  Our calculations are complete. Fill in the form below to reveal your detailed, premium dashboard results.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left Column: Public Summary Preview Card */}
                <div className="lg:col-span-5 space-y-4">
                  <FadeUp>
                    <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-2xl relative overflow-hidden">
                      
                      {/* Gold Locks Overlay */}
                      <div className="absolute inset-0 bg-white/70 backdrop-blur-[4px] z-20 flex flex-col items-center justify-center p-6 text-center">
                        <div className="h-14 w-14 bg-white border border-gold rounded-full flex items-center justify-center shadow-lg shadow-gold/15 mb-4 animate-bounce">
                          <Lock className="h-6 w-6 text-gold" />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-gold">Detailed Dashboard Locked</span>
                        <p className="text-[11px] text-gray-500 max-w-xs mt-1">
                          Complete the verification form to instantly render the full technical reports.
                        </p>
                      </div>

                      {/* Tool specific preview metrics under blur */}
                      <div className="relative z-10 space-y-6 opacity-30 select-none">
                        {activeTab === "analyzer" && auditResult && (
                          <div className="space-y-4">
                            <div className="flex justify-between items-center">
                              <span className="text-xs font-bold text-gray-400">Scanned Domain</span>
                              <span className="font-mono text-xs text-primary">{targetUrl}</span>
                            </div>
                            <div className="h-28 w-28 mx-auto rounded-full border border-gold/40 flex items-center justify-center">
                              <span className="text-3xl font-headline font-black text-primary">{auditResult.overallScore}%</span>
                            </div>
                            <div className="space-y-2.5">
                              {["SEO Score", "Performance Score", "Security Score", "Mobile Score"].map((lbl) => (
                                <div key={lbl} className="flex justify-between items-center border-b border-gray-50 pb-2 text-xs">
                                  <span className="text-gray-500">{lbl}</span>
                                  <span className="font-bold text-primary">85%</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {activeTab === "calculator" && costEstimate && (
                          <div className="space-y-4">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Calculated Scope</span>
                            <div className="text-center space-y-1">
                              <span className="text-2xl font-headline font-black text-gold">
                                ₹1,80,000 - ₹2,50,000
                              </span>
                              <span className="text-[10px] text-gray-450 block">Est: 4 - 6 Weeks</span>
                            </div>
                            <div className="space-y-2 border-t border-gray-50 pt-4">
                              {["Design Wireframes", "Next.js Frontend", "Node.js Backend", "Integration & QA"].map((lbl) => (
                                <div key={lbl} className="flex justify-between items-center text-xs">
                                  <span className="text-gray-500">{lbl}</span>
                                  <span className="font-bold text-primary">Included</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {activeTab === "compare" && compareResult && (
                          <div className="space-y-4">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Domain Comparison</span>
                            <div className="flex justify-around items-center pt-2">
                              <div className="text-center">
                                <span className="text-xs text-gray-400 block truncate max-w-[80px]">{compParams?.yourUrl}</span>
                                <span className="text-lg font-bold text-gold">72%</span>
                              </div>
                              <span className="text-xs font-mono text-gray-300">vs</span>
                              <div className="text-center">
                                <span className="text-xs text-gray-400 block truncate max-w-[80px]">{compParams?.competitorUrl}</span>
                                <span className="text-lg font-bold text-primary">84%</span>
                              </div>
                            </div>
                            <div className="space-y-2 border-t border-gray-50 pt-4">
                              <div className="text-xs font-bold text-red-500 flex items-center gap-1.5">
                                <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                                3 Critical Gaps Found
                              </div>
                              <div className="text-xs font-bold text-gold flex items-center gap-1.5">
                                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                                4 Keyword Opportunities
                              </div>
                            </div>
                          </div>
                        )}

                      </div>

                    </div>
                  </FadeUp>

                  {/* Public Summary Box (Unblurred) */}
                  <FadeUp delay={0.1}>
                    <div className="bg-white border border-gray-150 rounded-2xl p-5 shadow-md space-y-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-gold block">Public Summary Results</span>
                      {activeTab === "analyzer" && auditResult && (
                        <div className="flex justify-between items-center gap-4">
                          <div>
                            <span className="text-xs text-text-muted block">Website Health Score</span>
                            <span className="text-lg font-black text-primary font-headline mt-0.5 block">{auditResult.overallScore}%</span>
                          </div>
                          <span className="px-2.5 py-1 bg-gold/10 text-gold text-[10px] font-extrabold rounded-full">
                            {auditResult.overallScore > 80 ? "Healthy Domain" : "Optimization Required"}
                          </span>
                        </div>
                      )}

                      {activeTab === "calculator" && costEstimate && (
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-xs text-text-muted">Estimated Base Price Range:</span>
                            <span className="text-sm font-bold text-primary font-mono">
                              {new Intl.NumberFormat("en-IN", {
                                style: "currency",
                                currency: "INR",
                                maximumFractionDigits: 0
                              }).format(costEstimate.minCost)} - {new Intl.NumberFormat("en-IN", {
                                style: "currency",
                                currency: "INR",
                                maximumFractionDigits: 0
                              }).format(costEstimate.maxCost)}
                            </span>
                          </div>
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-text-muted">Estimated Project Delivery:</span>
                            <span className="font-bold text-gold">{costEstimate.timelineWeeksMin} - {costEstimate.timelineWeeksMax} Weeks</span>
                          </div>
                        </div>
                      )}

                      {activeTab === "compare" && compareResult && (
                        <div className="space-y-2">
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-text-muted">Your Site Rating:</span>
                            <span className="font-bold text-gold">{compareResult.yourScore}%</span>
                          </div>
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-text-muted">Competitor Rating:</span>
                            <span className="font-bold text-primary">{compareResult.competitorScore}%</span>
                          </div>
                          <div className="text-[10px] text-red-500 font-bold bg-red-50 border border-red-100 rounded-lg p-2 mt-1">
                            Your competitor ranks higher by {compareResult.competitorScore - compareResult.yourScore}% points.
                          </div>
                        </div>
                      )}
                    </div>
                  </FadeUp>
                </div>

                {/* Right Column: Lead Capture Form */}
                <div className="lg:col-span-7">
                  <LeadForm
                    toolType={activeTab}
                    websiteUrl={activeTab === "analyzer" ? targetUrl : activeTab === "compare" ? compParams?.yourUrl : ""}
                    onSubmitSuccess={handleLeadSubmitSuccess}
                  />
                </div>

              </div>
            </div>
          )}

          {/* Detailed Unlocked Dashboard Dashboard phase container */}
          {step === "dashboard" && (
            <div className="mt-6">
              {activeTab === "analyzer" && auditResult && (
                <Dashboard result={auditResult} onReset={handleReset} />
              )}
              {activeTab === "calculator" && costEstimate && (
                <CalculatorDashboard estimate={costEstimate} onReset={handleReset} />
              )}
              {activeTab === "compare" && compareResult && (
                <CompareDashboard comparison={compareResult} onReset={handleReset} />
              )}
            </div>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
}
