"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import SectionHeader from "@/components/ui/sectionHeader";

export default function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress of the timeline section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 70%", "end 60%"],
  });

  // Smooth out the scale mapping
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 25,
    restDelta: 0.001
  });

  const steps = [
    {
      num: "01",
      title: "Discovery & Audit",
      description: "We deep dive into your business requirements, conduct technical audits of your existing infrastructure, and clarify your digital product objectives."
    },
    {
      num: "02",
      title: "Architecture & Strategy",
      description: "We map out database schemas, API architecture integrations, choose the optimized cloud stack, and draft the weekly sprint milestone schedules."
    },
    {
      num: "03",
      title: "High-Fidelity Design",
      description: "Our designers craft bespoke UX/UI wireframes, paired typography layouts, and build out complete interactive Figma design systems."
    },
    {
      num: "04",
      title: "Agile Development",
      description: "Our engineering team translates approved designs into clean, modular, and optimized React/Next.js/Flutter code using weekly sprint cycles."
    },
    {
      num: "05",
      title: "QA & Hardening",
      description: "We conduct end-to-end automated unit testing, SSL checks, cross-device responsiveness checks, and page loading speed optimizations."
    },
    {
      num: "06",
      title: "Production Launch",
      description: "We configure production servers, handle SSL certification, configure CDN caching (Cloudflare), and push your application live to the world."
    },
    {
      num: "07",
      title: "Maintenance Retainer",
      description: "Continuous database backing, SLA uptime monitoring, regular framework updates, and instant support channels to ensure scaling confidence."
    }
  ];

  return (
    <section className="py-24 bg-gray-50 border-y border-gray-100 relative" id="process">
      {/* Background radial gold aura */}
      <div className="absolute inset-0 bg-gold/1 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <SectionHeader
          subtitle="Our Methodology"
          title="Engineered Step-by-Step for Execution Success"
          description="How we move from early strategy to production launch while maintaining complete milestone transparency."
          className="mb-24"
        />

        {/* Timeline Path container */}
        <div ref={containerRef} className="relative max-w-4xl mx-auto">
          
          {/* Static gray timeline line track */}
          <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-[1px] bg-gray-200/80 -translate-x-1/2" />

          {/* Dynamic glowing gold timeline overlay */}
          <motion.div
            style={{ scaleY, originY: 0 }}
            className="absolute left-4 md:left-1/2 top-2 bottom-2 w-[1.5px] bg-gradient-to-b from-gold via-gold-light to-gold -translate-x-1/2 shadow-[0_0_8px_rgba(212,175,55,0.4)]"
          />

          <div className="space-y-16">
            {steps.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div key={step.num} className="relative flex flex-col md:flex-row items-start md:justify-between">
                  
                  {/* Left content block */}
                  <div className={`w-full md:w-[44%] pl-12 md:pl-0 ${isEven ? "md:text-right md:order-1" : "md:order-3"}`}>
                    {isEven && (
                      <div className="hidden md:block">
                        <motion.span
                          initial={{ opacity: 0.25, scale: 0.95 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: false, margin: "-120px" }}
                          className="text-4xl font-headline font-extrabold text-gold mb-2 block tracking-wider"
                        >
                          {step.num}
                        </motion.span>
                        <h4 className="text-xl font-headline font-extrabold text-primary mb-2.5">{step.title}</h4>
                        <p className="text-xs text-text-muted leading-relaxed max-w-md ml-auto">{step.description}</p>
                      </div>
                    )}
                    {!isEven && (
                      <div className="md:hidden">
                        <motion.span
                          initial={{ opacity: 0.25, scale: 0.95 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: false, margin: "-120px" }}
                          className="text-3xl font-headline font-extrabold text-gold mb-1.5 block tracking-wider"
                        >
                          {step.num}
                        </motion.span>
                        <h4 className="text-lg font-headline font-bold text-primary mb-2">{step.title}</h4>
                        <p className="text-xs text-text-muted leading-relaxed">{step.description}</p>
                      </div>
                    )}
                  </div>

                  {/* Bullet center dot with glowing viewport enter */}
                  <div className="absolute left-4 md:left-1/2 top-2 -translate-x-1/2 z-20 md:order-2">
                    <motion.div
                      initial={{ scale: 0.8, borderColor: "rgba(229, 231, 235, 1)", boxShadow: "0 0 0px rgba(0,0,0,0)" }}
                      whileInView={{ scale: 1.15, borderColor: "#D4AF37", boxShadow: "0 0 15px rgba(212, 175, 55, 0.3)" }}
                      viewport={{ once: false, margin: "-120px" }}
                      transition={{ duration: 0.4 }}
                      className="h-8.5 w-8.5 rounded-full border bg-white flex items-center justify-center"
                    >
                      <div className="h-3.5 w-3.5 rounded-full bg-primary" />
                    </motion.div>
                  </div>

                  {/* Right content block */}
                  <div className={`w-full md:w-[44%] pl-12 md:pl-0 ${!isEven ? "md:text-left md:order-3" : "md:order-1"}`}>
                    {!isEven && (
                      <div className="hidden md:block">
                        <motion.span
                          initial={{ opacity: 0.25, scale: 0.95 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: false, margin: "-120px" }}
                          className="text-4xl font-headline font-extrabold text-gold mb-2 block tracking-wider"
                        >
                          {step.num}
                        </motion.span>
                        <h4 className="text-xl font-headline font-extrabold text-primary mb-2.5">{step.title}</h4>
                        <p className="text-xs text-text-muted leading-relaxed max-w-md">{step.description}</p>
                      </div>
                    )}
                    {isEven && (
                      <div className="md:hidden">
                        <motion.span
                          initial={{ opacity: 0.25, scale: 0.95 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: false, margin: "-120px" }}
                          className="text-3xl font-headline font-extrabold text-gold mb-1.5 block tracking-wider"
                        >
                          {step.num}
                        </motion.span>
                        <h4 className="text-lg font-headline font-bold text-primary mb-2">{step.title}</h4>
                        <p className="text-xs text-text-muted leading-relaxed">{step.description}</p>
                      </div>
                    )}
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
