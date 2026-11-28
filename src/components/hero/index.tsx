"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, RefreshCw } from "lucide-react";
import Button from "@/components/ui/button";
import FadeUp from "@/animations/fadeUp";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; size: number; speed: number }[]>([]);

  useEffect(() => {
    // Generate subtle drifting particles
    const arr = Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 1.2 + 0.8,
      speed: Math.random() * 25 + 20
    }));
    setParticles(arr);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center pt-36 pb-20 overflow-hidden bg-white cursor-default select-none w-full"
    >
      {/* Background elements */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Soft Grid */}
        <div className="absolute inset-0 opacity-[0.025] bg-[linear-gradient(to_right,#d4af37_1px,transparent_1px),linear-gradient(to_bottom,#d4af37_1px,transparent_1px)] bg-[size:6rem_6rem]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,#ffffff_90%)]" />
        
        {/* Mouse follow spotlight glow */}
        <div
          className="absolute w-[350px] h-[350px] bg-gold/3 rounded-full blur-[80px] transition-all duration-500 ease-out"
          style={{
            left: mousePos.x - 175,
            top: mousePos.y - 175
          }}
        />

        {/* Floating dust particles */}
        {particles.map((p) => (
          <motion.div
            key={p.id}
            animate={{
              y: ["0vh", "-100vh"],
              opacity: [0, 0.2, 0]
            }}
            transition={{
              duration: p.speed,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{
              position: "absolute",
              left: `${p.x}%`,
              bottom: "-5%",
              width: p.size,
              height: p.size,
              backgroundColor: "#d4af37",
              borderRadius: "50%"
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full">
        {/* Left Column: Simple Typography & CTAs */}
        <div className="lg:col-span-6 space-y-6 text-center lg:text-left max-w-xl mx-auto lg:mx-0">
          <FadeUp delay={0.05}>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-[9px] font-extrabold text-gold uppercase tracking-[0.2em]">
              <Sparkles className="h-3 w-3" /> CODEKAP • SOFTWARE • AI • SAAS • DIGITAL TRANSFORMATION
            </span>
          </FadeUp>

          <FadeUp delay={0.1}>
            <h1 className="text-5xl sm:text-6xl md:text-7.5xl font-headline font-black text-primary leading-[1.05] tracking-tight">
              Your Vision.<br />
              <span className="text-gold">Our Code.</span>
            </h1>
          </FadeUp>

          <FadeUp delay={0.15}>
            <p className="text-sm md:text-base text-text-muted leading-relaxed font-medium">
              We build websites, mobile apps, AI solutions and custom software that help businesses grow.
            </p>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
              <Link href="/contact">
                <Button variant="gold" size="lg" isMagnetic>
                  Book Free Consultation
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/portfolio">
                <Button variant="outline" size="lg" isMagnetic>
                  View Portfolio
                </Button>
              </Link>
            </div>
          </FadeUp>
        </div>

        {/* Right Column: Live HTML/CSS Interactive Dashboard Terminal */}
        <div className="lg:col-span-6 flex items-center justify-center relative w-full">
          <FadeUp delay={0.2}>
            {/* Subtle Float Motion wrapper (Max 4px) */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-full max-w-[500px] z-10"
            >
              {/* Browser Terminal Frame */}
              <div className="w-full rounded-2xl border border-primary/20 bg-primary/95 shadow-2xl overflow-hidden flex flex-col font-mono text-[10px] md:text-xs">
                
                {/* 1. Browser Window Header */}
                <div className="flex items-center justify-between px-4 py-3 bg-primary border-b border-white/5 shrink-0">
                  {/* Traffic lights */}
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  </div>
                  {/* URL Bar */}
                  <div className="bg-white/5 text-[9px] font-bold text-white/50 px-6 py-1 rounded-md max-w-xs overflow-hidden text-ellipsis whitespace-nowrap flex items-center gap-1.5 border border-white/5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    https://dashboard.codekap.in/operations
                  </div>
                  {/* Refresh */}
                  <RefreshCw className="h-3 w-3 text-white/40 hover:text-white transition-colors" />
                </div>

                {/* 2. Operations Tabs */}
                <div className="grid grid-cols-3 text-center border-b border-white/5 text-[9px] font-headline font-bold uppercase tracking-wider text-white/50 bg-[#162030]/30 shrink-0">
                  <div className="py-2.5 border-r border-white/5 text-gold bg-primary/45 border-b border-gold flex items-center justify-center gap-1">
                    <span>&gt;_ AI Engine</span>
                  </div>
                  <div className="py-2.5 border-r border-white/5 flex items-center justify-center gap-1 hover:text-white transition-colors">
                    <span>Analytics</span>
                  </div>
                  <div className="py-2.5 flex items-center justify-center gap-1 hover:text-white transition-colors">
                    <span>App Live</span>
                  </div>
                </div>

                {/* 3. Console Logs content */}
                <div className="p-5 md:p-6 space-y-2.5 text-left text-[9px] md:text-[11px] leading-relaxed text-white/80 select-text overflow-y-auto">
                  <p className="text-gold font-bold flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold animate-ping shrink-0" />
                    • AI Agentic Pipeline Running...
                  </p>
                  <p className="text-white/45">[02:14:15] <span className="text-white/70">Accessing OpenAI GPT-4o inference model...</span></p>
                  <p className="text-white/45">[02:14:16] <span className="text-emerald-400">Context embedded using localized Vector Database.</span></p>
                  <p className="text-white/45">[02:14:18] <span className="text-white/70">Checking user inventory sync coordinates...</span></p>
                  <p className="text-white/45">[02:14:19] <span className="text-gold font-semibold">Trigger: Dispatched automated billing updates via WhatsApp Cloud API.</span></p>
                  <p className="text-white/45">[02:14:20] <span className="text-emerald-400">Status: Task reconciled successfully. System scale operational.</span></p>
                </div>
              </div>

              {/* 4. Updated Floating Trust Card */}
              <motion.div
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="absolute -bottom-8 right-3 sm:right-6 bg-primary/95 backdrop-blur-md border border-gold/30 rounded-2xl p-4 sm:p-5 shadow-2xl space-y-2.5 z-20 text-left min-w-[210px]"
              >
                <span className="text-[8px] font-bold text-gold uppercase tracking-[0.25em] block border-b border-white/10 pb-1">Verified Credentials</span>
                
                <div className="space-y-1.5 text-[10px] font-headline font-bold text-white/90">
                  <p className="flex items-center gap-2">
                    <span className="text-gold font-black">✔</span> 50+ Businesses Served
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="text-gold font-black">✔</span> Startup India Recognized
                  </p>
                  
                  {/* What We Build list section */}
                  <div className="pt-2 border-t border-white/5 space-y-1">
                    <span className="text-[7.5px] font-bold text-gold uppercase tracking-wider block mb-1">WHAT WE BUILD</span>
                    <p className="flex items-center gap-2 text-white/80">
                      <span className="text-gold">✓</span> Websites & Apps
                    </p>
                    <p className="flex items-center gap-2 text-white/80">
                      <span className="text-gold">✓</span> SaaS Products
                    </p>
                    <p className="flex items-center gap-2 text-white/80">
                      <span className="text-gold">✓</span> AI Solutions
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
