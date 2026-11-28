import React from "react";
import Loader from "@/components/loader";
import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import TechMarquee from "@/components/tech-stack/marquee";
import WhyChooseUs from "@/components/why-choose";
import Services from "@/components/services";
import AiAutomation from "@/components/ai-automation";
import FlagshipProducts from "@/components/flagship-products-section";
import KairoAnnouncementSection from "@/components/kairo-section";
import Portfolio from "@/components/portfolio";
import WebsiteTools from "@/components/website-tools-section";
import ClientMarquee from "@/components/portfolio/marquee";
import PressMentions from "@/components/press-mentions";
import CTA from "@/components/cta";
import Footer from "@/components/footer";

export default function HomePage() {
  return (
    <>
      {/* Premium Loader Experiences */}
      <Loader />

      {/* Main Page Layout */}
      <Navbar />
      
      <main className="flex-grow">
        {/* 1. Hero banner section with dashboard mockup */}
        <Hero />

        {/* Dynamic auto-scrolling tech marquee separator */}
        <TechMarquee />

        {/* 2. Why Businesses Choose CodeKap */}
        <WhyChooseUs />

        {/* 3. Services preview cards */}
        <Services />

        {/* AI calling agents & automation capabilities */}
        <AiAutomation />

        {/* 4. Flagship Products preview */}
        <FlagshipProducts />

        {/* 4.5. Proprietary Kairo Product Announcement */}
        <KairoAnnouncementSection />

        {/* 5. Vetted Portfolio featured projects */}
        <Portfolio />

        {/* 6. Interactive website tools panel */}
        <WebsiteTools />

        {/* 7. Infinite scrolling client marquee */}
        <ClientMarquee />

        {/* 8. Newspaper masthead press mentions */}
        <PressMentions />

        {/* 9. Let's Talk CTA banner */}
        <CTA />
      </main>

      <Footer />
    </>
  );
}
