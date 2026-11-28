"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Mail } from "lucide-react";
import FadeUp from "@/animations/fadeUp";
import SectionHeader from "@/components/ui/sectionHeader";
import { Card } from "@/components/ui/card";
import { team } from "@/content/team";

export default function Team() {
  const [selectedDept, setSelectedDept] = useState<string>("All");
  const [tappedMember, setTappedMember] = useState<string | null>(null);
  
  const depts = ["All", "Leadership", "Engineering", "Design", "Marketing", "Sales"];

  const filteredTeam = selectedDept === "All" 
    ? team 
    : team.filter(member => member.department === selectedDept);

  return (
    <section className="py-24 bg-white relative z-10" id="team">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          subtitle="Our Team"
          title="The Architects Behind Your Digital Products"
          description="A vetted assembly of software engineers, cloud architects, product managers, and conversion strategists."
          className="mb-12"
        />

        {/* Department Filters */}
        <FadeUp delay={0.1}>
          <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
            {depts.map((dept) => (
              <button
                key={dept}
                onClick={() => {
                  setSelectedDept(dept);
                  setTappedMember(null);
                }}
                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider border-2 transition-all duration-300 active:scale-95 ${
                  selectedDept === dept
                    ? "bg-primary text-white border-primary"
                    : "bg-transparent text-primary/70 border-gray-100 hover:border-primary/30"
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
        </FadeUp>

        {/* Team Members Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {filteredTeam.map((member, idx) => {
            const isTapped = tappedMember === member.id;
            return (
              <FadeUp key={member.id} delay={idx * 0.08}>
                <Card 
                  variant="spotlight" 
                  className="group flex flex-col h-full hover:shadow-xl duration-500 cursor-pointer"
                  onClick={() => setTappedMember(isTapped ? null : member.id)}
                >
                  {/* Avatar Frame */}
                  <div className="aspect-square relative w-full overflow-hidden bg-gray-50 border-b border-gray-100">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className={`object-cover transition-all duration-500 ${
                        isTapped 
                          ? "grayscale-0 scale-102" 
                          : "grayscale group-hover:grayscale-0 group-hover:scale-102"
                      }`}
                    />
                    
                    {/* Department Tag Overlay */}
                    <span className="absolute top-4 right-4 bg-primary/80 backdrop-blur text-white text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded border border-white/10 z-10">
                      {member.department}
                    </span>
                  </div>

                  {/* Info */}
                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      <h4 className="text-lg font-headline font-extrabold text-primary mb-1">
                        {member.name}
                      </h4>
                      <p className="text-xs font-bold text-gold uppercase tracking-wider mb-3">
                        {member.role}
                      </p>
                      <p className="text-xs text-text-muted leading-relaxed">
                        {member.bio}
                      </p>
                    </div>

                    {/* Mail icon */}
                    <div className={`pt-4 mt-4 border-t border-gray-50 flex items-center gap-2 text-[10px] font-bold transition-colors ${
                      isTapped ? "text-gold" : "text-gray-400 group-hover:text-gold"
                    }`}>
                      <Mail className="h-3.5 w-3.5" />
                      <span>{member.email}</span>
                    </div>
                  </div>
                </Card>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
