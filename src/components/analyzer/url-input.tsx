"use client";

import React, { useState, useEffect } from "react";
import { Globe, ArrowRight, Loader2, CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/button";
import FadeUp from "@/animations/fadeUp";

interface UrlInputProps {
  onAnalyze: (url: string) => void;
}

export default function UrlInput({ onAnalyze }: UrlInputProps) {
  const [url, setUrl] = useState("");
  const [status, setStatus] = useState<"idle" | "loading">("idle");
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    "Initiating security handshake & SSL verification...",
    "Crawling meta headers (title, description, tags)...",
    "Analyzing semantic heading layouts (H1-H4 hierarchy)...",
    "Detecting JSON-LD schema markup & Open Graph keys...",
    "Scanning image alt attributes and compression overheads...",
    "Calculating core web vitals and mobile responsiveness...",
    "Finalizing AI SEO audit score synthesis..."
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (status === "loading") {
      interval = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev >= steps.length - 1) {
            clearInterval(interval);
            setTimeout(() => {
              onAnalyze(url);
            }, 500);
            return steps.length - 1;
          }
          return prev + 1;
        });
      }, 900);
    }
    return () => clearInterval(interval);
  }, [status, url, onAnalyze, steps.length]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    setStatus("loading");
    setCurrentStep(0);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {status === "idle" ? (
        <FadeUp>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 p-2 rounded-2xl bg-white border border-gray-100 shadow-xl shadow-gray-100/50 focus-within:border-gold/50 transition-all duration-300">
            <div className="flex-grow flex items-center gap-3 px-4 py-3 sm:py-0">
              <Globe className="h-5 w-5 text-gold shrink-0" />
              <input
                type="text"
                placeholder="Enter website URL (e.g., example.com)"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
                className="w-full bg-transparent text-sm text-primary placeholder-gray-400 border-0 outline-none focus:ring-0"
              />
            </div>
            
            <Button type="submit" variant="gold" size="md">
              Analyze Website
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>
        </FadeUp>
      ) : (
        <div className="bg-white border border-gray-100 shadow-2xl rounded-3xl p-8 md:p-12 text-center space-y-8">
          <div className="relative h-20 w-20 mx-auto flex items-center justify-center">
            <Loader2 className="h-16 w-16 text-gold animate-spin" />
            <div className="absolute inset-0 rounded-full border border-dashed border-primary/10 animate-spin [animation-duration:10s]" />
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-headline font-extrabold text-primary">Analyzing Your Website</h3>
            <p className="text-xs font-semibold uppercase tracking-wider text-gold">Phase 1: Automated Scans</p>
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
