"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, User } from "lucide-react";
import FadeUp from "@/animations/fadeUp";
import SectionHeader from "@/components/ui/sectionHeader";
import { blogPosts } from "@/content/blogs";

export default function BlogShowcase() {
  const featuredPost = blogPosts[0];
  const listPosts = blogPosts.slice(1);

  return (
    <section className="py-24 bg-white relative z-10" id="blog">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-gold/2 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <SectionHeader
            subtitle="Tech Insights"
            title="Engineering Authority & Product Strategy"
            description="Technical analysis, architecture deep-dives, and product design methodologies written by our core engineers."
            align="left"
            className="mb-0 max-w-2xl"
          />
          <Link
            href="/resources"
            className="group inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-primary hover:text-gold transition-colors duration-300"
          >
            <span>View All Insights</span>
            <ArrowRight className="h-4.5 w-4.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Blog Layout: Featured on Left, List on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Featured Large Card (Left) */}
          {featuredPost && (
            <FadeUp delay={0.05} className="lg:col-span-7">
              <div 
                onClick={() => window.location.href = `/resources/${featuredPost.slug}`}
                className="group rounded-2xl bg-white border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl hover:border-gold/30 transition-all duration-500 cursor-pointer h-full flex flex-col justify-between"
              >
                <div>
                  {/* Zoom Image */}
                  <div className="aspect-[16/9] w-full overflow-hidden relative border-b border-gray-50 bg-gray-100">
                    <Image
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 55vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-1000"
                    />
                    <div className="absolute top-4 left-4 bg-primary text-white text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded">
                      {featuredPost.category}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-8">
                    <div className="flex items-center gap-4 text-xxs font-bold text-gray-400 uppercase tracking-wider mb-3">
                      <span>{featuredPost.date}</span>
                      <span className="h-1 w-1 rounded-full bg-gray-300" />
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {featuredPost.readTime}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-headline font-extrabold text-primary mb-4 group-hover:text-gold transition-colors duration-300">
                      {featuredPost.title}
                    </h3>
                    
                    <p className="text-xs text-text-muted leading-relaxed">
                      {featuredPost.excerpt}
                    </p>
                  </div>
                </div>

                {/* Author Info */}
                <div className="p-8 pt-4 border-t border-gray-50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative h-9 w-9 rounded-full overflow-hidden border border-gray-100">
                      <Image
                        src={featuredPost.author.avatar}
                        alt={featuredPost.author.name}
                        fill
                        sizes="36px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <span className="text-xs font-headline font-bold text-primary block leading-tight">
                        {featuredPost.author.name}
                      </span>
                      <span className="text-[9px] text-gray-400 block font-medium">
                        {featuredPost.author.role}
                      </span>
                    </div>
                  </div>
                  <div className="text-xs font-bold uppercase tracking-wider text-primary group-hover:text-gold flex items-center gap-1.5 transition-colors">
                    <span>Read Article</span>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </FadeUp>
          )}

          {/* List Column (Right) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            {listPosts.map((post, idx) => (
              <FadeUp key={post.id} delay={0.12 * (idx + 1)} className="h-full">
                <div 
                  onClick={() => window.location.href = `/resources/${post.slug}`}
                  className="group rounded-2xl bg-white border border-gray-100 p-6 md:p-8 hover:border-gold/30 hover:shadow-lg transition-all duration-300 cursor-pointer h-full flex flex-col justify-between relative overflow-hidden"
                >
                  {/* Subtle hover gradient */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(212,175,55,0.02),transparent_50%)] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="bg-gray-50 border border-gray-100 text-primary text-[9px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider group-hover:bg-gold/5 group-hover:border-gold/10 transition-colors">
                        {post.category}
                      </span>
                      <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {post.readTime}
                      </span>
                    </div>

                    <h4 className="text-base font-headline font-extrabold text-primary mb-3 group-hover:text-gold transition-colors duration-300">
                      {post.title}
                    </h4>

                    <p className="text-xs text-text-muted leading-relaxed mb-6 line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
                    <span className="text-xxs text-gray-400 font-medium">By {post.author.name}</span>
                    <div className="text-xs font-bold uppercase tracking-wider text-primary group-hover:text-gold flex items-center gap-1.5 transition-colors">
                      <span>Read</span>
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
