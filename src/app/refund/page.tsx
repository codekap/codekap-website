import React from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SectionHeader from "@/components/ui/sectionHeader";
import FadeUp from "@/animations/fadeUp";
import { companyDetails } from "@/content/company";
import { contactDetails } from "@/content/contact";

export const metadata = {
  title: "Cancellation & Refund Policy | CodeKap",
  description: "Read our project cancellation and milestone payment refund policies at CODEKAPS DIGITAL INNOVATIONS PRIVATE LIMITED.",
  alternates: {
    canonical: "https://codekap.in/refund",
  }
};

export default function RefundPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-grow pt-36 pb-20">
        <div className="max-w-3xl mx-auto px-6">
          <FadeUp delay={0.05}>
            <SectionHeader
              subtitle="Legal & Compliance"
              title="Cancellation & Refund Policy"
              align="left"
              className="mb-12"
            />
          </FadeUp>

          <FadeUp delay={0.1} className="prose prose-sm max-w-none text-text-muted space-y-6 text-xs md:text-sm leading-relaxed">
            <p className="text-[10px] font-mono text-gold uppercase tracking-wider">Last updated: April 2025</p>

            <p>
              This Cancellation and Refund Policy applies to all technology services and customized software platforms supplied by <strong>{companyDetails.legalName}</strong> (operating as "CodeKap").
            </p>

            <h3 className="text-base font-headline font-black text-primary pt-4 border-t border-gray-50">1. Milestone Payments</h3>
            <p>
              Due to the customized nature of software development, B2B engineering, and marketing services, project billings are structured in sequential milestone stages (e.g., 30% advance on signing, 40% on staging delivery, 30% on production launch). 
            </p>
            <p>
              Each milestone payment corresponds to completed developer sprint cycles, design templates, and code assets. Once a milestone payment is received and work has commenced, that specific amount is <strong>non-refundable</strong>.
            </p>

            <h3 className="text-base font-headline font-black text-primary pt-4 border-t border-gray-50">2. Project Cancellation</h3>
            <p>
              Either party may request project cancellation by providing a written notice of at least 7 business days. Upon cancellation:
            </p>
            <ul className="list-disc pl-5 space-y-2 font-medium">
              <li>Work on active developer sprints will cease immediately.</li>
              <li>The client will be billed for all work hours completed up to the date of cancellation notice.</li>
              <li>Any advance deposit left after adjusting completed work hours will be returned to the client within 15 business days.</li>
              <li>All design mockups, source codes, and credentials will remain the property of {companyDetails.legalName} until the final cancellation ledger invoice is cleared.</li>
            </ul>

            <h3 className="text-base font-headline font-black text-primary pt-4 border-t border-gray-50">3. Support Subscriptions</h3>
            <p>
              Monthly SEO retention retainers, performance marketing ads management, and cloud maintenance subscriptions require a cancellation notice of 15 days. Refunds are not issued for partial months or unused ad budget balances that are already loaded in Google/Meta ad accounts.
            </p>

            <h3 className="text-base font-headline font-black text-primary pt-4 border-t border-gray-50">4. Contact & Support</h3>
            <p>
              For cancellation requests or invoice queries, please contact our accounts department at <a href={`mailto:${contactDetails.emailPrimary}`} className="text-gold underline font-bold">{contactDetails.emailPrimary}</a>.
            </p>
          </FadeUp>
        </div>
      </main>

      <Footer />
    </div>
  );
}
