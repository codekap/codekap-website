"use client";

import React, { useState, useEffect } from "react";
import { Globe, ArrowRight, Loader2, CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/button";
import FadeUp from "@/animations/fadeUp";

interface CompareInputProps {
  onCompare: (params: { yourUrl: string; competitorUrl: string }) => void;
}

export default function CompareInput({ onCompare }: CompareInputProps) {
  const [yourUrl, setYourUrl] = useState("");
  const [competitorUrl, setCompetitorUrl] = useState("");
  const [status, setStatus] = useState<"idle" | "loading">("idle");
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    "Establishing secure crawls for both targets...",
    "Comparing SSL & HTTP version parameters...",
    "Scanning competitive SEO headers and structured markup...",
    "Testing mobile viewports & performance indices side-by-side...",
    "Compiling comparative keyword gaps & search traffic volume...",
    "Synthesizing detailed SEO & performance difference index..."
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (status === "loading") {
      interval = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev >= steps.length - 1) {
            clearInterval(interval);
            setTimeout(() => {
              onCompare({ yourUrl, competitorUrl });
            }, 500);
            return steps.length - 1;
          }
          return prev + 1;
        });
      }, 950);
    }
    return () => clearInterval(interval);
  }, [status, yourUrl, competitorUrl, onCompare, steps.length]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!yourUrl || !competitorUrl) return;
    setStatus("loading");
    setCurrentStep(0);
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      {status === "idle" ? (
        <FadeUp>
          <form onSubmit={handleSubmit} className="bg-white border border-gray-100 shadow-2xl rounded-3xl p-6 md:p-10 space-y-6">
            <div className="text-center mb-4">
              <h3 className="text-lg font-headline font-bold text-primary">Compare Your Site Against The Competition</h3>
              <p className="text-xs text-text-muted mt-1">
                Enter your site URL and your primary competitor's domain. We will run side-by-side performance audits and keyword assessments.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Your site */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-primary">Your Website URL</label>
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-150 bg-gray-50 focus-within:border-gold/50 focus-within:bg-white transition-all duration-300">
                  <Globe className="h-4.5 w-4.5 text-gold shrink-0" />
                  <input
                    type="text"
                    placeholder="e.g. yourwebsite.com"
                    value={yourUrl}
                    onChange={(e) => setYourUrl(e.target.value)}
                    required
                    className="w-full bg-transparent text-sm text-primary placeholder-gray-400 border-0 outline-none focus:ring-0"
                  />
                </div>
              </div>

              {/* Competitor site */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-primary">Competitor Website URL</label>
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-150 bg-gray-50 focus-within:border-gold/50 focus-within:bg-white transition-all duration-300">
                  <Globe className="h-4.5 w-4.5 text-gray-400 shrink-0" />
                  <input
                    type="text"
                    placeholder="e.g. competitor.com"
                    value={competitorUrl}
                    onChange={(e) => setCompetitorUrl(e.target.value)}
                    required
                    className="w-full bg-transparent text-sm text-primary placeholder-gray-400 border-0 outline-none focus:ring-0"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-50 flex justify-end">
              <Button type="submit" variant="gold" size="lg" className="w-full md:w-auto">
                Run Competitive Audit
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </form>
        </FadeUp>
      ) : (
        <div className="bg-white border border-gray-100 shadow-2xl rounded-3xl p-8 md:p-12 text-center space-y-8">
          <div className="relative h-20 w-20 mx-auto flex items-center justify-center">
            <Loader2 className="h-16 w-16 text-gold animate-spin" />
            <div className="absolute inset-0 rounded-full border border-dashed border-primary/10 animate-spin [animation-duration:10s]" />
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-headline font-extrabold text-primary">Comparing Domains</h3>
            <p className="text-xs font-semibold uppercase tracking-wider text-gold">Phase 1: Dual Audit Simulation</p>
          </div>

          {/* Steps list */}
          <div className="max-w-md mx-auto text-left space-y-3 border-t border-gray-50 pt-6">
            {steps.map((step, idx) => {
              const isActive = idx === currentStep;
              const isCompleted = idx < currentStep;

              return (
                <div
                  key={idx}
                  className={`flex items-center gap-3 text-xs md:text-sm transition-all duration-300 ${
                    isActive
                      ? "text-primary font-bold scale-[1.01]"
                      : isCompleted
                      ? "text-gold"
                      : "text-gray-300"
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-gold fill-gold/5" />
                  ) : (
                    <div className={`h-4.5 w-4.5 rounded-full border shrink-0 flex items-center justify-center font-mono text-[9px] ${
                      isActive ? "border-gold text-gold font-bold bg-gold/5 animate-pulse" : "border-gray-200 text-gray-400"
                    }`}>
                      {idx + 1}
                    </div>
                  )}
                  <span className="truncate">{step}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
