"use client";

import React, { useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";

interface CounterProps {
  value: number;
  duration?: number;
  decimals?: number;
  suffix?: string;
  className?: string;
}

export default function Counter({
  value,
  duration = 2,
  decimals = 0,
  suffix = "",
  className = "",
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    const element = ref.current;
    if (!element) return;

    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1], // premium ease-out
      onUpdate(currentVal) {
        element.textContent = currentVal.toFixed(decimals) + suffix;
      },
    });

    return () => controls.stop();
  }, [isInView, value, duration, decimals, suffix]);

  return <span ref={ref} className={className}>0{suffix}</span>;
}
