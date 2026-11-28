"use client";

import React, { useRef } from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { motion, useMotionValue, useMotionTemplate } from "framer-motion";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: "default" | "muted" | "dark" | "spotlight";
}

export function Card({
  children,
  className = "",
  variant = "default",
  ...props
}: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const { left, top } = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  };

  const baseStyles = "rounded-2xl transition-all duration-500 overflow-hidden relative";

  const variants = {
    default: "bg-white border border-gray-100 hover:border-gold/30 shadow-lg shadow-gray-100/50 hover:shadow-xl hover:shadow-gold/5",
    muted: "bg-gray-50 border border-gray-100 shadow-sm",
    dark: "bg-primary text-white border border-white/5",
    spotlight: "bg-white border border-gray-100 shadow-lg shadow-gray-100/50 group"
  };

  if (variant === "spotlight") {
    // Generate radial gradient based on mouse position
    const background = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(212, 175, 55, 0.08), transparent 80%)`;

    return (
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        className={twMerge(clsx(baseStyles, variants.spotlight, className))}
        {...props}
      >
        {/* Spotlight overlay */}
        <motion.div
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background }}
        />
        <div className="relative z-10 h-full w-full">{children}</div>
      </div>
    );
  }

  return (
    <div
      className={twMerge(clsx(baseStyles, variants[variant], className))}
      {...props}
    >
      {children}
    </div>
  );
}
