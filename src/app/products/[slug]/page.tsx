import React from "react";
import { notFound } from "next/navigation";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SectionHeader from "@/components/ui/sectionHeader";
import { flagshipProducts } from "@/content/products";
import { Building, GraduationCap, Cpu, CheckCircle2, ArrowLeft, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import Button from "@/components/ui/button";
import Link from "next/link";
import FadeUp from "@/animations/fadeUp";
import { Card } from "@/components/ui/card";
import { companyDetails } from "@/content/company";

const iconMap: { [key: string]: React.ComponentType<any> } = {
  Building,
  GraduationCap,
  Cpu
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const product = flagshipProducts.find((p) => p.slug === slug);
  if (!product) return {};

  return {
    title: `${product.title} | CodeKap Flagship Product`,
    description: product.description,
    keywords: [...product.technologies, ...product.features.map(f => f.title)],
    alternates: {
      canonical: `https://codekap.in/products/${product.slug}`,
    }
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  
  const product = flagshipProducts.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const IconComp = iconMap[product.icon] || Building;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-grow pt-36 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          
          {/* Back button */}
          <FadeUp delay={0.05}>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary hover:text-gold transition-colors mb-10"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Products
            </Link>
          </FadeUp>

          {/* Section Header */}
          <SectionHeader
            subtitle="Product Specification & Architecture Report"
            title={product.title}
            align="left"
            className="mb-12"
          />

          <div className="space-y-12">
            {/* Core Overview Card */}
            <FadeUp delay={0.1}>
              <Card variant="spotlight" className="p-8 md:p-12 border border-gray-100 shadow-xl bg-white space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center shadow-lg shadow-gray-100">
                    <IconComp className="h-6 w-6 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-xl font-headline font-extrabold text-primary">Overview</h3>
                    <span className="text-[10px] text-gold font-bold uppercase tracking-widest block mt-0.5">{product.tagline}</span>
                  </div>
                </div>

                <p className="text-sm md:text-base text-text-muted leading-relaxed font-medium">
                  {product.description} {companyDetails.legalName} supplies this system as a ready-to-deploy, customizable framework, facilitating seamless integration with existing organizational tools and operations.
                </p>

                {/* Technologies List */}
                <div className="space-y-3 pt-6 border-t border-gray-50">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-primary">Platform Core Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {product.technologies.map((tech) => (
                      <span key={tech} className="bg-gray-50 border border-gray-150 text-primary text-[10px] font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            </FadeUp>

            {/* Modules List */}
            <FadeUp delay={0.15}>
              <Card className="p-8 md:p-12 border border-gray-100 shadow-lg bg-white space-y-6">
                <h3 className="text-xl font-headline font-extrabold text-primary border-b border-gray-50 pb-4">Core Modules & Operations</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {product.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <span className="text-sm text-primary font-bold">{feat.title}</span>
                        <p className="text-xs text-text-muted leading-relaxed">{feat.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </FadeUp>

            {/* Deliverables List */}
            <FadeUp delay={0.18}>
              <Card variant="spotlight" className="p-8 border border-gray-150 bg-white space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <Cpu className="h-5 w-5 text-gold" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-primary">System Deliverables & Handover</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {product.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs text-text-muted">
                      <ShieldCheck className="h-4.5 w-4.5 text-gold shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </FadeUp>

            {/* Bottom Demo CTA */}
            <FadeUp delay={0.2}>
              <Card className="bg-primary text-white border border-white/5 p-8 md:p-12 rounded-3xl shadow-2xl text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-[80px]" />
                
                <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                  <span className="text-xs font-bold text-gold uppercase tracking-[0.2em]">Live Sandbox</span>
                  <h3 className="text-2xl md:text-3.5xl font-headline font-extrabold">Ready to evaluate a sandbox test?</h3>
                  <p className="text-xs md:text-sm text-white/70 leading-relaxed font-medium">
                    {companyDetails.legalName} provides active society sandboxes and student classroom demos on demand. Schedule a free PM walk-through call.
                  </p>
                  <div className="pt-2">
                    <Link href={`/contact?product=${product.slug}`}>
                      <Button variant="gold" size="lg" isMagnetic>
                        Schedule Live Demo
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            </FadeUp>
          </div>
          
        </div>
      </main>

      <Footer />
    </div>
  );
}

export async function generateStaticParams() {
  return flagshipProducts.map((p) => ({
    slug: p.slug,
  }));
}
