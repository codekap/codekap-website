"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function AnnouncementBar() {
  const announcements = [
    "🚀 Startup India Recognized Technology Company",
    "💡 Building AI, SaaS & Enterprise Software Solutions",
    "🎯 Free Website Strategy Session Available",
    "⭐ Trusted by 50+ Businesses Across Multiple Industries"
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % announcements.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [announcements.length]);

  return (
    <div className="w-full bg-primary border-b border-white/5 h-9 flex items-center justify-center overflow-hidden relative z-50">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -15, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center flex items-center justify-center"
        >
          <span className="text-[10px] sm:text-xs font-headline font-bold text-white/90 uppercase tracking-widest px-4">
            {announcements[index]}
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
