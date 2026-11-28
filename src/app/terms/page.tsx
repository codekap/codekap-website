import React from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SectionHeader from "@/components/ui/sectionHeader";
import FadeUp from "@/animations/fadeUp";
import { companyDetails } from "@/content/company";

export const metadata = {
  title: "Terms of Service | CodeKap",
  description: `Read the service delivery guidelines, development terms, and SLA agreements of ${companyDetails.legalName}.`,
  alternates: {
    canonical: "https://codekap.in/terms",
  }
};

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-grow pt-36 pb-20">
        <div className="max-w-3xl mx-auto px-6">
          <FadeUp delay={0.05}>
            <SectionHeader
              subtitle="Legal & Compliance"
              title="Terms of Service"
              align="left"
              className="mb-12"
            />
          </FadeUp>

          <FadeUp delay={0.1} className="prose prose-sm max-w-none text-text-muted space-y-6 text-xs md:text-sm leading-relaxed font-medium">
            <p className="text-[10px] font-mono text-gold uppercase tracking-wider">Last updated: April 2025</p>

            <p>
              Welcome to the website of <strong>{companyDetails.legalName}</strong> (operating as "CodeKap"). By accessing <a href="https://codekap.in" className="text-gold underline">www.codekap.in</a> or hiring us to execute design, web development, mobile applications, custom software, CRM/ERP platforms, AI integrations, or marketing services, you agree to comply with and be bound by the following terms and conditions.
            </p>

            <h3 className="text-base font-headline font-black text-primary pt-4 border-t border-gray-50">1. Project Proposal & Engagement Scope</h3>
            <p>
              All software engineering milestones and design iterations are explicitly outlined in our commercial scope proposals. Any change, feature addition, or scaling request beyond the agreed scope document will be subject to a fresh cost assessment and timeline extension.
            </p>

            <h3 className="text-base font-headline font-black text-primary pt-4 border-t border-gray-50">2. Client Review and Staging Sign-Off</h3>
            <p>
              We provide staging links (e.g., Vercel previews or private IP containers) for code evaluation. The client is responsible for reviewing and verifying the features, content accuracy, and mobile layouts during the review window. Code transfer to production hosting is initiated only after receiving client sign-off.
            </p>

            <h3 className="text-base font-headline font-black text-primary pt-4 border-t border-gray-50">3. Intellectual Property and Source Code Handover</h3>
            <p>
              Upon receiving 100% of the milestone billing payments, the intellectual property, design templates, and full source code of the customized deliverables will be transferred to the client. {companyDetails.legalName} retains ownership of pre-existing core platform modules, framework structures, and reusable components.
            </p>

            <h3 className="text-base font-headline font-black text-primary pt-4 border-t border-gray-50">4. Code Hosting and Third-Party API Billings</h3>
            <p>
              Unless explicitly specified in writing, the cost of hosting nodes (AWS, Google Cloud, Vercel), domain renewals, SMS gateways, and API tokens (such as OpenAI, WhatsApp Cloud API, maps) are to be paid directly by the client under their own credit accounts. We are not liable for service suspensions caused by non-payment of third-party bills.
            </p>

            <h3 className="text-base font-headline font-black text-primary pt-4 border-t border-gray-50">5. Limitation of Liability</h3>
            <p>
              Under no circumstances shall {companyDetails.legalName} be liable for any lost profits, database losses, network hacks, or downtime damages arising from the launch of the deliverables, except as outlined in our active maintenance support SLAs.
            </p>

            <h3 className="text-base font-headline font-black text-primary pt-4 border-t border-gray-50">6. Governing Law and Jurisdiction</h3>
            <p>
              These Terms of Service shall be governed by and construed in accordance with the laws of India. Any legal disputes or claims arising hereunder shall be subject to the exclusive jurisdiction of the competent courts in Bihar, India.
            </p>
          </FadeUp>
        </div>
      </main>

      <Footer />
    </div>
  );
}
