import React from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SectionHeader from "@/components/ui/sectionHeader";
import { HelpCircle, ShieldAlert } from "lucide-react";
import { Card } from "@/components/ui/card";
import FadeUp from "@/animations/fadeUp";

export default function KnowledgeBasePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-grow pt-36 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            subtitle="Documentation"
            title="CodeKap Knowledge Base"
            description="Access our technical reference guides, cloud deployment instructions, and product management blueprints."
            className="mb-16"
          />

          <FadeUp className="max-w-md mx-auto">
            <Card variant="spotlight" className="p-10 border border-gray-100 shadow-2xl bg-white text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center text-gold mx-auto animate-pulse">
                <HelpCircle className="h-8 w-8" />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-headline font-extrabold text-primary">Knowledge Base Coming Soon</h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  We are indexing our internal software architecture design docs and engineering best practices to launch a public knowledge directory.
                </p>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-xxs font-mono font-bold text-gray-400 border-t border-gray-50 pt-4">
                <ShieldAlert className="h-4.5 w-4.5 text-gold shrink-0" />
                <span>INDEXING CORE BLUEPRINTS</span>
              </div>
            </Card>
          </FadeUp>
        </div>
      </main>

      <Footer />
    </div>
  );
}
