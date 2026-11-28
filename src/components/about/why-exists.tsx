"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/sectionHeader";
import FadeUp from "@/animations/fadeUp";
import { Cpu, Rocket, Shield } from "lucide-react";

export default function WhyExists() {
  return (
    <section className="py-24 bg-white relative overflow-hidden border-t border-gray-150 z-10" id="why-exists">
      {/* Soft gradient background blob */}
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-gold/3 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          
          {/* Left Column: Heading */}
          <div className="lg:col-span-5 space-y-6">
            <FadeUp delay={0.05}>
              <span className="text-xs font-bold text-gold uppercase tracking-[0.2em] block mb-2">Our Philosophy</span>
              <h2 className="text-3xl sm:text-4xl md:text-[2.6rem] font-headline font-black text-primary leading-tight">
                More Than An Agency.<br />
                <span className="text-gold">Built To Create Technology.</span>
              </h2>
            </FadeUp>
            
            <FadeUp delay={0.1}>
              <div className="w-16 h-1 bg-gold/30 rounded-full" />
            </FadeUp>
          </div>

          {/* Right Column: Narrative Copy */}
          <div className="lg:col-span-7 space-y-8 text-sm md:text-base text-text-muted leading-relaxed font-medium">
            <FadeUp delay={0.12}>
              <p>
                CodeKap was not founded to be just another design studio building basic online pages. We are a software engineering and digital transformation company. We bridge the gap between creative startup speed and enterprise-grade reliability.
              </p>
            </FadeUp>

            <FadeUp delay={0.15}>
              <p>
                We believe that modern businesses do not need simple brochures; they need **digital engines**. We build scalable SaaS platforms, automated WhatsApp CRM gateways, School LMS databases, and secure community management mobile apps.
              </p>
            </FadeUp>

            {/* Quick value cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-gray-50">
              <FadeUp delay={0.18}>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-gold/15 text-gold rounded-lg mt-0.5">
                    <Cpu className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-bold text-primary block text-xs uppercase tracking-wider mb-1">Product-First Mindset</span>
                    <span className="text-xs text-text-muted leading-normal block">We design systems prepared for scale, modular structures, and high traffic capacity.</span>
                  </div>
                </div>
              </FadeUp>

              <FadeUp delay={0.2}>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-gold/15 text-gold rounded-lg mt-0.5">
                    <Shield className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-bold text-primary block text-xs uppercase tracking-wider mb-1">DPIIT & ISO Compliance</span>
                    <span className="text-xs text-text-muted leading-normal block">Backed by Government startup credentials and accredited quality-controlled lifecycles.</span>
                  </div>
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
