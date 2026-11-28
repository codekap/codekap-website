"use client";

import React from "react";
import { ArrowUpRight, TrendingUp, ShieldAlert, CheckCircle2, AlertTriangle, Lightbulb, RefreshCw, Star } from "lucide-react";
import Button from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import FadeUp from "@/animations/fadeUp";
import { CompetitorComparison } from "@/services/analyzer";

interface CompareDashboardProps {
  comparison: CompetitorComparison;
  onReset: () => void;
}

export default function CompareDashboard({ comparison, onReset }: CompareDashboardProps) {
  const {
    yourUrl,
    competitorUrl,
    yourScore,
    competitorScore,
    scores,
    gaps,
    keywords,
    recommendations
  } = comparison;

  const getCleanUrlName = (url: string) => {
    return url.replace(/^https?:\/\/(www\.)?/i, "").split("/")[0];
  };

  const yourClean = getCleanUrlName(yourUrl);
  const compClean = getCleanUrlName(competitorUrl);

  return (
    <div className="w-full space-y-10">
      {/* Header controls */}
      <FadeUp>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-150 pb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold mb-1 block">Analysis Result</span>
            <h2 className="text-2xl md:text-3xl font-headline font-black text-primary">Competitive Intelligence</h2>
          </div>
          <Button variant="outline" size="sm" onClick={onReset} className="border-gray-250 text-primary hover:bg-gray-50 shrink-0">
            <RefreshCw className="mr-2 h-4 w-4" />
            Compare Others
          </Button>
        </div>
      </FadeUp>

      {/* Side-by-side Score Ring Dials */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Your Score Card */}
        <FadeUp delay={0.1}>
          <Card className="p-8 border border-gray-100 shadow-2xl bg-white text-center space-y-6 relative overflow-hidden">
            <div className="absolute top-4 left-4 text-[10px] uppercase font-bold tracking-wider text-gold px-2.5 py-1 bg-gold/10 rounded">
              Your Domain
            </div>
            <div className="pt-4">
              <span className="text-xs font-bold text-gray-400 block truncate">{yourClean}</span>
              <div className="relative h-36 w-36 mx-auto flex items-center justify-center mt-4">
                {/* SVG circular progress */}
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="72" cy="72" r="62" strokeWidth="8" stroke="#f3f4f6" fill="transparent" />
                  <circle
                    cx="72"
                    cy="72"
                    r="62"
                    strokeWidth="8"
                    stroke="#D4AF37"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 62}
                    strokeDashoffset={2 * Math.PI * 62 * (1 - yourScore / 100)}
                    strokeLinecap="round"
                    className="transition-all duration-1000"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-headline font-black text-primary">{yourScore}%</span>
                  <span className="text-[9px] uppercase font-bold text-gray-400 tracking-wider">Health Index</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 border-t border-gray-50 pt-6">
              <div>
                <span className="text-[9px] text-gray-400 uppercase tracking-wider block">SEO</span>
                <span className="font-bold text-sm text-primary">{scores.seo.you}%</span>
              </div>
              <div>
                <span className="text-[9px] text-gray-400 uppercase tracking-wider block">Speed</span>
                <span className="font-bold text-sm text-primary">{scores.performance.you}%</span>
              </div>
              <div>
                <span className="text-[9px] text-gray-400 uppercase tracking-wider block">Mobile</span>
                <span className="font-bold text-sm text-primary">{scores.mobile.you}%</span>
              </div>
            </div>
          </Card>
        </FadeUp>

        {/* Competitor Score Card */}
        <FadeUp delay={0.2}>
          <Card className="p-8 border border-gray-100 shadow-2xl bg-white text-center space-y-6 relative overflow-hidden">
            <div className="absolute top-4 left-4 text-[10px] uppercase font-bold tracking-wider text-primary px-2.5 py-1 bg-gray-100 rounded">
              Competitor
            </div>
            <div className="pt-4">
              <span className="text-xs font-bold text-gray-400 block truncate">{compClean}</span>
              <div className="relative h-36 w-36 mx-auto flex items-center justify-center mt-4">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="72" cy="72" r="62" strokeWidth="8" stroke="#f3f4f6" fill="transparent" />
                  <circle
                    cx="72"
                    cy="72"
                    r="62"
                    strokeWidth="8"
                    stroke="#111111"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 62}
                    strokeDashoffset={2 * Math.PI * 62 * (1 - competitorScore / 100)}
                    strokeLinecap="round"
                    className="transition-all duration-1000"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-headline font-black text-primary">{competitorScore}%</span>
                  <span className="text-[9px] uppercase font-bold text-gray-400 tracking-wider">Health Index</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 border-t border-gray-50 pt-6">
              <div>
                <span className="text-[9px] text-gray-400 uppercase tracking-wider block">SEO</span>
                <span className="font-bold text-sm text-primary">{scores.seo.competitor}%</span>
              </div>
              <div>
                <span className="text-[9px] text-gray-400 uppercase tracking-wider block">Speed</span>
                <span className="font-bold text-sm text-primary">{scores.performance.competitor}%</span>
              </div>
              <div>
                <span className="text-[9px] text-gray-400 uppercase tracking-wider block">Mobile</span>
                <span className="font-bold text-sm text-primary">{scores.mobile.competitor}%</span>
              </div>
            </div>
          </Card>
        </FadeUp>
      </div>

      {/* Identified Spec Differences & Keyword Gaps */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Identified Gaps list */}
        <div className="lg:col-span-2 space-y-6">
          <FadeUp delay={0.3}>
            <Card className="p-8 border border-gray-100 shadow-xl bg-white space-y-6">
              <div>
                <h3 className="text-lg font-headline font-bold text-primary">Identified Competitive Gaps</h3>
                <p className="text-xs text-text-muted mt-1">Specific areas where competitor's architecture outperforms your website.</p>
              </div>

              <div className="space-y-4">
                {gaps.map((gap, idx) => (
                  <div key={idx} className="flex gap-4 p-4 rounded-xl border border-gray-50 bg-gray-50/50">
                    <div className="mt-0.5 shrink-0">
                      {gap.impact === "high" ? (
                        <div className="p-1.5 bg-red-100 text-red-600 rounded-lg">
                          <ShieldAlert className="h-4.5 w-4.5" />
                        </div>
                      ) : (
                        <div className="p-1.5 bg-amber-100 text-amber-600 rounded-lg">
                          <AlertTriangle className="h-4.5 w-4.5" />
                        </div>
                      )}
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-xs md:text-sm text-primary">{gap.title}</h4>
                        <span className={`px-2 py-0.5 text-[9px] font-extrabold uppercase rounded ${
                          gap.impact === "high" 
                            ? "bg-red-50 text-red-650 border border-red-150" 
                            : "bg-amber-50 text-amber-650 border border-amber-150"
                        }`}>
                          {gap.impact} Impact
                        </span>
                      </div>
                      <p className="text-xs text-text-muted leading-relaxed">{gap.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </FadeUp>

          {/* Action Recommendations */}
          <FadeUp delay={0.4}>
            <Card className="p-8 border border-gray-100 shadow-xl bg-white space-y-6">
              <div className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-gold" />
                <h3 className="text-lg font-headline font-bold text-primary">Priority Roadmap to Outrank Competitor</h3>
              </div>

              <ul className="space-y-3">
                {recommendations.map((rec, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs text-text-muted leading-relaxed">
                    <CheckCircle2 className="h-4.5 w-4.5 text-gold shrink-0 mt-0.5" />
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </FadeUp>
        </div>

        {/* Keywords Gap list */}
        <FadeUp delay={0.5}>
          <Card className="p-6 border border-gray-100 shadow-xl bg-white space-y-6">
            <div>
              <h3 className="text-sm md:text-base font-headline font-bold text-primary">High-Value Keyword Opportunities</h3>
              <p className="text-[11px] text-text-muted mt-1">Keywords your competitor ranks for that your site misses.</p>
            </div>

            <div className="space-y-3">
              {keywords.map((kw, idx) => (
                <div key={idx} className="p-3 border border-gray-100 rounded-xl space-y-2 hover:border-gold/30 transition-all duration-300">
                  <div className="flex justify-between items-center gap-2">
                    <span className="font-bold text-xs text-primary truncate">{kw.word}</span>
                    <TrendingUp className="h-3.5 w-3.5 text-gold shrink-0" />
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-mono text-gray-500">
                    <span>Vol: {kw.searchVolume}</span>
                    <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${
                      kw.difficulty === "Low" 
                        ? "bg-emerald-50 text-emerald-600" 
                        : kw.difficulty === "Medium" 
                        ? "bg-amber-50 text-amber-600" 
                        : "bg-red-50 text-red-650"
                    }`}>
                      Diff: {kw.difficulty}
                    </span>
                    <span className="text-gold font-bold">{kw.opportunity}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-50 pt-4 flex justify-center text-center">
              <span className="text-[10px] text-gray-400 font-medium">Data based on SEO crawlers synthesis.</span>
            </div>
          </Card>
        </FadeUp>
      </div>
    </div>
  );
}
