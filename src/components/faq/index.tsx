"use client";

import React from "react";
import FadeUp from "@/animations/fadeUp";
import SectionHeader from "@/components/ui/sectionHeader";
import Accordion from "@/components/ui/accordion";
import { faqs } from "@/content/faq";

export default function FAQ() {
  return (
    <section className="py-24 bg-gray-50 border-y border-gray-100 relative z-10" id="faq">
      <div className="absolute inset-0 bg-gold/1 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <SectionHeader
          subtitle="Support FAQ"
          title="Frequently Asked Technical Questions"
          description="Have questions about our development pricing, timelines, support SLAs, or design lifecycle? Find quick answers below."
          className="mb-16"
        />

        <FadeUp delay={0.2}>
          <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-3xl border border-gray-100 shadow-xl shadow-gray-100/50">
            <Accordion items={faqs} />
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
