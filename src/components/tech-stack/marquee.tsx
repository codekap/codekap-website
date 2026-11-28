"use client";

import React from "react";

export default function TechMarquee() {
  const techs = [
    "React", "Next.js", "PHP", "Laravel", "Flutter", 
    "Kotlin", "Android", "Firebase", "AWS", "MySQL", 
    "PostgreSQL", "Docker", "Python", "Node.js", "AI"
  ];

  // Duplicate the array for infinite scrolling flow
  const items = [...techs, ...techs, ...techs];

  return (
    <div className="w-full bg-white border-y border-gray-100 py-6 overflow-hidden relative z-10 select-none">
      {/* Soft fade-out overlay edges */}
      <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-20 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent z-20 pointer-events-none" />

      <div className="flex items-center">
        <div className="flex gap-14 items-center animate-[marquee_28s_linear_infinite] whitespace-nowrap">
          {items.map((tech, idx) => (
            <div key={idx} className="flex items-center gap-6 shrink-0">
              <span className="text-xs sm:text-sm font-headline font-black text-primary/80 uppercase tracking-widest">
                {tech}
              </span>
              <span className="text-gold/45 text-sm font-bold">•</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
