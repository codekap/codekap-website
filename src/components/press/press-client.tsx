"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Share2, Bookmark, Check, Calendar, Clock, Download, Mail, Phone, X, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import Button from "@/components/ui/button";
import FadeUp from "@/animations/fadeUp";
import Counter from "@/components/ui/counter";
import SectionHeader from "@/components/ui/sectionHeader";
import { pressArticles } from "@/content/press";
import { contactDetails } from "@/content/contact";
import { companyDetails } from "@/content/company";

interface PressArticle {
  id: string;
  name: string;
  url: string;
  teaser: string;
  date: string;
  readTime: string;
  excerpt: string;
  logoChar: string;
  color: string;
}

export default function PressClient() {
  const articles: PressArticle[] = pressArticles;

  const [selectedArticle, setSelectedArticle] = useState<PressArticle | null>(null);
  const [bookmarked, setBookmarked] = useState<string[]>([]);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg(null);
    }, 2500);
  };

  const handleBookmark = (id: string, name: string) => {
    if (bookmarked.includes(id)) {
      setBookmarked(bookmarked.filter((item) => item !== id));
      triggerToast(`Removed bookmark for ${name}.`);
    } else {
      setBookmarked([...bookmarked, id]);
      triggerToast(`Bookmarked ${name} successfully.`);
    }
  };

  const handleShare = (url: string, name: string) => {
    navigator.clipboard.writeText(url);
    triggerToast(`Copied ${name} article link to clipboard!`);
  };

  const titleText = "CodeKap Unleashed: The New Age Digital Innovation Powerhouse Ready To Disrupt & Dominate";

  return (
    <div className="relative bg-white pt-28 select-none">
      {/* Toast Alert */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            className="fixed bottom-10 right-10 z-[102] bg-primary text-white border border-gold/30 px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2 text-xs font-headline font-bold animate-fade-in"
          >
            <Check className="h-4 w-4 text-gold" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. Page Hero */}
      <section className="relative py-20 overflow-hidden border-b border-gray-100 bg-[#fafaf7]/40">
        <div className="absolute inset-0 paper-grain pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#ffffff_95%)]" />

        <div className="max-w-7xl mx-auto px-6 text-center space-y-6 relative z-10">
          <span className="text-[10px] sm:text-xs font-extrabold text-gold uppercase tracking-[0.3em] block">
            Press & Media Center
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-headline font-black text-primary max-w-4xl mx-auto leading-tight tracking-tight uppercase">
            Featured Across India's Leading Digital Publications
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-text-muted leading-relaxed max-w-2xl mx-auto font-medium">
            CodeKap has been featured by multiple digital news publications for innovation, technology, software development, digital transformation and startup growth.
          </p>
        </div>
      </section>

      {/* 2. Breaking News Ticker */}
      <div className="w-full bg-primary py-4 overflow-hidden relative border-y border-white/5 z-10">
        <div className="flex items-center">
          <div className="flex gap-16 items-center animate-[marquee_20s_linear_infinite] whitespace-nowrap">
            {Array.from({ length: 4 }).flatMap(() => articles).map((art, idx) => (
              <div key={idx} className="flex items-center gap-4 shrink-0">
                <span className="text-[10px] font-extrabold text-gold uppercase tracking-widest">Featured In:</span>
                <span className="text-xs font-headline font-black text-white uppercase tracking-wider">{art.name}</span>
                <span className="text-gold/45 text-sm font-bold">•</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Featured Story Section */}
      <section className="py-24 bg-white relative z-10 border-b border-gray-150">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-6xl mx-auto border border-gray-150 p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#fafaf7]/20 shadow-xl rounded-3xl">
            
            {/* Visual Masthead block */}
            <div className="lg:col-span-6 relative aspect-[16/10] rounded-2xl border border-gray-150 overflow-hidden shadow-md bg-gray-50">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDflBLxTB6UQP-OOrHvCvCd5BryJn7KtNaMYenhIibHS609gX8-I89l3He1WmLbkmY5s3E4kXKHIu7cYTfB_xtnfGl-jC1GacR_WgzH18LrKCScRiL50fPDoDdRhOatEdSfKQSmLPEKncH4ge374FiCPUj5I_bZlOl-GuSOb3v5i6vSZ_5VK1-w_heEC9L_yhuBAGWLrxzUzUggT7OUxuxKGmKdfu6iQTYEvLa4nq8atBgix9J5Ir7tnSoTr6SO3V45ahzLtJzbUtNq"
                alt="Featured News Mockup"
                fill
                sizes="(max-width: 1024px) 100vw, 500px"
                className="object-cover"
              />
            </div>

            {/* Editorial Content */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex justify-between items-center text-[10px] font-extrabold text-gold border-b border-gray-100 pb-3">
                <span className="uppercase tracking-widest">{articles[0].name.toUpperCase()}</span>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1 font-headline uppercase"><Calendar className="h-3 w-3" /> 26 July 2025</span>
                  <span className="flex items-center gap-1 font-headline uppercase"><Clock className="h-3 w-3" /> 2 min read</span>
                </div>
              </div>

              <h2 className="font-headline font-black text-2xl sm:text-3.5xl text-primary leading-tight uppercase tracking-tight">
                {titleText}
              </h2>

              <p className="font-sans text-xs md:text-sm text-text-muted leading-relaxed font-medium">
                {articles[0].excerpt}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-50">
                <a href={articles[0].url} target="_blank" rel="noopener noreferrer">
                  <Button variant="gold" size="sm">
                    Read Full Article
                    <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
                  </Button>
                </a>
                <button
                  onClick={() => setSelectedArticle(articles[0])}
                  className="px-4 py-2 border-2 border-primary text-primary font-extrabold text-[10px] uppercase tracking-widest hover:bg-gray-50 transition-all rounded-full"
                >
                  Preview
                </button>
                <button
                  onClick={() => handleBookmark(articles[0].id, articles[0].name)}
                  className={`p-2.5 border rounded-full transition-all ${
                    bookmarked.includes(articles[0].id) ? "border-gold text-gold bg-gold/5" : "border-gray-200 text-gray-400 hover:text-primary hover:border-gray-300"
                  }`}
                  title="Bookmark Article"
                >
                  <Bookmark className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleShare(articles[0].url, articles[0].name)}
                  className="p-2.5 border border-gray-200 text-gray-400 hover:text-primary hover:border-gray-300 rounded-full transition-all"
                  title="Share Article Link"
                >
                  <Share2 className="h-4 w-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Newspaper Grid */}
      <section className="py-24 bg-gray-50/50 relative z-10 border-b border-gray-150">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <SectionHeader
            subtitle="Press Coverage"
            title="Leading Digital Press Releases"
            description="Explore independent articles from leading digital outlets highlighting CodeKap systems innovations."
            align="left"
            className="max-w-xl mb-0"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {articles.slice(1).map((art, idx) => (
              <FadeUp key={art.id} delay={idx * 0.05}>
                <div className="bg-white border border-gray-100 p-8 hover:border-gold/30 hover:shadow-xl rounded-3xl transition-all duration-300 h-full flex flex-col justify-between group relative overflow-hidden">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-[10px] font-extrabold text-gray-400 border-b border-gray-50 pb-3">
                      <span className="uppercase tracking-widest text-gold">{art.name.toUpperCase()}</span>
                      <span className="font-headline">{art.date}</span>
                    </div>

                    <h3 className="font-headline font-black text-base text-primary leading-snug uppercase group-hover:text-gold transition-colors duration-300">
                      {titleText}
                    </h3>

                    <p className="font-sans text-xs leading-relaxed text-text-muted font-medium">
                      {art.excerpt}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-gray-50 flex items-center justify-between">
                    <button
                      onClick={() => setSelectedArticle(art)}
                      className="text-[10px] font-extrabold text-gold hover:text-primary uppercase tracking-widest"
                    >
                      Preview Article
                    </button>
                    <a
                      href={art.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[10px] font-extrabold text-primary hover:text-gold uppercase tracking-widest transition-colors"
                    >
                      Visit Website
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Editor's Pick section */}
      <section className="py-24 bg-white relative z-10 border-b border-gray-150">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <span className="text-[10px] font-extrabold text-gold uppercase tracking-[0.25em] block">Editor's Pick</span>
          <div className="relative">
            <span className="absolute -top-12 left-0 right-0 text-[120px] font-headline font-black text-gold/10 select-none pointer-events-none">“</span>
            <blockquote className="font-headline font-bold italic text-lg sm:text-xl md:text-2xl text-primary leading-relaxed relative z-10 max-w-2xl mx-auto">
              CodeKap is emerging as one of India's promising technology companies focused on software engineering, AI innovation and digital transformation.
            </blockquote>
          </div>
          <div className="w-12 h-[1px] bg-gold/45 mx-auto mt-6" />
          <span className="text-[9px] font-extrabold text-gray-400 uppercase tracking-widest block font-headline">National Media Digest</span>
        </div>
      </section>

      {/* 6. Media Timeline Section */}
      <section className="py-24 bg-gray-50/50 relative z-10 border-b border-gray-150">
        <div className="max-w-3xl mx-auto px-6">
          <SectionHeader
            subtitle="Milestones Timeline"
            title="Chronological Publication Track"
            description="Our national coverage path launched in July 2025."
            className="mb-16"
          />

          <div className="relative pl-8 border-l border-gray-200 space-y-12 max-w-lg mx-auto">
            {/* Dot marker */}
            <div className="absolute left-[-5px] top-2.5 h-2.5 w-2.5 rounded-full bg-gold" />

            <div className="space-y-6 relative">
              <span className="text-lg font-headline font-black text-gold uppercase tracking-wider">July 2025</span>
              
              <div className="space-y-4">
                {articles.map((art, idx) => (
                  <FadeUp key={art.id} delay={idx * 0.05} className="flex items-center gap-3">
                    <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center text-[9px] font-black text-primary font-headline">
                      {idx + 1}
                    </div>
                    <a
                      href={art.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-headline font-extrabold text-primary hover:text-gold border-b border-dashed border-gray-300 pb-0.5 hover:border-gold transition-colors block uppercase tracking-wider"
                    >
                      {art.name.toUpperCase()} — Coverage Release
                    </a>
                  </FadeUp>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Coverage Statistics */}
      <section className="py-20 bg-primary text-white relative z-10 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div className="space-y-2">
            <h3 className="text-3xl sm:text-4.5xl font-headline font-black text-gold"><Counter value={5} suffix="+" /></h3>
            <span className="text-[10px] text-white/50 uppercase tracking-widest font-extrabold font-headline">Media Publications</span>
          </div>
          <div className="space-y-2">
            <h3 className="text-3xl sm:text-4.5xl font-headline font-black text-gold">100K+</h3>
            <span className="text-[10px] text-white/50 uppercase tracking-widest font-extrabold font-headline">Potential Readers</span>
          </div>
          <div className="space-y-2">
            <h3 className="text-3xl sm:text-4.5xl font-headline font-black text-gold">2025</h3>
            <span className="text-[10px] text-white/50 uppercase tracking-widest font-extrabold font-headline">First Coverage</span>
          </div>
          <div className="space-y-2">
            <h3 className="text-3xl sm:text-4.5xl font-headline font-black text-gold">Growing</h3>
            <span className="text-[10px] text-white/50 uppercase tracking-widest font-extrabold font-headline">Digital Presence</span>
          </div>
        </div>
      </section>

      {/* 8. Press Gallery (Front Pages Perspective Mockup) */}
      <section className="py-24 bg-white relative z-10 border-b border-gray-150">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <SectionHeader
            subtitle="Archive Vault"
            title="Press Gallery & Newspaper Front Pages"
            description="Interactive perspective sheets styled like vintage news layouts."
            className="mb-12"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {articles.slice(0, 3).map((art, idx) => (
              <FadeUp key={art.id} delay={idx * 0.05}>
                <div className="paper-fold bg-[#fafaf7] border border-gray-250 p-6 shadow-md hover:shadow-2xl rounded-2xl cursor-pointer text-left flex flex-col justify-between h-[360px] relative overflow-hidden">
                  <div className="absolute inset-0 paper-grain pointer-events-none" />

                  <div className="space-y-4">
                    <div className="text-center border-b border-primary/20 pb-4">
                      <span className="font-headline font-extrabold text-xs text-primary tracking-widest uppercase">THE DIGITAL CHRONICLE</span>
                      <span className="block text-[8px] text-gray-400 mt-1 uppercase font-extrabold font-headline">EDITION: {art.date.toUpperCase()}</span>
                    </div>

                    <h4 className="font-headline font-black text-sm text-primary leading-tight uppercase tracking-wider">
                      {art.name.toUpperCase()} Feature
                    </h4>
                    <p className="font-sans text-xs text-text-muted leading-relaxed line-clamp-5 font-medium">
                      "{art.excerpt}"
                    </p>
                  </div>

                  <div className="border-t border-primary/10 pt-4 flex justify-between items-center text-[9px] font-extrabold text-gold uppercase font-headline">
                    <span>Archived Page</span>
                    <button 
                      onClick={() => setSelectedArticle(art)}
                      className="hover:underline text-primary uppercase font-extrabold"
                    >
                      Unfold Page
                    </button>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Press Kit (Downloads & Resources) */}
      <section className="py-24 bg-gray-50/50 relative z-10 border-b border-gray-150" id="press-kit">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <SectionHeader
            subtitle="Media Resources"
            title="Download Media Resources & Brand Kits"
            description="Find high-resolution corporate logo assets, official brand guidelines books, and executive profiles."
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { title: "Company Profile", desc: "PDF documentation outlining corporate vision, offices, and engineering pillars.", file: "codekap_profile.pdf" },
              { title: "Logo Pack & Symbols", desc: "High-resolution SVG and PNG logos containing gold & dark variations.", file: "logo_pack.zip" },
              { title: "Brand Guidelines", desc: "Corporate typography guides, color schemes, and visual design grids.", file: "brand_guidelines.pdf" },
              { title: "Press Kit & Bios", desc: "Founder profiles, legal CIN registries, and official press releases.", file: "press_kit.zip" }
            ].map((kit, idx) => (
              <FadeUp key={kit.title} delay={idx * 0.05}>
                <Card className="p-6 border border-gray-100 hover:border-gold/30 hover:shadow-xl bg-white rounded-3xl transition-all duration-350 h-full flex flex-col justify-between group">
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-gold/10 text-gold flex items-center justify-center group-hover:bg-gold group-hover:text-white transition-all duration-500">
                      <Download className="h-4.5 w-4.5" />
                    </div>
                    <h4 className="font-headline font-black text-sm text-primary uppercase tracking-wider">{kit.title}</h4>
                    <p className="text-xs text-text-muted leading-relaxed font-medium">{kit.desc}</p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-gray-50">
                    <button
                      onClick={() => triggerToast(`Initiated download for ${kit.file}`)}
                      className="w-full py-2.5 bg-primary hover:bg-gold text-white font-extrabold text-[10px] uppercase tracking-widest rounded-xl flex items-center justify-center gap-2 transition-colors"
                    >
                      <Download className="h-3.5 w-3.5" /> Download Asset
                    </button>
                  </div>
                </Card>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Media Contact */}
      <section className="py-24 bg-white relative z-10 border-b border-gray-150">
        <div className="max-w-3xl mx-auto px-6 text-center space-y-8">
          <SectionHeader
            subtitle="Media Enquiries"
            title="Contact Communications Office"
            description="Are you looking to feature CodeKap or coordinate an interview with our leadership team? Reach out directly."
            className="mb-8"
          />

          <div className="max-w-md mx-auto p-8 rounded-3xl border border-gray-100 shadow-xl bg-white space-y-4">
            <div className="flex items-center gap-3 text-left text-xs font-medium">
              <Mail className="h-4.5 w-4.5 text-gold" />
              <div>
                <span className="text-gray-400 block font-headline font-bold uppercase tracking-wider">Email Enquiries:</span>
                <a href={`mailto:${contactDetails.emailPrimary}`} className="font-bold text-primary hover:text-gold block">{contactDetails.emailPrimary}</a>
              </div>
            </div>
            <div className="flex items-center gap-3 text-left text-xs font-medium pt-2 border-t border-gray-50">
              <Phone className="h-4.5 w-4.5 text-gold" />
              <div>
                <span className="text-gray-400 block font-headline font-bold uppercase tracking-wider">Phone Support:</span>
                <a href={`tel:${contactDetails.phoneRaw}`} className="font-bold text-primary hover:text-gold block">{contactDetails.phone}</a>
              </div>
            </div>
            <div className="flex items-center gap-3 text-left text-xs font-medium pt-2 border-t border-gray-50 text-emerald-600">
              <ShieldCheck className="h-4.5 w-4.5" />
              <div>
                <span className="text-gray-400 block font-headline font-bold uppercase tracking-wider">SLA Response:</span>
                <span className="font-bold block">Within 24 Hours</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Article Preview Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedArticle(null)}
              className="fixed inset-0 z-[100] bg-black/20 backdrop-blur-sm"
            />
            {/* Modal */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="fixed top-[10%] bottom-[10%] left-1/2 -translate-x-1/2 z-[101] w-[90%] max-w-xl bg-[#fafaf7] border border-gray-250 rounded-3xl shadow-2xl p-6 md:p-8 flex flex-col justify-between overflow-y-auto"
            >
              <div className="absolute inset-0 paper-grain pointer-events-none rounded-3xl" />
              
              <div className="relative space-y-6">
                {/* Header */}
                <div className="flex justify-between items-start border-b border-primary/10 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center font-headline font-black text-xs">
                      {selectedArticle.logoChar}
                    </div>
                    <div>
                      <h4 className="font-headline font-black text-sm text-primary uppercase">{selectedArticle.name}</h4>
                      <span className="text-[9px] text-gray-400 block font-extrabold uppercase tracking-wider font-headline">{selectedArticle.date}</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedArticle(null)}
                    className="p-1.5 rounded-full hover:bg-gray-150 transition-colors"
                  >
                    <X className="h-5 w-5 text-gray-400" />
                  </button>
                </div>

                {/* Cover Image mockup */}
                <div className="relative aspect-[16/9] w-full rounded-2xl border border-gray-150 overflow-hidden bg-white shadow-md">
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDflBLxTB6UQP-OOrHvCvCd5BryJn7KtNaMYenhIibHS609gX8-I89l3He1WmLbkmY5s3E4kXKHIu7cYTfB_xtnfGl-jC1GacR_WgzH18LrKCScRiL50fPDoDdRhOatEdSfKQSmLPEKncH4ge374FiCPUj5I_bZlOl-GuSOb3v5i6vSZ_5VK1-w_heEC9L_yhuBAGWLrxzUzUggT7OUxuxKGmKdfu6iQTYEvLa4nq8atBgix9J5Ir7tnSoTr6SO3V45ahzLtJzbUtNq"
                    alt="Article Preview Mockup"
                    fill
                    sizes="500px"
                    className="object-cover"
                  />
                </div>

                {/* Headline */}
                <h3 className="font-headline font-black text-xl md:text-2xl text-primary uppercase leading-tight tracking-tight pt-2">
                  {titleText}
                </h3>

                {/* Summary */}
                <div className="space-y-4 font-sans text-xs md:text-sm text-text-muted leading-relaxed font-medium">
                  <p>
                    {selectedArticle.excerpt}
                  </p>
                  <p>
                    The digital release details {companyDetails.legalName}'s technology stack integration. {companyDetails.name}'s operations include verified credentials under Startup India and ISO {companyDetails.iso.split("/")[0] || "9001:2015"} registries.
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="relative pt-6 mt-8 border-t border-primary/10 flex flex-wrap gap-3">
                <a href={selectedArticle.url} target="_blank" rel="noopener noreferrer">
                  <Button variant="gold" size="sm">
                    Read Original Article
                    <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
                  </Button>
                </a>
                
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(selectedArticle.url);
                    triggerToast("Copied link to clipboard!");
                  }}
                  className="px-4 py-2 border-2 border-primary text-primary font-extrabold text-[10px] uppercase tracking-widest hover:bg-gray-150 transition-all rounded-full"
                >
                  Copy Link
                </button>
                
                <button
                  onClick={() => triggerToast("Sharing initiated via system drawer.")}
                  className="px-4 py-2 border border-gray-200 text-gray-400 hover:text-primary hover:border-gray-300 font-extrabold text-[10px] uppercase tracking-widest transition-all rounded-full"
                >
                  Share
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
