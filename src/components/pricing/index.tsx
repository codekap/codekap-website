"use client";

import React, { useState } from "react";
import { Check, Calendar, HelpCircle, ArrowRight, ShieldCheck, Cpu } from "lucide-react";
import FadeUp from "@/animations/fadeUp";
import SectionHeader from "@/components/ui/sectionHeader";
import Button from "@/components/ui/button";
import Tilt from "@/animations/tilt";

type PricingCategory = "websites" | "software" | "marketing";

export default function Pricing() {
  const [activeCategory, setActiveCategory] = useState<PricingCategory>("websites");

  const categories = [
    { id: "websites" as const, label: "Websites" },
    { id: "software" as const, label: "Software & SaaS" },
    { id: "marketing" as const, label: "Growth & Branding" }
  ];

  const packages = {
    websites: [
      {
        name: "Landing Page",
        tagline: "Single page layout designed for immediate lead capture.",
        price: "₹7,999 onwards",
        timeline: "3 - 5 Days",
        support: "1 Month Free Maintenance",
        features: [
          "Bespoke single-page scroll layout",
          "Fully responsive mobile & desktop UI",
          "Contact form & Lead capture integrations",
          "Social links & WhatsApp chat buttons",
          "Fast static page speed setup"
        ],
        isPopular: false
      },
      {
        name: "Business Website",
        tagline: "Sleek multi-page corporate website for establishing authority.",
        price: "₹14,999 onwards",
        timeline: "1 - 2 Weeks",
        support: "2 Months Free Support",
        features: [
          "Up to 5 custom pages layout",
          "Professional corporate design system",
          "Contact forms & Google Maps maps",
          "Detailed services catalog panels",
          "Technical SEO tag setup"
        ],
        isPopular: true
      },
      {
        name: "Premium Website",
        tagline: "High-end website with rich animations and interactive widgets.",
        price: "₹24,999 onwards",
        timeline: "2 - 3 Weeks",
        support: "3 Months Priority Support",
        features: [
          "Up to 10 custom pages layout",
          "Vibrant micro-animations & hovers",
          "Blog / Resource manual setup",
          "Custom interactive quote widgets",
          "Advanced performance audits"
        ],
        isPopular: false
      },
      {
        name: "E-Commerce",
        tagline: "Full online store with shopping cart and secure checkout.",
        price: "₹34,999 onwards",
        timeline: "3 - 4 Weeks",
        support: "3 Months Priority Support",
        features: [
          "Up to 15 dynamic pages",
          "Interactive shopping cart & catalog",
          "Stripe / Razorpay payments checkout",
          "Automated billing invoices PDF",
          "Admin product inventory panel"
        ],
        isPopular: false
      }
    ],
    software: [
      {
        name: "Android App",
        tagline: "High-performance native mobile apps on Google Play Store.",
        price: "₹49,999 onwards",
        timeline: "4 - 6 Weeks",
        support: "3 Months Priority Support",
        features: [
          "Native or Hybrid mobile layouts",
          "Custom user signup & profiles",
          "Push notifications config",
          "API & database integrations",
          "Play Store deployment assets"
        ],
        isPopular: true
      },
      {
        name: "Custom CRM",
        tagline: "Streamlined customer relationship management tailored to your sales flow.",
        price: "Custom Quote",
        timeline: "6 - 8 Weeks",
        support: "6 Months SLA Support",
        features: [
          "Custom lead attribution pipelines",
          "Sales automation & workflows",
          "Customer interaction history logs",
          "Real-time analytics dashboards"
        ],
        isPopular: false
      },
      {
        name: "Custom ERP",
        tagline: "Bespoke operations & inventory management systems.",
        price: "Custom Quote",
        timeline: "8 - 12 Weeks",
        support: "6 Months SLA Support",
        features: [
          "Real-time inventory stock grids",
          "Payroll & employee timesheets",
          "Financial accounting ledgers",
          "Supply procurement triggers"
        ],
        isPopular: false
      },
      {
        name: "Custom LMS",
        tagline: "Educational portal with class schedules and assessments.",
        price: "Custom Quote",
        timeline: "6 - 8 Weeks",
        support: "6 Months SLA Support",
        features: [
          "Course curriculum publisher",
          "Geo-fenced student attendance",
          "Grading rubrics & online tests",
          "Teacher payroll logs audits"
        ],
        isPopular: false
      },
      {
        name: "SaaS Platform",
        tagline: "Multi-tenant software subscription services with custom checkout.",
        price: "Custom Quote",
        timeline: "8 - 12 Weeks",
        support: "6 Months SLA Support",
        features: [
          "Multi-tenant database isolation",
          "Subscription checkout & Stripe checkout",
          "User roles & access policies",
          "SaaS metrics dashboard panels"
        ],
        isPopular: false
      }
    ],
    marketing: [
      {
        name: "Digital Marketing",
        tagline: "Dedicated campaigns focused on social branding and organic conversions.",
        price: "₹9,999/month onwards",
        timeline: "Ongoing Monthly",
        support: "Dedicated Marketing PM",
        features: [
          "Social media posting & creatives",
          "Technical SEO weekly checkups",
          "B2B organic lead funnel campaigns",
          "Monthly conversions metric audit"
        ],
        isPopular: true
      },
      {
        name: "Google Ads",
        tagline: "PPC campaigns designed for high buyer-intent keywords.",
        price: "Custom Quote",
        timeline: "1 Week Setup",
        support: "PPC Specialist SLA",
        features: [
          "Bid strategy research & CPC tuning",
          "Negative keywords list configuration",
          "Landing page layout audit",
          "Conversion tracking analytics setup"
        ],
        isPopular: false
      },
      {
        name: "Branding",
        tagline: "Visual brand identity guidelines to command market authority.",
        price: "Custom Quote",
        timeline: "2 Weeks Deliverable",
        support: "3 Structural Revisions",
        features: [
          "Premium custom logo designs",
          "Identity systems & fonts pairing",
          "Corporate profile deck layout",
          "Marketing collaterals & envelopes"
        ],
        isPopular: false
      }
    ]
  };

  return (
    <section className="py-24 bg-white relative z-10" id="pricing">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          subtitle="Investment Packages"
          title="Transparent Pricing Models Built for ROI"
          description="Bespoke engineering scopes and B2B growth packages designed to match your company's operational goals."
          className="mb-12"
        />

        {/* Pricing Category Tabs */}
        <FadeUp delay={0.1}>
          <div className="flex justify-center mb-16">
            <div className="inline-flex p-1.5 rounded-xl bg-gray-50 border border-gray-100 shadow-sm">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-5 py-2.5 rounded-lg text-xs md:text-sm font-bold transition-all duration-300 ${
                    activeCategory === cat.id
                      ? "bg-primary text-white shadow-md"
                      : "text-gray-500 hover:text-primary hover:bg-gray-100"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </FadeUp>

        {/* Pricing Cards Grid */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto justify-center`}>
          {packages[activeCategory].map((pkg, idx) => {
            return (
              <FadeUp key={pkg.name} delay={idx * 0.05} className="h-full">
                <Tilt maxRotate={4} className="h-full">
                  {pkg.isPopular ? (
                    /* Popular Card (Dark) */
                    <div className="rounded-[1.8rem] p-[1.5px] bg-gradient-to-b from-gold via-gold-light to-gold shadow-[0_0_50px_rgba(212,175,55,0.15)] h-full relative group">
                      <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold text-white text-[9px] font-extrabold uppercase tracking-widest px-4.5 py-1.5 rounded-full border border-gold shadow-md z-25">
                        Most Popular
                      </span>

                      <div className="rounded-[1.7rem] bg-primary p-8 md:p-10 h-full flex flex-col justify-between relative overflow-hidden text-white">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.05),transparent_60%)] pointer-events-none" />

                        <div>
                          <div className="border-b border-white/10 pb-6 mb-8">
                            <p className="text-xs font-extrabold uppercase tracking-wider text-gold">
                              {pkg.name}
                            </p>
                            <p className="text-[11px] mt-2 text-white/60 min-h-[32px]">
                              {pkg.tagline}
                            </p>
                            <div className="mt-6 flex items-baseline gap-1">
                              <span className="text-3xl font-headline font-extrabold text-gold">
                                {pkg.price.startsWith("₹") ? "" : ""}
                              </span>
                              <span className="text-2xl md:text-3.5xl font-headline font-extrabold tracking-tight text-white">
                                {pkg.price}
                              </span>
                            </div>
                            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-white/5 pt-4 text-[9px] text-white/50">
                              <div>
                                <span className="uppercase block font-semibold text-[8px] text-gold/80">Timeline</span>
                                <span className="font-bold text-white flex items-center gap-1 mt-0.5"><Calendar className="h-3 w-3" /> {pkg.timeline}</span>
                              </div>
                              <div>
                                <span className="uppercase block font-semibold text-[8px] text-gold/80">Support</span>
                                <span className="font-bold text-white flex items-center gap-1 mt-0.5"><ShieldCheck className="h-3 w-3" /> {pkg.support}</span>
                              </div>
                            </div>
                          </div>

                          <ul className="space-y-3.5 mb-10 text-white/95">
                            {pkg.features.map((feature) => (
                              <li key={feature} className="flex items-start gap-3">
                                <Check className="h-4 w-4 shrink-0 mt-0.5 text-gold" />
                                <span className="text-xs text-white/80">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <Button
                          variant="gold"
                          size="md"
                          isMagnetic
                          className="w-full mt-auto"
                          onClick={() => window.location.href = `/contact?package=${pkg.name.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                          Enquire Now
                        </Button>
                      </div>
                    </div>
                  ) : (
                    /* Standard Card (Light) */
                    <div className="rounded-[1.8rem] bg-white border border-gray-100 p-8 md:p-10 h-full flex flex-col justify-between shadow-lg shadow-gray-150/50 hover:border-gold/20 transition-all duration-300 relative overflow-hidden group">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(212,175,55,0.02),transparent_50%)] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                      <div>
                        <div className="border-b border-gray-100 pb-6 mb-8 text-primary">
                          <p className="text-xs font-extrabold uppercase tracking-wider text-gold">
                            {pkg.name}
                          </p>
                          <p className="text-[11px] mt-2 text-text-muted min-h-[32px]">
                            {pkg.tagline}
                          </p>
                          <div className="mt-6 flex items-baseline gap-1">
                            <span className="text-2xl md:text-3.5xl font-headline font-extrabold tracking-tight text-primary">
                              {pkg.price}
                            </span>
                          </div>
                          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-gray-100 pt-4 text-[9px] text-text-muted/80">
                            <div>
                              <span className="uppercase block font-semibold text-[8px] text-gold">Timeline</span>
                              <span className="font-bold text-primary flex items-center gap-1 mt-0.5"><Calendar className="h-3 w-3" /> {pkg.timeline}</span>
                            </div>
                            <div>
                              <span className="uppercase block font-semibold text-[8px] text-gold">Support</span>
                              <span className="font-bold text-primary flex items-center gap-1 mt-0.5"><ShieldCheck className="h-3 w-3" /> {pkg.support}</span>
                            </div>
                          </div>
                        </div>

                        <ul className="space-y-3.5 mb-10 text-primary">
                          {pkg.features.map((feature) => (
                            <li key={feature} className="flex items-start gap-3">
                              <Check className="h-4 w-4 shrink-0 mt-0.5 text-gold" />
                              <span className="text-xs text-text-muted">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Button
                        variant="outline"
                        size="md"
                        isMagnetic
                        className="w-full mt-auto"
                        onClick={() => window.location.href = `/contact?package=${pkg.name.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        Enquire Now
                      </Button>
                    </div>
                  )}
                </Tilt>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
