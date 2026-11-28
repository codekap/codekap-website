import React from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import PressClient from "@/components/press/press-client";
import CTA from "@/components/cta";

export const metadata = {
  title: "Press & Media Center | CodeKap",
  description: "Read media coverage, featured articles, interviews and press releases about CodeKap across India's leading digital publications.",
  keywords: ["CodeKap Press", "Hindustan Business Times", "Startup India press", "ESHN News", "Indian Prime Bulletin"],
  alternates: {
    canonical: "https://codekap.in/press",
  }
};

export default function PressPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-grow">
        {/* Premium Interactive Newsroom App */}
        <PressClient />

        {/* Global Action Banner */}
        <CTA />
      </main>

      <Footer />
    </div>
  );
}
