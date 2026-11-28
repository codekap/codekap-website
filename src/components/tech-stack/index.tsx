"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from "@/components/ui/sectionHeader";
import { Card } from "@/components/ui/card";
import FadeUp from "@/animations/fadeUp";
import { Sparkles, Cpu, Layers } from "lucide-react";

type StackCategory = "all" | "frontend" | "backend" | "mobile" | "database" | "cloud" | "ai" | "automation";

interface TechItem {
  name: string;
  category: StackCategory;
  level: "Core" | "Advanced" | "Expert";
  icon: string;
}

export default function TechStack() {
  const [activeTab, setActiveTab] = useState<StackCategory>("all");

  const categories = [
    { id: "all" as const, label: "All Tech" },
    { id: "frontend" as const, label: "Frontend" },
    { id: "backend" as const, label: "Backend" },
    { id: "mobile" as const, label: "Mobile" },
    { id: "database" as const, label: "Databases" },
    { id: "cloud" as const, label: "Cloud & Devops" },
    { id: "ai" as const, label: "AI & Lang" },
    { id: "automation" as const, label: "Automation" }
  ];

  const technologies: TechItem[] = [
    // Frontend
    { name: "React", category: "frontend", level: "Expert", icon: "⚛️" },
    { name: "Next.js", category: "frontend", level: "Expert", icon: "▲" },
    { name: "Angular", category: "frontend", level: "Core", icon: "🅰️" },
    { name: "Vue.js", category: "frontend", level: "Advanced", icon: "🟢" },
    { name: "HTML5", category: "frontend", level: "Expert", icon: "🌐" },
    { name: "CSS3", category: "frontend", level: "Expert", icon: "🎨" },
    { name: "JavaScript", category: "frontend", level: "Expert", icon: "JS" },
    { name: "TypeScript", category: "frontend", level: "Expert", icon: "TS" },
    { name: "Tailwind CSS", category: "frontend", level: "Expert", icon: "TW" },
    { name: "Bootstrap", category: "frontend", level: "Advanced", icon: "🅱️" },

    // Backend
    { name: "PHP", category: "backend", level: "Expert", icon: "🐘" },
    { name: "Laravel", category: "backend", level: "Expert", icon: "🔥" },
    { name: "Node.js", category: "backend", level: "Expert", icon: "🟢" },
    { name: "Express", category: "backend", level: "Expert", icon: "EX" },
    { name: "Python", category: "backend", level: "Advanced", icon: "🐍" },
    { name: "Java", category: "backend", level: "Core", icon: "☕" },
    { name: ".NET", category: "backend", level: "Core", icon: "💠" },
    { name: "REST APIs", category: "backend", level: "Expert", icon: "🔌" },
    { name: "GraphQL", category: "backend", level: "Advanced", icon: "📊" },

    // Mobile
    { name: "Android", category: "mobile", level: "Expert", icon: "🤖" },
    { name: "Kotlin", category: "mobile", level: "Expert", icon: "KO" },
    { name: "Java Mobile", category: "mobile", level: "Advanced", icon: "☕" },
    { name: "Flutter", category: "mobile", level: "Expert", icon: "🐦" },
    { name: "React Native", category: "mobile", level: "Expert", icon: "⚛️" },
    { name: "Swift", category: "mobile", level: "Advanced", icon: "🍎" },
    { name: "Dart", category: "mobile", level: "Expert", icon: "🎯" },

    // Database
    { name: "MySQL", category: "database", level: "Expert", icon: "🐬" },
    { name: "PostgreSQL", category: "database", level: "Expert", icon: "🐘" },
    { name: "MongoDB", category: "database", level: "Advanced", icon: "🍃" },
    { name: "Firebase", category: "database", level: "Expert", icon: "🔥" },
    { name: "Supabase", category: "database", level: "Expert", icon: "⚡" },
    { name: "Redis", category: "database", level: "Advanced", icon: "🔴" },
    { name: "SQLite", category: "database", level: "Expert", icon: "💾" },

    // Cloud
    { name: "AWS", category: "cloud", level: "Expert", icon: "☁️" },
    { name: "Google Cloud", category: "cloud", level: "Advanced", icon: "☁️" },
    { name: "Azure", category: "cloud", level: "Core", icon: "☁️" },
    { name: "Cloudflare", category: "cloud", level: "Expert", icon: "🧡" },
    { name: "Vercel", category: "cloud", level: "Expert", icon: "▲" },
    { name: "Docker", category: "cloud", level: "Expert", icon: "🐋" },
    { name: "GitHub", category: "cloud", level: "Expert", icon: "🐙" },
    { name: "Git", category: "cloud", level: "Expert", icon: "🌿" },
    { name: "Linux", category: "cloud", level: "Advanced", icon: "🐧" },
    { name: "Nginx", category: "cloud", level: "Advanced", icon: "🟢" },

    // AI
    { name: "OpenAI", category: "ai", level: "Expert", icon: "🤖" },
    { name: "Gemini", category: "ai", level: "Expert", icon: "✨" },
    { name: "Claude", category: "ai", level: "Expert", icon: "🧠" },
    { name: "LangChain", category: "ai", level: "Advanced", icon: "🦜" },
    { name: "Vector Database", category: "ai", level: "Expert", icon: "📐" },
    { name: "AI Chatbots", category: "ai", level: "Expert", icon: "💬" },

    // Automation
    { name: "WhatsApp Automation", category: "automation", level: "Expert", icon: "💬" },
    { name: "Zapier", category: "automation", level: "Expert", icon: "⚡" },
    { name: "Make.com", category: "automation", level: "Expert", icon: "⚙️" }
  ];

  const filteredTech = activeTab === "all" 
    ? technologies 
    : technologies.filter((t) => t.category === activeTab);

  return (
    <section className="py-24 bg-white relative z-10" id="tech-stack">
      {/* Decorative blobs */}
      <div className="absolute top-10 left-10 w-80 h-80 bg-gold/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          subtitle="Our Engine"
          title="Enterprise Technology Ecosystem"
          description="We engineering robust corporate platforms, SaaS structures, mobile ecosystems, and AI modules using standard, vetted tech frameworks."
          className="mb-12"
        />

        {/* Categories Tab Row */}
        <FadeUp delay={0.1}>
          <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-4xl mx-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${
                  activeTab === cat.id
                    ? "bg-primary text-white shadow-md border border-primary"
                    : "bg-gray-50 border border-gray-100 text-gray-500 hover:text-primary hover:bg-gray-100"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </FadeUp>

        {/* Tech Grid */}
        <div className="max-w-5xl mx-auto min-h-[250px]">
          <motion.div 
            layout
            className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredTech.map((tech) => (
                <motion.div
                  key={tech.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  className="p-4 rounded-2xl bg-gray-50 border border-gray-100 hover:border-gold/30 hover:shadow-md hover:bg-white transition-all duration-300 flex flex-col items-center justify-center text-center gap-2.5 group relative"
                >
                  <div className="text-2xl group-hover:scale-115 transition-transform duration-300 select-none">
                    {tech.icon}
                  </div>
                  <div>
                    <span className="font-headline font-bold text-xs text-primary block">
                      {tech.name}
                    </span>
                    <span className="text-[8px] font-extrabold uppercase text-gold/80 tracking-wider block mt-0.5">
                      {tech.level}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
