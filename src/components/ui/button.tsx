"use client";

import React from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { motion } from "framer-motion";
import Magnetic from "@/animations/magnetic";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "gold" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  isMagnetic?: boolean;
}

export default function Button({
  children,
  className = "",
  variant = "primary",
  size = "md",
  isMagnetic = false,
  ...props
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center font-semibold uppercase tracking-wider rounded-lg transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-primary text-white border-2 border-primary hover:bg-transparent hover:text-primary shadow-sm",
    gold: "bg-gold text-white border-2 border-gold hover:bg-transparent hover:text-gold shadow-md shadow-gold/10",
    secondary: "bg-gray-100 text-primary border-2 border-gray-100 hover:bg-transparent hover:border-primary",
    outline: "bg-transparent text-primary border-2 border-primary hover:bg-primary hover:text-white"
  };

  const sizes = {
    sm: "px-4 py-2 text-[10px] tracking-widest",
    md: "px-6 py-3.5 text-xs tracking-widest",
    lg: "px-8 py-4.5 text-xs tracking-widest"
  };

  const buttonElement = (
    <button
      className={twMerge(clsx(baseStyles, variants[variant], sizes[size], className))}
      {...props}
    >
      {children}
    </button>
  );

  if (isMagnetic) {
    return <Magnetic>{buttonElement}</Magnetic>;
  }

  return buttonElement;
}
