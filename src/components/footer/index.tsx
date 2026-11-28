import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { companyDetails } from "@/content/company";
import { contactDetails } from "@/content/contact";
import { socialLinks } from "@/content/social";
import { footerLinks } from "@/content/navigation";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-white border-t border-gray-150 pt-20 pb-10 overflow-hidden z-10 select-none">
      {/* Decorative background gradient */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
        
        {/* Column 1: Brand & Compliance (Span 3) */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <div className="relative w-8 h-8 rounded-full overflow-hidden border border-gold/30">
              <Image
                src="/images/logo.jpg"
                alt="CodeKap Logo"
                fill
                sizes="32px"
                className="object-cover"
              />
            </div>
            <span className="font-headline font-extrabold text-xl text-primary tracking-tight">
              Code<span className="text-gold">Kap</span>
            </span>
          </div>
          
          <p className="text-xs text-text-muted leading-relaxed pr-2 font-medium">
            {companyDetails.legalName} is a certified technology enterprise building web platforms, mobile software systems, custom ERP engines, and automated AI workflows.
          </p>

          <div className="text-[10px] text-text-muted/80 space-y-1 font-mono font-bold pt-2 border-t border-gray-100">
            <p className="font-headline font-black text-primary text-[11px] mb-1">Entity Credentials</p>
            <p>CIN: {companyDetails.cin}</p>
            <p>PAN: {companyDetails.pan}</p>
            <p>MSME: {companyDetails.msme}</p>
            <p>DPIIT Reg: {companyDetails.dpiit}</p>
            <p>ISO Cert: {companyDetails.iso}</p>
          </div>
        </div>

        {/* Dynamic Navigation Columns (Span 2 each, 3 columns total = 6) */}
        {footerLinks.map((section) => (
          <div key={section.title} className="lg:col-span-2">
            <h4 className="font-headline font-black text-primary text-xs uppercase tracking-widest mb-6">
              {section.title}
            </h4>
            <ul className="space-y-3.5">
              {section.links.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-xs font-bold text-text-muted hover:text-gold transition-colors block"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Column 4: Contact & SLAs (Span 3) */}
        <div className="lg:col-span-3 space-y-6">
          <div>
            <h4 className="font-headline font-black text-primary text-xs uppercase tracking-widest mb-6">Connect Operations</h4>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Clock className="h-4.5 w-4.5 text-gold shrink-0 mt-0.5" />
                <div className="text-xs text-text-muted leading-tight font-medium">
                  <span className="font-bold text-primary block">Working Hours:</span>
                  <span>{contactDetails.workingHours}</span>
                  <span className="font-extrabold text-emerald-600 block mt-1">SLA Response: Under 2 Hours</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="h-4.5 w-4.5 text-gold shrink-0" />
                <div className="text-xs text-text-muted">
                  <a href={`mailto:${contactDetails.emailPrimary}`} className="hover:text-gold block font-bold">
                    {contactDetails.emailPrimary}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-4.5 w-4.5 text-gold shrink-0" />
                <a href={`tel:${contactDetails.phoneRaw}`} className="text-xs font-bold text-text-muted hover:text-gold">
                  {contactDetails.phone}
                </a>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="h-4.5 w-4.5 text-gold shrink-0 mt-0.5" />
                <div className="text-[10px] text-text-muted leading-relaxed">
                  <span className="font-bold text-primary block">Registered Office:</span>
                  <span>{contactDetails.addressRegistered}, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 pt-4 border-t border-gray-100 text-xs">
            <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-gold font-bold">LinkedIn</a>
            <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-gold font-bold">Instagram</a>
            <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-gold font-bold">Facebook</a>
            <a href={socialLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="text-[#25D366] font-bold">WhatsApp</a>
          </div>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-gray-400 font-medium">
        <p>© {currentYear} {companyDetails.legalName}. All Rights Reserved.</p>
        <p>Startup India Registration No: {companyDetails.dpiit}</p>
      </div>
    </footer>
  );
}
