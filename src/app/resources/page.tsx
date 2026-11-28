import React from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SectionHeader from "@/components/ui/sectionHeader";
import { Card } from "@/components/ui/card";
import FadeUp from "@/animations/fadeUp";
import Image from "next/image";
import { BookOpen, Clock, ArrowRight } from "lucide-react";
import { blogPosts } from "@/content/blogs";
import Link from "next/link";

export const metadata = {
  title: "Insights & Technical Blueprints | CodeKap Resources",
  description: "Read corporate blogs, software blueprints, and technology guides authored by the engineering team at CODEKAPS DIGITAL INNOVATIONS PRIVATE LIMITED.",
  keywords: ["CodeKap Blog", "Next.js 15 performance", "Flutter vs React Native", "AI agentic workflows"],
  alternates: {
    canonical: "https://codekap.in/resources",
  }
};

export default function ResourcesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-grow pt-36 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            subtitle="Resources & Blogs"
            title="Insights on Technology & Growth"
            description="Explore our corporate blogs, technical blueprints, whitepapers, and guides written by CodeKap software architects."
            className="mb-16"
          />

          {/* Data-driven Blog Cards list */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {blogPosts.map((blog, idx) => {
              return (
                <FadeUp key={blog.id} delay={idx * 0.08}>
                  <Link 
                    href={`/resources/${blog.slug}`}
                    className="group h-full flex flex-col justify-between border border-gray-100 rounded-2xl bg-white shadow-sm hover:shadow-xl hover:border-gold/30 transition-all duration-500 cursor-pointer overflow-hidden block"
                  >
                    <div>
                      {/* Image frame */}
                      <div className="aspect-[16/10] relative w-full overflow-hidden border-b border-gray-50 bg-gray-50">
                        <Image
                          src={blog.image}
                          alt={blog.title}
                          fill
                          sizes="(max-w-768px) 100vw, 33vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-1000"
                        />
                        {/* Overlay type */}
                        <div className="absolute top-4 left-4 bg-primary/80 backdrop-blur text-white text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded border border-white/10 z-10 flex items-center gap-1.5">
                          <BookOpen className="h-3 w-3 text-gold" />
                          <span>{blog.category}</span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6 md:p-8 space-y-3">
                        <div className="flex items-center gap-2 text-xxs font-bold text-gray-400 uppercase">
                          <span>{blog.date}</span>
                          <span className="h-1 w-1 rounded-full bg-gray-200" />
                          <span className="flex items-center gap-1"><Clock className="h-2.5 w-2.5" /> {blog.readTime}</span>
                        </div>
                        <h4 className="text-lg font-headline font-extrabold text-primary group-hover:text-gold transition-colors leading-snug">
                          {blog.title}
                        </h4>
                        <p className="text-xs text-text-muted leading-relaxed line-clamp-3">
                          {blog.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 md:px-8 pb-6 md:pb-8 pt-4 border-t border-gray-50/50 flex justify-between items-center text-xs font-bold uppercase tracking-wider text-primary group-hover:text-gold transition-colors">
                      <span>Read Guide</span>
                      <ArrowRight className="h-4.5 w-4.5 group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  </Link>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
