"use client";

import React from "react";
import SectionHeader from "@/components/ui/sectionHeader";
import { Card } from "@/components/ui/card";
import FadeUp from "@/animations/fadeUp";
import { Clock, Play, ShieldAlert, Sparkles, CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/button";
import Link from "next/link";

export default function KairoAnnouncementSection() {
  const confirmedFeatures = [
    { title: "Focus Blocks Timer", desc: "Minimalist flow timers designed to facilitate distraction-free coding/design sprints." },
    { title: "Zero-Friction Tasks", desc: "Local-first keyboard-driven task listing with no administrative overhead." },
    { title: "Team Focus Status Sync", desc: "Lightweight status syncing to communicate deep-work availability to active Slack/Discord teams." },
    { title: "Local-First SQLite Sync", desc: "Local-first SQLite storage designed to sync focus metrics once network connections resume." }
  ];

  return (
    <section className="py-24 bg-white border-t border-gray-100 relative z-10 overflow-hidden" id="kairo-project">
      {/* Background glowing effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/3 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <SectionHeader
          subtitle="Proprietary Product Announcement"
          title="Kairo: The Focus Sync Companion"
          description="CodeKap's upcoming productivity platform designed for builders, remote engineers, and creators who need distraction-free flow states."
          className="mb-16"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-6xl mx-auto">
          {/* Left Column: Product Announcement Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-xxs font-extrabold uppercase tracking-wider select-none">
              <Sparkles className="h-3 w-3" /> Proprietary Project
            </div>
            
            <h3 className="text-2xl md:text-3xl font-headline font-extrabold text-primary leading-tight">
              Eliminate Cognitive Drift. <br />
              <span className="text-gold">Stay in Your Flow.</span>
            </h3>

            <p className="text-sm text-text-muted leading-relaxed font-semibold">
              Kairo is a mobile-first task and focus companion built specifically to solve the challenge of context-switching. Traditional project tools are administrative overhead; Kairo is designed for keyboard-driven execution.
            </p>

            <div className="p-5 rounded-2xl bg-gray-50 border border-gray-100/80 space-y-2">
              <div className="text-xxs font-bold text-gold uppercase tracking-wider font-mono">Current Status</div>
              <p className="text-xs text-primary font-bold">
                Active Private Beta &amp; Internal User Testing
              </p>
              <div className="border-t border-gray-200/60 my-2 pt-2 text-xxs font-bold text-primary flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping inline-block shrink-0" />
                <span>Coming soon to Google Play &amp; Apple App Store</span>
              </div>
            </div>

            <div className="pt-2">
              <Link href="/contact?inquiry=kairo">
                <Button variant="gold" size="lg" className="w-full sm:w-auto font-bold uppercase tracking-wider text-xs">
                  Request Beta Access
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Column: Confirmed Features Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {confirmedFeatures.map((feat, idx) => (
              <FadeUp key={feat.title} delay={idx * 0.05}>
                <Card className="p-6 border border-gray-150/60 bg-white hover:border-gold/35 hover:shadow-md transition-all duration-300 h-full flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center text-gold">
                      <Clock className="h-5 w-5" />
                    </div>
                    <h4 className="text-sm font-bold text-primary font-headline">{feat.title}</h4>
                    <p className="text-xxs text-text-muted leading-relaxed font-medium">{feat.desc}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-gray-50 flex items-center gap-1.5 text-[9px] font-bold text-emerald-600 uppercase tracking-widest select-none">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Confirmed Feature
                  </div>
                </Card>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
