"use client";

import React from "react";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { contactDetails } from "@/content/contact";

export default function CallWidget() {
  const phoneNumber = `tel:${contactDetails.phoneRaw}`;

  return (
    <motion.a
      href={phoneNumber}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2.2, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-[168px] right-6 z-[49] flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white border border-gold/40 shadow-xl hover:bg-gray-800 transition-colors"
      aria-label="Call CodeKap Support"
    >
      <Phone className="h-6 w-6 text-gold fill-gold/10" />
    </motion.a>
  );
}
