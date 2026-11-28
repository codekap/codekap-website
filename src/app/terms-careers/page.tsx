import React from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SectionHeader from "@/components/ui/sectionHeader";
import { companyDetails } from "@/content/company";

export const metadata = {
  title: "Careers Terms & Conditions | CodeKap",
  description: "Terms and conditions governing recruitment applications, candidate credentials, and portfolio reviews at CodeKap.",
  alternates: {
    canonical: "https://codekap.in/terms-careers",
  }
};

export default function CareersTermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-grow pt-36 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          <SectionHeader
            subtitle="Recruitment Terms"
            title="Careers Terms & Conditions"
            description="Please read these terms carefully before submitting your application. By applying, you agree to these guidelines."
            className="mb-12 text-left"
          />

          <div className="space-y-6 text-sm text-text-muted leading-relaxed font-medium">
            <section className="space-y-2">
              <h3 className="text-base font-bold text-primary">1. Accuracy of Submitted Credentials</h3>
              <p>
                By submitting an application to {companyDetails.legalName} ("CodeKap"), you warrant that all information, education logs, experience records, portfolio references, and resume documents are completely authentic, truthful, and owned by you. Providing fraudulent information will result in immediate disqualification from current and future roles.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="text-base font-bold text-primary">2. Secure Evaluation of Portfolios and Code</h3>
              <p>
                CodeKap processes candidates' portfolios, GitHub links, and evaluation tasks solely for recruitment purposes. We respect intellectual property and do not claim ownership or distribute candidate code submissions to third-party clients.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="text-base font-bold text-primary">3. Secure File Retention</h3>
              <p>
                Your uploaded resume documents (PDF, DOC, DOCX format) are stored securely on our private cloud server endpoints and are accessible only by authorized HR personnel and technical team leads. Resumes are retained for up to 180 days to review candidates against upcoming roles, after which they are safely purged.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="text-base font-bold text-primary">4. No Promise of Employment or Immediate Review</h3>
              <p>
                Submitting an application, scheduling an initial chat, or completing an evaluation task does not constitute an offer, contract, or promise of employment by CodeKap. Evaluation cycles depend entirely on active department pipelines.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="text-base font-bold text-primary">5. Contact and Communications Consent</h3>
              <p>
                By sharing your contact details, you consent to receive recruitment-related emails, phone calls, or WhatsApp messages from CodeKap's talent acquisition team. You may request to withdraw your application or delete your data at any time by contacting our support channels.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
