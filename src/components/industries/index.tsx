"use client";

import React from "react";
import { GraduationCap, Heart, Home, Hotel, ShoppingBag, Rocket, LayoutGrid } from "lucide-react";
import FadeUp from "@/animations/fadeUp";
import SectionHeader from "@/components/ui/sectionHeader";

export default function Industries() {
  const industries = [
    {
      name: "E-Commerce & Retail",
      desc: "Stripe-connected high-converting checkouts, automated invoice generation, and custom inventory databases.",
      icon: ShoppingBag,
    },
    {
      name: "Healthcare Systems",
      desc: "Secure, HIPAA-compliant patient management portals, encryption gateways, and scheduling utilities.",
      icon: Heart,
    },
    {
      name: "Real Estate & Housing",
      desc: "Premium real estate showcase engines, interactive maps, and complete corporate identity branding packages.",
      icon: Home,
    },
    {
      name: "Education & EduTech",
      desc: "Learning Management Systems, interactive quiz boards, and student tracking analytics dashboards.",
      icon: GraduationCap,
    },
    {
      name: "Hospitality & Booking",
      desc: "Automated booking workflows, custom calendars, customer portals, and SMS alerts integration.",
      icon: Hotel,
    },
    {
      name: "Startups & Scaleups",
      desc: "Fast-tracked MVP scoping, Next.js setups, serverless backend cloud configurations, and B2B marketing tech.",
      icon: Rocket,
    },
  ];

  return (
    <section className="py-24 bg-gray-50 border-y border-gray-100 relative" id="industries">
      <div className="absolute inset-0 bg-gold/1 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <SectionHeader
          subtitle="Domain Expertise"
          title="Custom Solutions Tailored for Dynamic Industries"
          description="We engineer bespoke backend APIs, mobile portals, and branding systems engineered to command market authority."
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {industries.map((ind, idx) => {
            const Icon = ind.icon;
            return (
              <FadeUp key={ind.name} delay={idx * 0.05}>
                <div className="p-8 rounded-2xl bg-white border border-gray-100 hover:border-gold/25 hover:shadow-lg transition-all duration-300 h-full flex flex-col justify-start">
                  <div className="w-12 h-12 rounded-xl bg-gold/5 border border-gold/10 flex items-center justify-center text-gold mb-6">
                    <Icon className="h-5.5 w-5.5" />
                  </div>
                  <h4 className="text-lg font-headline font-extrabold text-primary mb-3">
                    {ind.name}
                  </h4>
                  <p className="text-xs text-text-muted leading-relaxed">
                    {ind.desc}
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
