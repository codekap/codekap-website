"use client";

import React from "react";
import SectionHeader from "@/components/ui/sectionHeader";
import { Card } from "@/components/ui/card";
import FadeUp from "@/animations/fadeUp";
import { PhoneCall, CheckSquare, Calendar, MessageSquare, Bot, Route, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";
import Button from "@/components/ui/button";

export default function AiAutomation() {
  const capabilities = [
    {
      title: "AI Voice Calling Agents",
      desc: "Custom automated outbound lead qualification and instant inbound query responses.",
      icon: PhoneCall,
      tag: "Outbound & Inbound Voice"
    },
    {
      title: "Lead Qualification",
      desc: "Smart voice and chat screening to filter high-intent prospects before routing to teams.",
      icon: CheckSquare,
      tag: "Data Screening"
    },
    {
      title: "Appointment Booking",
      desc: "Conversational agents that sync directly with calendars to schedule slots without coordination delay.",
      icon: Calendar,
      tag: "Calendar Sync"
    },
    {
      title: "WhatsApp Automation",
      desc: "Trigger instant WhatsApp follow-ups, documents dispatch, and status alerts based on actions.",
      icon: MessageSquare,
      tag: "Customer Chat API"
    },
    {
      title: "FAQ & Support Assistants",
      desc: "24/7 intelligent answering desks to resolve common queries and generate CRM support tickets.",
      icon: Bot,
      tag: "24/7 Answering Desk"
    },
    {
      title: "Business Workflow Automation",
      desc: "Link databases, emails, and APIs to handle tedious pipeline operations with zero manual entry.",
      icon: Route,
      tag: "Data Orchestration"
    }
  ];

  return (
    <section className="py-24 bg-white relative z-10 overflow-hidden" id="ai-automation">
      {/* Visual background details */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-primary/2 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeUp>
            <span className="bg-gold/10 border border-gold/20 text-gold text-[10px] font-extrabold uppercase px-3 py-1 rounded-full inline-flex items-center gap-1.5 mb-3 select-none">
              <Sparkles className="h-3 w-3" /> Core Capabilities
            </span>
          </FadeUp>
          <SectionHeader
            subtitle="Intelligent Infrastructure"
            title="AI Automation & Intelligent Calling"
            description="CodeKap builds AI-powered automation systems, including AI voice/calling agents, conversational assistants, lead qualification workflows and business automation solutions."
            className="mb-0"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
          {capabilities.map((item, idx) => {
            const Icon = item.icon;
            return (
              <FadeUp key={item.title} delay={idx * 0.05}>
                <Card className="p-8 border border-gray-150 hover:border-gold/30 hover:shadow-xl transition-all duration-300 bg-white h-full flex flex-col justify-between group relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gold/2 rounded-full blur-2xl group-hover:bg-gold/5 transition-all duration-500 pointer-events-none" />
                  
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-primary text-white flex items-center justify-center shadow-md mb-6 group-hover:bg-gold transition-colors duration-300">
                      <Icon className="h-5.5 w-5.5 text-gold group-hover:text-white transition-colors" />
                    </div>
                    <span className="text-[9px] font-bold text-gold uppercase tracking-widest block mb-1">{item.tag}</span>
                    <h4 className="text-base font-headline font-extrabold text-primary mb-3">{item.title}</h4>
                    <p className="text-xs text-text-muted leading-relaxed mb-6">{item.desc}</p>
                  </div>

                  <div className="pt-4 border-t border-gray-50 flex items-center justify-between text-[10px] font-bold text-gray-400">
                    <span>Custom AI Solution</span>
                    <span className="text-primary group-hover:text-gold transition-colors">Built for client requirements</span>
                  </div>
                </Card>
              </FadeUp>
            );
          })}
        </div>

        {/* Global CTA */}
        <FadeUp delay={0.35}>
          <div className="text-center mt-12">
            <Link href="https://wa.me/917528835379" target="_blank" rel="noopener noreferrer">
              <Button variant="gold" size="lg" isMagnetic>
                Build an AI Solution <ArrowRight className="ml-2 h-4 w-4 inline" />
              </Button>
            </Link>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
