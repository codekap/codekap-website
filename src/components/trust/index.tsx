import React from "react";
import { CheckCircle2 } from "lucide-react";
import { companyDetails } from "@/content/company";
import { statistics } from "@/content/statistics";

export default function TrustSection() {
  const trustTags = [
    `${statistics.businessesServed.value} ${statistics.businessesServed.label}`,
    "Startup India Recognized",
    "Private Limited Company",
    `ISO ${companyDetails.iso.split("/")[0] || "9001:2015"} Certified`,
    "MSME Registered"
  ];

  return (
    <section className="py-10 bg-gray-50/50 border-y border-gray-100 relative z-10" id="trust">
      <div className="max-w-7xl mx-auto px-6">
        {/* Centered horizontal trust row */}
        <div className="w-full overflow-hidden">
          <div className="flex flex-wrap md:flex-nowrap justify-center items-center gap-6 md:gap-12">
            {trustTags.map((tag, idx) => (
              <div key={idx} className="flex items-center gap-2.5 shrink-0">
                <CheckCircle2 className="h-4 w-4 text-gold shrink-0" />
                <span className="text-[10px] sm:text-xs font-headline font-bold text-primary uppercase tracking-wider">
                  {tag}
                </span>
                {idx !== trustTags.length - 1 && (
                  <span className="hidden md:inline text-gray-300 select-none ml-2">•</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
