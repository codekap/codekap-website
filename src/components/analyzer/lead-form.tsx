"use client";

import React, { useState } from "react";
import { User, Mail, Phone, Building, ArrowRight, Lock, Loader2, Globe } from "lucide-react";
import Button from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import FadeUp from "@/animations/fadeUp";

interface LeadFormProps {
  websiteUrl?: string;
  toolType: "analyzer" | "calculator" | "compare";
  onSubmitSuccess: (leadDetails: {
    name: string;
    email: string;
    phone: string;
    companyName: string;
    websiteUrl: string;
  }) => void;
}

export default function LeadForm({ websiteUrl = "", toolType, onSubmitSuccess }: LeadFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [inputUrl, setInputUrl] = useState(websiteUrl);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getTexts = () => {
    switch (toolType) {
      case "calculator":
        return {
          title: "Unlock Detailed Cost Report",
          desc: "Your baseline cost estimate is ready. Enter your business details below to unlock the itemized resource split, development roadmap, and tech stack specification.",
          cta: "Unlock Detailed Sizing Report"
        };
      case "compare":
        return {
          title: "Unlock Competitive Gap Analysis",
          desc: "Domain comparative scan is complete. Complete the form to reveal identified architectural gaps, organic keyword opportunities, and our recommendations to outrank them.",
          cta: "Reveal Competitive Intelligence"
        };
      case "analyzer":
      default:
        return {
          title: "Unlock Your AI Audit Report",
          desc: `Automated checks complete. Please fill in your business details below to generate and display the full diagnostic report for ${websiteUrl || inputUrl || "your website"}.`,
          cta: "Generate Detailed Audit Report"
        };
    }
  };

  const texts = getTexts();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalUrl = websiteUrl || inputUrl || "no-url-provided.com";
    if (!name || !email || !finalUrl) {
      setError("Please fill in all required fields.");
      return;
    }
    setLoading(true);
    setError("");

    try {
      // Send lead to route handler
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          companyName: company,
          websiteUrl: finalUrl
        })
      });

      if (!res.ok) {
        throw new Error("Failed to submit lead data.");
      }

      onSubmitSuccess({
        name,
        email,
        phone,
        companyName: company,
        websiteUrl: finalUrl
      });
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <FadeUp>
        <Card variant="spotlight" className="p-8 md:p-10 border border-gray-100 shadow-2xl">
          <div className="text-center mb-8">
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-gold mb-2 block">Secure Report Access</span>
            <h3 className="text-xl md:text-2xl font-headline font-extrabold text-primary">{texts.title}</h3>
            <p className="text-xs text-text-muted mt-2">
              {texts.desc}
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-xl border border-red-150 bg-red-50 text-xs font-semibold text-red-600">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name input */}
            <div className="space-y-1.5">
              <label htmlFor="name" className="text-[10px] font-bold uppercase tracking-wider text-primary">Full Name *</label>
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-150 bg-gray-50 focus-within:border-gold/50 focus-within:bg-white transition-all duration-300">
                <User className="h-4.5 w-4.5 text-gray-400 shrink-0" />
                <input
                  type="text"
                  id="name"
                  placeholder="e.g., Aman Kapoor"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full bg-transparent text-sm text-primary placeholder-gray-400 border-0 outline-none focus:ring-0"
                />
              </div>
            </div>

            {/* Email input */}
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-[10px] font-bold uppercase tracking-wider text-primary">Corporate Email *</label>
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-150 bg-gray-50 focus-within:border-gold/50 focus-within:bg-white transition-all duration-300">
                <Mail className="h-4.5 w-4.5 text-gray-400 shrink-0" />
                <input
                  type="email"
                  id="email"
                  placeholder="e.g., aman@codekap.in"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-transparent text-sm text-primary placeholder-gray-400 border-0 outline-none focus:ring-0"
                />
              </div>
            </div>

            {/* Phone input */}
            <div className="space-y-1.5">
              <label htmlFor="phone" className="text-[10px] font-bold uppercase tracking-wider text-primary">Phone Number</label>
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-150 bg-gray-50 focus-within:border-gold/50 focus-within:bg-white transition-all duration-300">
                <Phone className="h-4.5 w-4.5 text-gray-400 shrink-0" />
                <input
                  type="tel"
                  id="phone"
                  placeholder="e.g., +91 75288 35379"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-transparent text-sm text-primary placeholder-gray-400 border-0 outline-none focus:ring-0"
                />
              </div>
            </div>

            {/* Company input */}
            <div className="space-y-1.5">
              <label htmlFor="company" className="text-[10px] font-bold uppercase tracking-wider text-primary">Company Name</label>
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-150 bg-gray-50 focus-within:border-gold/50 focus-within:bg-white transition-all duration-300">
                <Building className="h-4.5 w-4.5 text-gray-400 shrink-0" />
                <input
                  type="text"
                  id="company"
                  placeholder="e.g., CodeKap Technologies"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full bg-transparent text-sm text-primary placeholder-gray-400 border-0 outline-none focus:ring-0"
                />
              </div>
            </div>

            {/* Conditionally show Website URL if websiteUrl prop is empty */}
            {!websiteUrl && (
              <div className="space-y-1.5">
                <label htmlFor="websiteUrl" className="text-[10px] font-bold uppercase tracking-wider text-primary">Your Website URL *</label>
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-150 bg-gray-50 focus-within:border-gold/50 focus-within:bg-white transition-all duration-300">
                  <Globe className="h-4.5 w-4.5 text-gray-400 shrink-0" />
                  <input
                    type="text"
                    id="websiteUrl"
                    placeholder="e.g., codekap.in"
                    value={inputUrl}
                    onChange={(e) => setInputUrl(e.target.value)}
                    required
                    className="w-full bg-transparent text-sm text-primary placeholder-gray-400 border-0 outline-none focus:ring-0"
                  />
                </div>
              </div>
            )}

            {/* Submit */}
            <Button
              type="submit"
              variant="gold"
              size="lg"
              disabled={loading}
              className="w-full mt-6"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating Report...
                </>
              ) : (
                <>
                  {texts.cta}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </form>

          {/* Security note */}
          <div className="mt-6 flex items-center justify-center gap-2 text-[10px] text-gray-400 border-t border-gray-50 pt-4">
            <Lock className="h-3.5 w-3.5" />
            <span>We secure your data and never share details with third parties.</span>
          </div>
        </Card>
      </FadeUp>
    </div>
  );
}
