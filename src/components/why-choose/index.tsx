"use client";

import React, { useRef, useState } from "react";
import { Rocket, Brain, Zap, Shield, Layers, HelpCircle, MessagesSquare } from "lucide-react";
import FadeUp from "@/animations/fadeUp";
import SectionHeader from "@/components/ui/sectionHeader";

export default function WhyChooseUs() {
  const points = [
    {
      title: "Business First Approach",
      description: "We align software architectures with commercial KPIs, conversion rates, and corporate positioning to ensure technology drives growth.",
      icon: Rocket
    },
    {
      title: "AI Powered Development",
      description: "We integrate custom LLM connectors, automated agent scripts, and WhatsApp workflow integrations to reduce operational overhead.",
      icon: Brain
    },
    {
      title: "Fast Delivery",
      description: "Our agile sprint cycles reduce time-to-market by up to 40%. We ship modular, production-ready deliverables weekly.",
      icon: Zap
    },
    {
      title: "Enterprise Security",
      description: "We implement rigorous database access levels, secure API authentication protocols, and edge firewalls to keep customer data safe.",
      icon: Shield
    },
    {
      title: "Scalable Architecture",
      description: "We write clean, modular Next.js and backend microservice environments configured to handle high concurrency with low latency.",
      icon: Layers
    },
    {
      title: "Lifetime Technical Support",
      description: "24/7 post-launch maintenance, hosting health checks, secure backups, and direct Slack support channels to guarantee operational uptime.",
      icon: MessagesSquare
    }
  ];

  return (
    <section className="py-24 bg-white relative z-10" id="about">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          subtitle="Why CodeKap"
          title="Why Businesses Choose CodeKap"
          description="We combine the rapid engineering pace of a startup with the SLA compliance of an enterprise-grade corporate firm."
          className="mb-20"
        />

        {/* Linear.app-inspired border grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-gray-100 rounded-2xl overflow-hidden shadow-sm">
          {points.map((point, idx) => (
            <FadeUp key={point.title} delay={idx * 0.05}>
              <GridCell point={point} />
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

// Subcomponent for tracking local cursor spotlight
function GridCell({ point }: { point: { title: string; description: string; icon: React.ComponentType<any> } }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const IconComp = point.icon;

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      className="p-8 md:p-10 border-r border-b border-gray-100 bg-white relative overflow-hidden group select-none transition-colors duration-500 h-full flex flex-col justify-start"
    >
      {/* Spotlight backdrop glow */}
      <div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(250px circle at ${coords.x}px ${coords.y}px, rgba(212, 175, 55, 0.06), transparent 70%)`,
        }}
      />

      <div className="w-12 h-12 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center mb-6 shadow-sm group-hover:bg-gold/10 group-hover:border-gold/20 transition-all duration-500">
        <IconComp className="h-5.5 w-5.5 text-gold group-hover:scale-110 transition-transform duration-500" />
      </div>

      <h4 className="text-lg font-headline font-extrabold text-primary mb-3 group-hover:text-gold transition-colors duration-500">
        {point.title}
      </h4>
      
      <p className="text-xs text-text-muted leading-relaxed">
        {point.description}
      </p>
    </div>
  );
}
