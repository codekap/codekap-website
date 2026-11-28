"use client";

import React from "react";
import { Star, CheckCircle2 } from "lucide-react";
import SectionHeader from "@/components/ui/sectionHeader";
import { Card } from "@/components/ui/card";
import FadeUp from "@/animations/fadeUp";
import { testimonials } from "@/content/testimonials";
import { companyDetails } from "@/content/company";

export default function Testimonials() {
  const trustIndicators = [
    { label: `ISO ${companyDetails.iso.split("/")[0] || "9001:2015"}`, desc: "Quality Management Certified" },
    { label: "MSME Registered", desc: "Govt. of India Accredited" },
    { label: companyDetails.dpiit, desc: "DPIIT Startup India Recognized" }
  ];

  const isGoogleApiConfigured = false; // Set to true only if places API is hooked up with key

  return (
    <section className="py-24 bg-white relative z-10 overflow-hidden" id="reviews">
      {/* Ambient background particles */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-gold/3 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-85 h-85 bg-primary/2 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          subtitle="Client Feedback"
          title="Verified Google Reviews"
          description="Read authentic client feedback about our custom software systems, websites, app delivery, and digital marketing outcomes."
          className="mb-16"
        />

        <div className="max-w-6xl mx-auto space-y-12">
          
          {/* Google Profile Header Dashboard */}
          <FadeUp>
            <div className="bg-gray-50 border border-gray-100 rounded-[2rem] p-8 shadow-sm flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/3 rounded-full blur-3xl pointer-events-none" />

              {/* Ratings block */}
              <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
                <div className="h-16 w-16 bg-white rounded-2xl border border-gray-100 flex items-center justify-center shadow-sm select-none">
                  {/* Google Logo representation */}
                  <span className="text-2xl font-black font-headline tracking-tighter">
                    <span className="text-[#4285F4]">G</span>
                    <span className="text-[#EA4335]">o</span>
                    <span className="text-[#FBBC05]">o</span>
                    <span className="text-[#4285F4]">g</span>
                    <span className="text-[#34A853]">l</span>
                    <span className="text-[#EA4335]">e</span>
                  </span>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 justify-center sm:justify-start">
                    <span className="text-4xl font-headline font-black text-primary">5.0</span>
                    <span className="text-sm font-bold text-gray-400">Rating</span>
                  </div>
                  <div className="flex items-center gap-1 mt-1 justify-center sm:justify-start">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                    ))}
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.15em] font-extrabold text-primary mt-2">
                    Verified Google Business Profile
                  </p>
                </div>
              </div>

              {/* Reviews count and Write Review CTA */}
              <div className="flex flex-col items-center md:items-end gap-3 shrink-0">
                <span className="text-xs font-bold text-text-muted">Organic client reviews & feedback</span>
                <div className="flex gap-3">
                  <a
                    href="https://www.google.com/search?q=CodeKap" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-primary font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-sm"
                  >
                    View Business Profile
                  </a>
                  <a 
                    href="https://www.google.com/search?q=CodeKap#lrd=0x0:0x0,3"
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-gold hover:bg-gold/90 text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-md shadow-gold/15"
                  >
                    Write a Review
                  </a>
                </div>
              </div>
            </div>
          </FadeUp>

          {/* Fallback View / Live reviews grid check */}
          {!isGoogleApiConfigured ? (
            <FadeUp>
              <div className="bg-gray-50 border border-gray-100 rounded-3xl p-10 shadow-sm text-center max-w-2xl mx-auto space-y-6">
                <div className="space-y-2">
                  <h4 className="text-lg font-headline font-extrabold text-primary">Read Our Verified Reviews Directly on Google</h4>
                  <p className="text-xs text-text-muted max-w-md mx-auto leading-relaxed">
                    To maintain absolute data integrity, we route our clients directly to Google Maps to submit and read reviews. Click below to inspect our verified client logs on our official Google Business Listing.
                  </p>
                </div>
                <div>
                  <a
                    href="https://www.google.com/search?q=CodeKap"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-primary hover:bg-primary/95 text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-md"
                  >
                    View Reviews on Google Maps
                  </a>
                </div>
              </div>
            </FadeUp>
          ) : (
            /* Grid of Reviews */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((rev, idx) => (
                <FadeUp key={rev.name} delay={idx * 0.05}>
                  <Card variant="spotlight" className="p-6 border border-gray-150 bg-white h-full flex flex-col justify-between hover:shadow-lg transition-all duration-300">
                    <div className="space-y-4">
                      {/* Header */}
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-full bg-gold/10 text-gold flex items-center justify-center text-xs font-headline select-none">
                            {rev.name.charAt(0)}
                          </div>
                          <div>
                            <h4 className="text-xs font-headline font-black text-primary leading-tight">{rev.name}</h4>
                            <span className="text-[9px] text-gray-400 block font-medium mt-0.5">{rev.role}, {rev.company}</span>
                          </div>
                        </div>
                        
                        {/* Verified Badge */}
                        <span className="text-[8px] bg-emerald-50 text-emerald-600 font-extrabold px-2 py-0.5 rounded-full select-none">
                          Google Verified
                        </span>
                      </div>

                      {/* Star Rating and Date */}
                      <div className="flex items-center gap-2">
                        <div className="flex gap-0.5">
                          {[...Array(rev.rating)].map((_, i) => (
                            <Star key={i} className="h-3 w-3 fill-gold text-gold" />
                          ))}
                        </div>
                        <span className="text-[9px] text-gray-400 font-semibold">{rev.date}</span>
                      </div>

                      {/* Text */}
                      <p className="text-xs text-text-muted leading-relaxed font-medium">
                        "{rev.quote}"
                      </p>
                    </div>

                    {/* Read More link */}
                    <div className="pt-4 mt-6 border-t border-gray-50 flex justify-between items-center text-[9px] font-bold text-gray-400">
                      <span className="flex items-center gap-1">
                        <span className="text-gold">★</span> Google Maps Review
                      </span>
                      <a href="https://www.google.com/search?q=CodeKap" target="_blank" rel="noopener noreferrer" className="hover:text-gold uppercase tracking-wider font-extrabold transition-colors">
                        Read Full Review
                      </a>
                    </div>
                  </Card>
                </FadeUp>
              ))}
            </div>
          )}

          {/* Core Trust Badges */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-gray-100">
            {trustIndicators.map((item, idx) => (
              <FadeUp key={idx} delay={0.06 * idx}>
                <div className="flex items-center gap-3.5 p-4 rounded-xl bg-gray-50 border border-gray-100">
                  <div className="p-1.5 bg-gold/15 text-gold rounded-full shrink-0">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="font-bold text-xs text-primary block">{item.label}</span>
                    <span className="text-[10px] text-text-muted mt-0.5 block">{item.desc}</span>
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
