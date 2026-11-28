import React from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import FadeUp from "@/animations/fadeUp";

interface SectionHeaderProps {
  subtitle: string;
  title: string;
  description?: string;
  align?: "left" | "center" | "right";
  className?: string;
  light?: boolean;
}

export default function SectionHeader({
  subtitle,
  title,
  description,
  align = "center",
  className = "",
  light = false,
}: SectionHeaderProps) {
  return (
    <div
      className={twMerge(
        clsx(
          "flex flex-col max-w-3xl",
          {
            "items-start text-left": align === "left",
            "items-center text-center mx-auto": align === "center",
            "items-end text-right ml-auto": align === "right",
          },
          className
        )
      )}
    >
      <FadeUp delay={0.1}>
        <span className="text-xs md:text-sm font-bold tracking-[0.2em] uppercase text-gold mb-3 block">
          {subtitle}
        </span>
      </FadeUp>
      <FadeUp delay={0.2}>
        <h2
          className={clsx(
            "text-3xl md:text-5xl font-headline font-extrabold leading-tight mb-4 tracking-tight",
            light ? "text-white" : "text-primary"
          )}
        >
          {title}
        </h2>
      </FadeUp>
      {description && (
        <FadeUp delay={0.3}>
          <p
            className={clsx(
              "text-base md:text-lg max-w-2xl leading-relaxed",
              light ? "text-white/75" : "text-text-muted"
            )}
          >
            {description}
          </p>
        </FadeUp>
      )}
    </div>
  );
}
