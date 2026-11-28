import React from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SectionHeader from "@/components/ui/sectionHeader";
import { flagshipProducts } from "@/content/products";
import { Building, GraduationCap, Cpu, ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import Button from "@/components/ui/button";
import FadeUp from "@/animations/fadeUp";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import CTA from "@/components/cta";

const iconMap: { [key: string]: React.ComponentType<any> } = {
  Building,
  GraduationCap,
  Cpu
};

export const metadata = {
  title: "Flagship Software Products | CodeKap",
  description: "Explore CodeKap's premium enterprise products: Smart Society Management Platform and EduKap LMS.",
  keywords: ["Society Management System", "LMS", "Learning Management System", "AI LMS", "Apartment Management App"],
  alternates: {
    canonical: "https://codekap.in/products",
  }
};

export default function ProductsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-grow pt-36 pb-0">
        
        {/* Products Hero */}
        <section className="py-16 max-w-7xl mx-auto px-6">
          <SectionHeader
            subtitle="Flagship Products"
            title="Premium Ready-to-Deploy Software Ecosystems"
            description="We build state-of-the-art software systems. Explore our signature platforms tailored for residential communities and modern educational institutions."
            className="mb-16"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {flagshipProducts.map((product, idx) => {
              const IconComp = iconMap[product.icon] || Building;

              return (
                <FadeUp key={product.id} delay={idx * 0.1} className="h-full">
                  <div className="rounded-[1.8rem] bg-white border border-gray-100 p-8 md:p-10 h-full flex flex-col justify-between shadow-xl shadow-gray-100/50 hover:border-gold/20 transition-all duration-300 relative overflow-hidden group">
                    {/* Glowing corner aura */}
                    <div className="absolute top-0 right-0 w-36 h-36 bg-gold/2 rounded-full blur-3xl group-hover:bg-gold/5 transition-colors duration-500 pointer-events-none" />

                    <div>
                      {/* Header */}
                      <div className="flex justify-between items-start mb-6">
                        <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center text-white shadow-md group-hover:bg-gold transition-colors duration-500">
                          <IconComp className="h-6 w-6 text-gold group-hover:text-white transition-colors" />
                        </div>
                        <span className="bg-gold/15 text-gold text-[9px] font-extrabold uppercase px-2.5 py-1 rounded-full border border-gold/10 flex items-center gap-1">
                          <Sparkles className="h-3 w-3" /> Flagship Product
                        </span>
                      </div>

                      <h3 className="text-2xl font-headline font-extrabold text-primary mb-2">
                        {product.title}
                      </h3>
                      <p className="text-xs text-gold font-bold uppercase tracking-wider mb-4">
                        {product.tagline}
                      </p>
                      <p className="text-xs text-text-muted leading-relaxed mb-6">
                        {product.description}
                      </p>

                      {/* Features preview */}
                      <div className="border-t border-gray-50 pt-6 mb-8">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-primary block mb-4">Core Modules Included</span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          {product.features.slice(0, 6).map((feat) => (
                            <div key={feat.title} className="flex items-start gap-2 text-xs">
                              <CheckCircle2 className="h-4.5 w-4.5 text-gold shrink-0 mt-0.5" />
                              <div className="space-y-0.5">
                                <span className="font-bold text-primary block">{feat.title}</span>
                                <span className="text-[10px] text-text-muted leading-normal block">{feat.desc}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-gray-50 flex items-center justify-between">
                      <Link href={`/contact?product=${product.slug}`}>
                        <Button variant="gold" size="sm" isMagnetic>
                          Schedule Live Demo
                        </Button>
                      </Link>
                      <Link href={`/products/${product.slug}`} className="inline-flex items-center gap-1.5 text-xs font-bold text-primary group-hover:text-gold transition-colors">
                        <span>Product Architecture Specs</span>
                        <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </section>

        {/* CTA */}
        <CTA />

      </main>

      <Footer />
    </div>
  );
}
