"use client";

import React from "react";
import { motion } from "framer-motion";

interface StaggerProps {
  children: React.ReactNode;
  delayChildren?: number;
  staggerDelay?: number;
  className?: string;
}

export default function StaggerContainer({
  children,
  delayChildren = 0,
  staggerDelay = 0.1,
  className = "",
}: StaggerProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
      variants={{
        hidden: {},
        show: {
          transition: {
            delayChildren,
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  yOffset?: number;
  className?: string;
}

export function StaggerItem({
  children,
  yOffset = 20,
  className = "",
}: StaggerItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: yOffset },
        show: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.6,
            ease: [0.16, 1, 0.3, 1], // easeOutExpo
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
