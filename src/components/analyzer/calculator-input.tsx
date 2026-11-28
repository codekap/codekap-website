"use client";

import React, { useState, useEffect } from "react";
import { Laptop, ArrowRight, Loader2, CheckCircle2, Sliders, Layout, Layers } from "lucide-react";
import Button from "@/components/ui/button";
import FadeUp from "@/animations/fadeUp";

interface CalculatorInputProps {
  onCalculate: (params: {
    type: string;
    pages: number;
    features: string[];
    design: string;
  }) => void;
}

const PROJECT_TYPES = [
  { id: "website", label: "Website Development", desc: "Premium marketing & corporate sites" },
  { id: "mobile", label: "Mobile App Development", desc: "iOS/Android cross-platform apps" },
  { id: "crm", label: "CRM Development", desc: "Custom customer relationship suites" },
  { id: "software", label: "Custom Software", desc: "Tailored business automation portals" },
  { id: "seo", label: "SEO & Digital Growth", desc: "Search ranking & authority building" }
];

const FEATURES_LIST = [
  { id: "auth", label: "User Authentication", desc: "Secure Login, OAuth & MFA" },
  { id: "payment", label: "Payment Gateway", desc: "Subscriptions & checkout flows" },
  { id: "ai", label: "AI & Automation", desc: "Smart chatbot & LLM workflows" },
  { id: "cms", label: "CMS Integration", desc: "Content editing dashboard" },
  { id: "search", label: "Advanced Search", desc: "ElasticSearch / AI indexing" },
  { id: "chat", label: "Live Support Chat", desc: "Real-time client conversations" }
];

const DESIGN_TIERS = [
  { id: "standard", label: "Standard / Clean", desc: "Sleek, modern UI with classic grid layouts" },
  { id: "premium", label: "Premium / Animated", desc: "Vibrant animations, Custom interactive widgets" },
  { id: "luxury", label: "Luxury / Cinematic", desc: "Mouse-reactive 3D parallax, Stripe/Linear level polish" }
];

export default function CalculatorInput({ onCalculate }: CalculatorInputProps) {
  const [type, setType] = useState("website");
  const [pages, setPages] = useState(10);
  const [features, setFeatures] = useState<string[]>([]);
  const [design, setDesign] = useState("premium");
  const [status, setStatus] = useState<"idle" | "loading">("idle");
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    "Analyzing project scope & database architectures...",
    "Sizing microservices and Serverless hosting workloads...",
    "Estimating front-end UI components & interactive designs...",
    "Calculating API integrations & authentication overheads...",
    "Estimating Quality Assurance, testing, and deployment cycles...",
    "Finalizing pricing brackets and timeline reports..."
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (status === "loading") {
      interval = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev >= steps.length - 1) {
            clearInterval(interval);
            setTimeout(() => {
              onCalculate({ type, pages, features, design });
            }, 500);
            return steps.length - 1;
          }
          return prev + 1;
        });
      }, 900);
    }
    return () => clearInterval(interval);
  }, [status, type, pages, features, design, onCalculate, steps.length]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setCurrentStep(0);
  };

  const handleToggleFeature = (id: string) => {
    if (features.includes(id)) {
      setFeatures(features.filter((f) => f !== id));
    } else {
      setFeatures([...features, id]);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      {status === "idle" ? (
        <FadeUp>
          <form onSubmit={handleSubmit} className="bg-white border border-gray-100 shadow-2xl rounded-3xl p-6 md:p-10 space-y-8">
            {/* Step 1: Project Type */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-gold">
                <Laptop className="h-5 w-5" />
                <span className="text-xs font-bold uppercase tracking-wider">Step 1: Project Blueprint</span>
              </div>
              <h3 className="text-lg font-headline font-bold text-primary">What product type are we sizing?</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {PROJECT_TYPES.map((item) => (
                  <label
                    key={item.id}
                    className={`flex flex-col p-4 rounded-xl border text-left cursor-pointer transition-all duration-300 ${
                      type === item.id
                        ? "border-gold bg-gold/5 shadow-md shadow-gold/5"
                        : "border-gray-100 bg-white hover:border-gray-200"
                    }`}
                  >
                    <input
                      type="radio"
                      name="projectType"
                      value={item.id}
                      checked={type === item.id}
                      onChange={() => setType(item.id)}
                      className="sr-only"
                    />
                    <span className="font-bold text-sm text-primary">{item.label}</span>
                    <span className="text-[11px] text-gray-500 mt-1">{item.desc}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Step 2: Page count */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-gold">
                <Layout className="h-5 w-5" />
                <span className="text-xs font-bold uppercase tracking-wider">Step 2: Project Scale</span>
              </div>
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-headline font-bold text-primary">
                  {type === "seo" ? "Keywords/Campaigns Scope" : "Estimated screens / pages count?"}
                </h3>
                <span className="px-3 py-1 bg-gold/10 text-gold text-xs font-extrabold rounded-full">
                  {pages} {type === "seo" ? "Campaign Focuses" : "Pages / Screens"}
                </span>
              </div>
              <div className="space-y-2">
                <input
                  type="range"
                  min="2"
                  max="50"
                  value={pages}
                  onChange={(e) => setPages(parseInt(e.target.value))}
                  className="w-full h-1 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-gold focus:outline-none"
                />
                <div className="flex justify-between text-[10px] text-gray-400 font-mono">
                  <span>2 {type === "seo" ? "campaigns" : "pages"}</span>
                  <span>25 {type === "seo" ? "campaigns" : "pages"}</span>
                  <span>50 {type === "seo" ? "campaigns" : "pages"}</span>
                </div>
              </div>
            </div>

            {/* Step 3: Features */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-gold">
                <Sliders className="h-5 w-5" />
                <span className="text-xs font-bold uppercase tracking-wider">Step 3: Core Features</span>
              </div>
              <h3 className="text-lg font-headline font-bold text-primary">Select features required</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {FEATURES_LIST.map((item) => {
                  const isChecked = features.includes(item.id);
                  return (
                    <label
                      key={item.id}
                      onClick={() => handleToggleFeature(item.id)}
                      className={`flex items-start gap-3 p-4 rounded-xl border text-left cursor-pointer transition-all duration-300 ${
                        isChecked
                          ? "border-gold bg-gold/5"
                          : "border-gray-100 bg-white hover:border-gray-200"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        readOnly
                        className="rounded border-gray-300 text-gold focus:ring-gold h-4 w-4 mt-0.5"
                      />
                      <div className="flex flex-col">
                        <span className="font-bold text-sm text-primary">{item.label}</span>
                        <span className="text-[11px] text-gray-500 mt-1">{item.desc}</span>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Design Tier */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-gold">
                <Layers className="h-5 w-5" />
                <span className="text-xs font-bold uppercase tracking-wider">Step 4: Design Identity</span>
              </div>
              <h3 className="text-lg font-headline font-bold text-primary">Visual Polish & Dwell-Time Interaction</h3>
              <div className="grid grid-cols-1 gap-3">
                {DESIGN_TIERS.map((tier) => (
                  <label
                    key={tier.id}
                    className={`flex items-center gap-4 p-4 rounded-xl border text-left cursor-pointer transition-all duration-300 ${
                      design === tier.id
                        ? "border-gold bg-gold/5"
                        : "border-gray-100 bg-white hover:border-gray-200"
                    }`}
                  >
                    <input
                      type="radio"
                      name="designTier"
                      value={tier.id}
                      checked={design === tier.id}
                      onChange={() => setDesign(tier.id)}
                      className="rounded-full border-gray-300 text-gold focus:ring-gold h-4 w-4"
                    />
                    <div className="flex-grow">
                      <span className="font-bold text-sm text-primary block">{tier.label}</span>
                      <span className="text-[11px] text-gray-500 mt-0.5">{tier.desc}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4 border-t border-gray-50 flex justify-end">
              <Button type="submit" variant="gold" size="lg" className="w-full md:w-auto">
                Estimate Project Cost & Timeline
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
            <h3 className="text-xl font-headline font-extrabold text-primary">Sizing Solution Cost</h3>
            <p className="text-xs font-semibold uppercase tracking-wider text-gold">Phase 1: Pricing Assessment Matrix</p>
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
