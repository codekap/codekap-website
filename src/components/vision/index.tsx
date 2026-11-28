"use client";

import React from "react";
import { Compass, ShieldCheck, Zap } from "lucide-react";
import FadeUp from "@/animations/fadeUp";

export default function Vision() {
  const pillars = [
    {
      title: "Meticulous Engineering",
      desc: "We write strict, type-checked TypeScript code with modular folder architectures and high performance optimization.",
      icon: ShieldCheck,
    },
    {
      title: "Aesthetic Excellence",
      desc: "We build pixel-perfect user interfaces with micro-animations, glassmorphism overlays, and premium visual compositions.",
      icon: Compass,
    },
    {
      title: "Full Transparency",
      desc: "Get direct Slack access, Figma files, and weekly progress milestones. No freelancer coordination headaches.",
      icon: Zap,
    },
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden" id="vision">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold/1 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <FadeUp>
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-gold mb-3 block">Corporate Philosophy</span>
            <h2 className="text-3xl md:text-5xl font-headline font-extrabold text-primary leading-tight">
              Bridging the Gap Between Strategic Vision and Production Code
            </h2>
            <p className="text-sm md:text-base text-text-muted mt-4 leading-relaxed">
              At CodeKap, we believe technology should be an asset, not an overhead. We craft robust digital ecosystems that secure your conversions and streamline your operations.
            </p>
          </FadeUp>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <FadeUp key={p.title} delay={idx * 0.1}>
                <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100 flex flex-col items-center text-center hover:border-gold/20 hover:bg-white transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold mb-4">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h4 className="text-base font-headline font-extrabold text-primary mb-2">
                    {p.title}
                  </h4>
                  <p className="text-xs text-text-muted leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
