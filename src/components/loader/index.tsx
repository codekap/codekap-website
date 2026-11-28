"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Complete loading state after mount
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-primary"
        >
          {/* Glowing central orb */}
          <div className="absolute w-[300px] h-[300px] bg-gold/5 rounded-full blur-[80px] pointer-events-none" />
          
          <div className="relative flex flex-col items-center space-y-6 z-10">
            {/* Logo symbol animate */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [0.8, 1.1, 1], opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="relative w-24 h-24 rounded-full border border-gold/30 flex items-center justify-center overflow-hidden bg-primary shadow-[0_0_50px_rgba(212,175,55,0.15)]"
            >
              <Image
                src="/images/logo.jpg"
                alt="CodeKap Brand Logo"
                fill
                sizes="96px"
                className="object-cover"
                priority
              />
            </motion.div>

            {/* Branding texts */}
            <div className="text-center space-y-2">
              <motion.h2
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="font-headline font-black text-xl text-white uppercase tracking-[0.25em]"
              >
                Code<span className="text-gold">Kap</span>
              </motion.h2>
              
              <motion.p
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 0.7 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="text-gold text-[10px] font-bold uppercase tracking-[0.4em]"
              >
                Your Vision. Our Code.
              </motion.p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
