import React from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { blogPosts } from "@/content/blogs";
import { Clock, Calendar, ArrowLeft, ChevronRight, BookOpen } from "lucide-react";
import FadeUp from "@/animations/fadeUp";
import { Card } from "@/components/ui/card";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: `${post.title} | CodeKap Insights`,
    description: post.excerpt,
    keywords: [post.category, "CodeKap Blog", "Technology Insights"],
    alternates: {
      canonical: `https://codekap.in/resources/${post.slug}`,
    }
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  // Get related articles
  const relatedPosts = blogPosts.filter((p) => post.related.includes(p.slug));

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-grow pt-36 pb-20">
        <div className="max-w-6xl mx-auto px-6">
          
          {/* Breadcrumbs & Back Button */}
          <FadeUp delay={0.05} className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <Link
              href="/resources"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary hover:text-gold transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Insights
            </Link>
            
            <div className="flex items-center gap-2 text-[10px] text-gray-400 font-extrabold uppercase tracking-wider">
              <Link href="/resources" className="hover:text-gold transition-colors">Resources</Link>
              <ChevronRight className="h-3 w-3" />
              <span className="text-gold">{post.category}</span>
            </div>
          </FadeUp>

          {/* Title Header Section */}
          <FadeUp delay={0.1} className="space-y-6 max-w-4xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-[9px] font-extrabold text-gold uppercase tracking-[0.2em] w-fit">
              <BookOpen className="h-3 w-3" /> {post.category}
            </span>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-headline font-black text-primary leading-tight tracking-tight">
              {post.title}
            </h1>
            
            {/* Meta */}
            <div className="flex flex-wrap items-center gap-6 text-xs text-gray-450 border-y border-gray-100 py-4">
              <div className="flex items-center gap-3">
                <div className="relative h-10 w-10 rounded-full overflow-hidden border border-gray-150 shrink-0">
                  <Image
                    src={post.author.avatar}
                    alt={post.author.name}
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <span className="font-headline font-extrabold text-primary block leading-none">{post.author.name}</span>
                  <span className="text-[9px] text-gray-400 mt-1 block leading-none">{post.author.role}</span>
                </div>
              </div>

              <div className="h-4 w-px bg-gray-200 hidden sm:block" />

              <div className="flex items-center gap-2 font-semibold">
                <Calendar className="h-4 w-4 text-gold shrink-0" />
                <span>{post.date}</span>
              </div>

              <div className="h-4 w-px bg-gray-200 hidden sm:block" />

              <div className="flex items-center gap-2 font-semibold">
                <Clock className="h-4 w-4 text-gold shrink-0" />
                <span>{post.readTime}</span>
              </div>
            </div>
          </FadeUp>

          {/* Visual Banner */}
          <FadeUp delay={0.15} className="mt-8">
            <div className="aspect-[21/9] w-full relative rounded-3xl overflow-hidden border border-gray-100 shadow-xl bg-gray-50">
              <Image
                src={post.image}
                alt={post.title}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </div>
          </FadeUp>

          {/* Article Layout (Sticky TOC + Content) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12 items-start">
            
            {/* Sidebar Sticky Table of Contents (Span 3.5) */}
            <FadeUp delay={0.2} className="lg:col-span-3 lg:sticky lg:top-24 bg-gray-50/50 border border-gray-100 rounded-2xl p-5 space-y-4">
              <span className="text-[10px] font-bold text-gold uppercase tracking-[0.2em] block border-b border-gray-200/50 pb-2">
                Table of Contents
              </span>
              <nav className="flex flex-col gap-3">
                {post.toc.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="text-xs font-bold text-primary/70 hover:text-gold hover:translate-x-0.5 transition-all block leading-snug"
                  >
                    {item.text}
                  </a>
                ))}
              </nav>
            </FadeUp>

            {/* Main Article Content (Span 8.5) */}
            <FadeUp delay={0.25} className="lg:col-span-9 prose max-w-none text-primary">
              <div 
                className="text-xs sm:text-sm md:text-base leading-relaxed text-text-muted space-y-6 font-medium article-content"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
              
              {/* Internal styling for article layout */}
              <style dangerouslySetInnerHTML={{ __html: `
                .article-content h2 {
                  font-size: 1.5rem;
                  font-family: var(--font-headline, system-ui);
                  font-weight: 900;
                  color: #0b132b;
                  margin-top: 2rem;
                  margin-bottom: 1rem;
                  border-left: 3px solid #d4af37;
                  padding-left: 0.75rem;
                }
                .article-content p {
                  margin-bottom: 1.25rem;
                }
                @media (max-width: 640px) {
                  .article-content h2 {
                    font-size: 1.25rem;
                  }
                }
              `}} />
            </FadeUp>

          </div>

          {/* Related Articles Section */}
          {relatedPosts.length > 0 && (
            <div className="mt-20 pt-12 border-t border-gray-100 space-y-8">
              <h3 className="text-xl sm:text-2xl font-headline font-black text-primary">Related Insights</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedPosts.map((rel, idx) => (
                  <FadeUp key={rel.slug} delay={idx * 0.05}>
                    <Link
                      href={`/resources/${rel.slug}`}
                      className="group rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-lg hover:border-gold/30 transition-all duration-300 flex flex-col justify-between h-full overflow-hidden block"
                    >
                      <div>
                        <div className="aspect-[16/10] relative w-full overflow-hidden bg-gray-50 border-b border-gray-50">
                          <Image
                            src={rel.image}
                            alt={rel.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-cover group-hover:scale-103 transition-transform duration-700"
                          />
                        </div>
                        <div className="p-5 space-y-2">
                          <span className="text-[9px] font-bold text-gold uppercase tracking-wider block">{rel.category}</span>
                          <h4 className="text-sm font-headline font-extrabold text-primary group-hover:text-gold transition-colors leading-snug line-clamp-2">
                            {rel.title}
                          </h4>
                        </div>
                      </div>
                      <div className="px-5 pb-5 pt-3 border-t border-gray-50 text-[10px] font-bold text-gray-400 group-hover:text-gold transition-colors flex justify-between items-center uppercase tracking-wider">
                        <span>Read Article</span>
                        <span>→</span>
                      </div>
                    </Link>
                  </FadeUp>
                ))}
              </div>
            </div>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}
