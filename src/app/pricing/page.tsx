import React from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import PricingSection from "@/components/pricing";
import FeatureComparison from "@/components/pricing/comparison";
import FAQSection from "@/components/faq";
import CTA from "@/components/cta";

export const metadata = {
  title: "Pricing Packages & Software Investment Plans | CodeKap",
  description: "Review transparent startup starting prices for landing pages, corporate websites, Android apps, custom CRMs, and B2B growth marketing retainers.",
  keywords: ["Website Cost India", "Software Pricing", "App Development Cost", "CRM price", "ERP package pricing"],
  alternates: {
    canonical: "https://codekap.in/pricing",
  }
};

export default function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-grow pt-8">
        {/* Packages Grid */}
        <PricingSection />

        {/* Spec Comparison Table */}
        <FeatureComparison />
        
        {/* FAQs */}
        <FAQSection />

        {/* Action Call */}
        <CTA />
      </main>

      <Footer />
    </div>
  );
}
