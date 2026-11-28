import { Metadata } from "next";
import { companyDetails } from "@/content/company";

export const metadata: Metadata = {
  title: "Book Free Consultation & Contact | CodeKap",
  description: `Schedule a technical strategy call, request custom software proposals, or connect with ${companyDetails.legalName}.`,
  keywords: ["Contact CodeKap", "Software Proposal", "Consultation", "Zirakpur office", "Munger office"],
  alternates: {
    canonical: "https://codekap.in/contact",
  }
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
