import type { Metadata } from "next";
import { Inter, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import LayoutWrapper from "@/components/layout-wrapper";
import { companyDetails } from "@/content/company";
import { contactDetails } from "@/content/contact";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${companyDetails.name} | Premium Software Development & SaaS Platforms`,
  description: `${companyDetails.name} (${companyDetails.legalName}) builds high-performance websites, custom SaaS platforms, native mobile apps, and intelligent AI automation workflows.`,
  keywords: ["Next.js Website", "SaaS Development", "AI Automation", "Web Development Company India", "Mobile App Development", "LMS", "ERP"],
  authors: [{ name: companyDetails.legalName }],
  alternates: {
    canonical: "https://codekap.in",
  },
  openGraph: {
    title: `${companyDetails.name} | Scalable Software, SaaS Platforms & Digital Solutions`,
    description: `Enterprise-grade web architectures, SaaS platforms, and intelligent workflow automations by ${companyDetails.legalName}.`,
    url: "https://codekap.in",
    siteName: companyDetails.name,
    images: [
      {
        url: "https://codekap.in/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "CodeKap — Your Vision. Our Code. Software • AI • SaaS • Digital Transformation",
      }
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${companyDetails.name} | Scalable Software, SaaS Platforms & Digital Solutions`,
    description: "Enterprise-grade technology solutions for growth-focused organizations.",
    images: ["https://codekap.in/images/og-image.jpg"],
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://codekap.in/#organization",
      "name": companyDetails.legalName,
      "alternateName": companyDetails.name,
      "url": "https://codekap.in",
      "logo": "https://codekap.in/images/logo.jpg",
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "telephone": `+91-${contactDetails.phoneRaw.replace("+91", "")}`,
          "contactType": "customer service",
          "email": contactDetails.emailPrimary,
          "availableLanguage": ["en", "hi"]
        }
      ],
      "sameAs": [
        "https://www.facebook.com/codekap",
        "https://www.linkedin.com/company/codekap"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://codekap.in/#website",
      "url": "https://codekap.in",
      "name": companyDetails.name,
      "description": "Building Scalable Software, SaaS Platforms & Digital Solutions for Modern Businesses.",
      "publisher": {
        "@id": "https://codekap.in/#organization"
      }
    },
    {
      "@type": "LocalBusiness",
      "@id": "https://codekap.in/#localbusiness",
      "name": `${companyDetails.name} Zirakpur`,
      "image": "https://codekap.in/images/logo.jpg",
      "telephone": contactDetails.phone,
      "email": contactDetails.emailPrimary,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Zirakpur",
        "addressLocality": "SAS Nagar",
        "addressRegion": "Punjab",
        "postalCode": "140603",
        "addressCountry": "IN"
      }
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${hankenGrotesk.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white">
        <LayoutWrapper>
          {children}
        </LayoutWrapper>
      </body>
    </html>
  );
}
