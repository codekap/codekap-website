"use client";

import React from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import SectionHeader from "@/components/ui/sectionHeader";
import { Card } from "@/components/ui/card";
import FadeUp from "@/animations/fadeUp";

export const MEDIA_PUBLICATIONS = [
  {
    name: "Indian Prime Bulletin",
    logoStyle: "font-serif text-base tracking-tight font-black text-primary uppercase",
    url: "http://indianprimebulletin.com/2025/07/26/codekap-unleashed-the-new-age-digital-innovation-powerhouse-ready-to-disrupt-dominate/",
    teaser: "CodeKap Unleashed: The new age digital innovation powerhouse ready to disrupt & dominate.",
    date: "July 26, 2025"
  },
  {
    name: "ESHN News",
    logoStyle: "font-sans text-base font-black text-primary tracking-widest uppercase",
    url: "http://eshnnews.com/2025/07/26/codekap-unleashed-the-new-age-digital-innovation-powerhouse-ready-to-disrupt-dominate/",
    teaser: "Highlighting CodeKap's startup scaling architectures, engineering execution, and SaaS product portfolio.",
    date: "July 26, 2025"
  },
  {
    name: "Hindustan Business Times",
    logoStyle: "font-serif text-base tracking-wider font-extrabold text-primary uppercase border-b border-primary/20 pb-0.5",
    url: "https://hindustanbusinesstimes.com/2025/07/26/codekap-unleashed-the-new-age-digital-innovation-powerhouse-ready-to-disrupt-dominate/",
    teaser: "A deep dive into CodeKap's operations in Zirakpur and Munger, redefining software agency operations.",
    date: "July 26, 2025"
  },
  {
    name: "Prime Time Alert",
    logoStyle: "font-sans text-base font-extrabold text-primary border-y border-primary/40 px-1 py-0.5 uppercase",
    url: "https://primetimealert.com/2025/07/26/codekap-unleashed-the-new-age-digital-innovation-powerhouse-ready-to-disrupt-dominate/",
    teaser: "CodeKap emerges as a key player in B2B SaaS developments, custom ERP/CRM architectures.",
    date: "July 26, 2025"
  },
  {
    name: "Hindustan Insider",
    logoStyle: "font-serif italic text-base font-black text-primary uppercase",
    url: "https://hindustaninsider.in/2025/07/26/codekap-unleashed-the-new-age-digital-innovation-powerhouse-ready-to-disrupt-dominate/",
    teaser: "How CodeKap combines custom technology services with scalable startup product growth.",
    date: "July 26, 2025"
  }
];

export default function PressMentions({ showHeader = true }: { showHeader?: boolean }) {
  return (
    <section className="py-24 bg-white relative z-10 border-t border-gray-100" id="press">
      <div className="max-w-7xl mx-auto px-6">
        
        {showHeader && (
          <SectionHeader
            subtitle="Media Coverage"
            title="Featured In Leading Publications"
            description="CodeKap has been featured across multiple digital news and business publications highlighting our software innovations."
            className="mb-16"
          />
        )}

        {/* Newspaper Style Column Layout */}
        <div className="max-w-6xl mx-auto border-t-4 border-b-4 border-primary/95 py-12 px-4 md:px-8 bg-gray-50/30">
          
          {/* Newspaper Header Masthead */}
          <div className="text-center space-y-3 pb-8 border-b border-primary/20 mb-10 select-none">
            <span className="text-[10px] font-bold text-gold uppercase tracking-[0.3em] block">National Media Syndicate</span>
            <h3 className="font-serif font-black text-3xl sm:text-4xl md:text-5xl text-primary uppercase tracking-tighter">
              The Digital Chronicle
            </h3>
            <div className="flex justify-between items-center text-[9px] font-bold text-gray-400 uppercase tracking-widest pt-2 border-t border-gray-150">
              <span>No. 170425</span>
              <span className="hidden sm:inline">CodeKap Corporate Coverage Special</span>
              <span>Est. 2025</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MEDIA_PUBLICATIONS.map((pub, idx) => (
              <FadeUp key={pub.name} delay={idx * 0.05}>
                <div className="h-full flex flex-col justify-between p-6 bg-white border border-gray-150 hover:border-gold/30 hover:shadow-xl transition-all duration-300 relative group">
                  <div className="space-y-4">
                    {/* Newspaper masthead segment */}
                    <div className="flex justify-between items-center text-[9px] font-bold text-gray-400 border-b border-gray-100 pb-3">
                      <span>PRESS ROOM</span>
                      <span>{pub.date}</span>
                    </div>

                    <div className="h-10 flex items-center">
                      <span className={pub.logoStyle}>{pub.name}</span>
                    </div>
                    
                    <p className="font-serif text-xs leading-relaxed text-text-muted">
                      "{pub.teaser}"
                    </p>
                  </div>

                  <div className="pt-6 mt-4 border-t border-gray-100 flex items-center justify-between">
                    <a
                      href={pub.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[10px] font-bold text-gold hover:text-primary uppercase tracking-wider transition-colors duration-300"
                    >
                      Read Full Article
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    
                    <Sparkles className="h-3 w-3 text-gold/30" />
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
