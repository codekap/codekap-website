"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, useMotionValue, useMotionTemplate } from "framer-motion";
import { Send, CheckCircle2, ArrowRight } from "lucide-react";
import Button from "@/components/ui/button";
import { contactDetails } from "@/content/contact";

export default function CTA() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const ctaRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ctaRef.current) return;
    const { left, top } = ctaRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);

    // Simulate API lead storage
    await new Promise((resolve) => setTimeout(resolve, 800));
    setLoading(false);
    setSubscribed(true);
    setEmail("");
  };

  // Generate radial spotlight gradient
  const background = useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(212, 175, 55, 0.08), transparent 80%)`;

  // Static definition of background particles
  const particles = [
    { size: 3, x: 10, y: 20, duration: 12, delay: 0 },
    { size: 5, x: 25, y: 70, duration: 18, delay: 2 },
    { size: 2, x: 45, y: 15, duration: 14, delay: 1 },
    { size: 4, x: 60, y: 80, duration: 16, delay: 3 },
    { size: 3, x: 85, y: 30, duration: 15, delay: 0 },
    { size: 6, x: 90, y: 85, duration: 20, delay: 4 },
    { size: 2, x: 15, y: 50, duration: 13, delay: 1.5 },
    { size: 4, x: 75, y: 25, duration: 17, delay: 2.5 },
  ];

  return (
    <section className="py-24 bg-white relative z-10">
      <div className="max-w-6xl mx-auto px-6">
        <div
          ref={ctaRef}
          onMouseMove={handleMouseMove}
          className="relative bg-primary text-white rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl py-16 px-8 md:px-16 text-center group select-none"
        >
          {/* Spotlight follow overlay */}
          <motion.div
            className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{ background }}
          />

          {/* Floating animated gold background micro-particles */}
          {particles.map((p, idx) => (
            <motion.div
              key={idx}
              style={{
                position: "absolute",
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: p.size,
                height: p.size,
                borderRadius: "50%",
                backgroundColor: "rgba(212, 175, 55, 0.35)",
                pointerEvents: "none",
              }}
              animate={{
                y: [0, -35, 0],
                x: [0, 15, 0],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}

          {/* Floating background decorative vector blobs */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold/3 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto">
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-gold mb-4 block">
              Collaborate With Us
            </span>
            
            <h2 className="text-3xl md:text-5xl font-headline font-black leading-[1.1] mb-6 tracking-tight">
              Ready to Build Your Next Digital Product?<br />
              <span className="text-gold">Let's Talk.</span>
            </h2>
            
            <p className="text-xs md:text-sm text-white/70 leading-relaxed mb-10 max-w-xl mx-auto font-medium">
              Partner with CodeKap to engineer high-performance platforms, scalable SaaS architectures, custom software pipelines, and automated business workflows.
            </p>

            {/* Premium Simplified CTA Buttons Deck */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Link href="/contact">
                <Button variant="gold" size="lg" className="min-w-[180px] text-center flex justify-center py-3">
                  Book Consultation
                </Button>
              </Link>

              <a href={contactDetails.whatsappUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="lg" className="min-w-[180px] text-center flex justify-center py-3 border-emerald-500/50 text-[#25D366] hover:bg-[#25D366] hover:text-white hover:border-transparent">
                  WhatsApp
                </Button>
              </a>
            </div>

            {/* Newsletter Subscription */}
            <div className="pt-8 border-t border-white/10 max-w-md mx-auto">
              <p className="text-xs font-bold uppercase tracking-wider text-white/50 mb-4">
                Subscribe to our technology insights
              </p>

              {!subscribed ? (
                <form onSubmit={handleSubscribe} className="flex gap-2 p-1.5 rounded-xl bg-white/5 border border-white/10 focus-within:border-gold/50 transition-all duration-300">
                  <input
                    type="email"
                    placeholder="Enter corporate email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-grow bg-transparent px-4 py-2 text-sm text-white placeholder-white/40 border-0 outline-none focus:ring-0"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="h-10 w-10 rounded-lg bg-gold hover:bg-gold/90 text-white flex items-center justify-center transition-colors shrink-0 disabled:opacity-50"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex items-center justify-center gap-2 text-gold py-2"
                >
                  <CheckCircle2 className="h-5 w-5 fill-gold/10" />
                  <span className="text-xs font-bold uppercase tracking-wider">Subscribed successfully!</span>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
