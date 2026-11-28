"use client";

import React, { useState, useEffect } from "react";
import { useMotionValue, motion, useMotionTemplate } from "framer-motion";
import LoadingScreen from "@/components/loader";
import WhatsAppWidget from "@/components/widgets/whatsapp";
import CallWidget from "@/components/widgets/call";
import CustomCursor from "@/components/ui/cursor";
import dynamic from "next/dynamic";

const AIAssistant = dynamic(() => import("@/components/widgets/ai-assistant"), {
  ssr: false,
});

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  // Spotlight radial gold gradient halo tracking
  const background = useMotionTemplate`radial-gradient(800px circle at ${mouseX}px ${mouseY}px, rgba(212, 175, 55, 0.025), transparent 80%)`;

  return (
    <>
      {/* Dynamic Loader screen */}
      <LoadingScreen />

      {/* Global custom cursor */}
      <CustomCursor />

      {/* Noise grain overlay background */}
      <div className="noise-overlay" />

      {/* Mouse follow spotlight halo */}
      {hasMounted && (
        <motion.div
          className="fixed inset-0 pointer-events-none z-0 opacity-100 transition-opacity"
          style={{ background }}
        />
      )}

      {/* Page Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {children}
      </div>

      {/* Floating widgets */}
      <WhatsAppWidget />
      <CallWidget />
      <AIAssistant />
    </>
  );
}
