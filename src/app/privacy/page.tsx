import React from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SectionHeader from "@/components/ui/sectionHeader";
import FadeUp from "@/animations/fadeUp";
import { companyDetails } from "@/content/company";
import { contactDetails } from "@/content/contact";

export const metadata = {
  title: "Privacy Policy | CodeKap",
  description: "Learn how CODEKAPS DIGITAL INNOVATIONS PRIVATE LIMITED protects your personal information and project data.",
  alternates: {
    canonical: "https://codekap.in/privacy",
  }
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-grow pt-36 pb-20">
        <div className="max-w-3xl mx-auto px-6">
          <FadeUp delay={0.05}>
            <SectionHeader
              subtitle="Legal & Compliance"
              title="Privacy Policy"
              align="left"
              className="mb-12"
            />
          </FadeUp>

          <FadeUp delay={0.1} className="prose prose-sm max-w-none text-text-muted space-y-6 text-xs md:text-sm leading-relaxed font-medium">
            <p className="text-[10px] font-mono text-gold uppercase tracking-wider">Last updated: April 2025</p>

            <p>
              At <strong>{companyDetails.legalName}</strong> (referred to as "CodeKap", "we", "us", or "our"), safeguarding your privacy is of paramount importance. This Privacy Policy details how we collect, process, utilize, and protect your information when you visit our website <a href="https://codekap.in" className="text-gold underline">www.codekap.in</a> and use our custom software solutions, websites, mobile applications, and consultancy services.
            </p>

            <h3 className="text-base font-headline font-black text-primary pt-4 border-t border-gray-50">1. Information We Collect</h3>
            <p>
              We collect information that is necessary to process consultations, respond to queries, evaluate job applications, and deliver custom technical project milestones:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Personal Data</strong>: Name, company name, primary email address, operational office address, contact phone number, and GSTIN numbers (if applicable).</li>
              <li><strong>Consultations & Bookings</strong>: Date, time, timezone, and project description notes shared during booking.</li>
              <li><strong>Careers & Resumes</strong>: Education records, professional experience, portfolio URLs, social profiles (LinkedIn, GitHub), and uploaded resume documents (PDF, DOC, DOCX format).</li>
              <li><strong>System Diagnostics & Lead capture data</strong>: Website URLs, calculated cost summaries, and performance logs generated through our Website Analyzer tool or interactive chatbot queries.</li>
              <li><strong>Cookies and Analytics</strong>: IP address, device viewport, browser type, referring paths, and interactions tracked via Google Analytics.</li>
            </ul>

            <h3 className="text-base font-headline font-black text-primary pt-4 border-t border-gray-50">2. How We Use Your Information</h3>
            <p>
              We utilize collected datasets to optimize development cycles, evaluate applications, and support clients:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>To schedule technical strategy consultation calls and send calendar alerts.</li>
              <li>To process job applications, evaluate candidate credentials, and contact applicants regarding employment opportunities.</li>
              <li>To send software project staging preview links and GitHub invitations.</li>
              <li>To issue tax invoices compliant with Indian Corporate Law.</li>
              <li>To run automated diagnostic checks on client website speeds.</li>
            </ul>

            <h3 className="text-base font-headline font-black text-primary pt-4 border-t border-gray-50">3. Data Security and Confidentiality</h3>
            <p>
              All customer codebases and transactional details are guarded with strict confidentiality guidelines. Private keys, database credentials, and vectorized AI logs are hosted within secure isolated AWS / Vercel servers.
            </p>

            <h3 className="text-base font-headline font-black text-primary pt-4 border-t border-gray-50">4. Sharing of Data</h3>
            <p>
              We do not sell, rent, or trade your personal details with third-party advertising companies. Data is only shared with trusted service infrastructure endpoints (e.g., Stripe / Razorpay for billing gateways, AWS hosting nodes) to facilitate essential software operations.
            </p>

            <h3 className="text-base font-headline font-black text-primary pt-4 border-t border-gray-50">5. Corporate Details & Support</h3>
            <p>
              If you have any questions or require data erasure, please contact us at:
            </p>
            <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 font-mono text-xxs space-y-1">
              <p className="font-bold text-primary text-xs">{companyDetails.legalName}</p>
              <p>Registered Office: {contactDetails.addressRegistered}</p>
              <p>Operational Office: {contactDetails.addressCorporate}</p>
              <p>Primary Email: {contactDetails.emailPrimary}</p>
              <p>CIN: {companyDetails.cin}</p>
            </div>
          </FadeUp>
        </div>
      </main>

      <Footer />
    </div>
  );
}
