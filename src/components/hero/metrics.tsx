"use client";

import React from "react";
import { motion } from "framer-motion";
import Counter from "@/components/ui/counter";
import { Card } from "@/components/ui/card";
import { Award, Briefcase, Zap, ShieldCheck } from "lucide-react";
import FadeUp from "@/animations/fadeUp";

export default function HeroMetrics() {
  const metrics = [
    {
      label: "Projects Delivered",
      value: 200,
      suffix: "+",
      icon: Briefcase,
      desc: "Live tech solutions"
    },
    {
      label: "Businesses Served",
      value: 50,
      suffix: "+",
      icon: Award,
      desc: "India & International"
    },
    {
      label: "Technologies Used",
      value: 40,
      suffix: "+",
      icon: Zap,
      desc: "Advanced frameworks"
    },
    {
      label: "Support Availability",
      value: 24,
      suffix: "/7",
      icon: ShieldCheck,
      desc: "Continuous SLAs"
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto w-full pt-16">
      {metrics.map((metric, idx) => {
        const IconComp = metric.icon;

        return (
          <FadeUp key={metric.label} delay={idx * 0.08}>
            <Card className="p-6 border border-gray-100 hover:border-gold/30 hover:shadow-xl transition-all duration-300 bg-white text-center flex flex-col items-center justify-between h-full group relative overflow-hidden">
              {/* Gold gradient blur circle */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-gold/5 rounded-full blur-xl group-hover:bg-gold/10 transition-all pointer-events-none" />

              <div className="w-10 h-10 rounded-xl bg-gold/10 text-gold flex items-center justify-center mb-4 group-hover:bg-gold group-hover:text-white transition-all duration-500">
                <IconComp className="h-5 w-5" />
              </div>

              <div>
                <p className="text-2xl md:text-3.5xl font-headline font-black text-primary mb-1">
                  {metric.label === "Support Availability" ? (
                    "24/7"
                  ) : (
                    <Counter value={metric.value} suffix={metric.suffix} />
                  )}
                </p>
                <h4 className="text-[10px] uppercase tracking-[0.15em] font-extrabold text-primary mb-1">
                  {metric.label}
                </h4>
                <p className="text-[9px] text-text-muted leading-tight">
                  {metric.desc}
                </p>
              </div>
            </Card>
          </FadeUp>
        );
      })}
    </div>
  );
}
