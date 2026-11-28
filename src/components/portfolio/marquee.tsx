"use client";

import React from "react";
import { Sparkles } from "lucide-react";

export default function ClientMarquee() {
  const clients = [
    "MSI Group of Institutes",
    "Munger Infotech",
    "Craaazy Monks",
    "Easy To Live",
    "Apki Cab",
    "AVS Canada",
    "OSBR Groups",
    "The Zenith",
    "Maya Garden Magnesia",
    "New Age Gaming",
    "VKings Solutions",
    "DPF Emission Centre",
    "+ Many More Businesses"
  ];

  // Repeat items for seamless scrolling
  const marqueeItems = [...clients, ...clients];

  return (
    <div className="w-full bg-primary border-y border-white/5 py-8 overflow-hidden relative z-10 select-none">
      {/* Side gradient overlays to fade the marquee edges */}
      <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-primary to-transparent z-20 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-primary to-transparent z-20 pointer-events-none" />

      <div className="flex items-center">
        <div className="flex gap-12 items-center animate-[marquee_25s_linear_infinite]">
          {marqueeItems.map((item, idx) => (
            <div key={idx} className="flex items-center gap-4 shrink-0">
              <span className="text-sm font-headline font-black text-white/95 tracking-wide">
                {item}
              </span>
              <Sparkles className="h-3.5 w-3.5 text-gold/60" />
            </div>
          ))}
        </div>
      </div>

      {/* Tailwind global keyframe injected directly via style tag for robust compilation */}
      <style jsx global>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
}
