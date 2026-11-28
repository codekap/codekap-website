"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SectionHeader from "@/components/ui/sectionHeader";
import { Award, Heart, Shield, Briefcase, GraduationCap, X, Loader2, CheckCircle2, Upload } from "lucide-react";
import { Card } from "@/components/ui/card";
import FadeUp from "@/animations/fadeUp";
import Button from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

export default function CareersPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [appType, setAppType] = useState<"job" | "internship">("job");
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [applicationSuccess, setApplicationSuccess] = useState(false);
  const [error, setError] = useState("");

  // Form Fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("Frontend Development");
  const [education, setEducation] = useState("");
  const [experience, setExperience] = useState("");
  const [duration, setDuration] = useState("3 Months");
  const [message, setMessage] = useState("");
  const [portfolio, setPortfolio] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [github, setGithub] = useState("");
  const [termsAgreed, setTermsAgreed] = useState(false);
  
  // Honeypot anti-spam trap
  const [honeypot, setHoneypot] = useState("");

  // Resume file state
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeBase64, setResumeBase64] = useState("");
  const [resumeFilename, setResumeFilename] = useState("");
  const [resumeMimeType, setResumeMimeType] = useState("");

  const values = [
    { title: "Remote-First Flex", desc: "Work from anywhere in India with flexible scheduling core hours.", icon: Heart },
    { title: "Continuous Learning", desc: "Annual education budget for certifications, books, and courses.", icon: Award },
    { title: "Standard Insurance", desc: "Comprehensive health and wellness packages for employees.", icon: Shield }
  ];

  const roles = [
    "Business Development",
    "Digital Marketing",
    "Frontend Development",
    "Backend Development",
    "Mobile App Development",
    "UI/UX",
    "Content",
    "Other"
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError("");
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setError("File size exceeds 5MB limit.");
      return;
    }

    const allowedExtensions = [".pdf", ".doc", ".docx"];
    const fileExt = file.name.substring(file.name.lastIndexOf(".")).toLowerCase();
    const allowedMimes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ];

    if (!allowedMimes.includes(file.type) && !allowedExtensions.includes(fileExt)) {
      setError("Only PDF, DOC, and DOCX files are allowed.");
      return;
    }

    setResumeFile(file);
    setResumeFilename(file.name);
    setResumeMimeType(file.type);

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = (reader.result as string).split(",")[1];
      setResumeBase64(base64String);
    };
    reader.readAsDataURL(file);
  };

  const handleNextStep = () => {
    setError("");
    if (step === 1) {
      if (!name || !email || !phone) {
        setError("Please fill in Name, Email, and Phone number.");
        return;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        setError("Please enter a valid email address.");
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!education) {
        setError("Please fill in the Education field.");
        return;
      }
      if (appType === "job" && !experience) {
        setError("Please fill in the Experience field.");
        return;
      }
      if (!resumeFile) {
        setError("Please upload a PDF/DOC/DOCX resume file.");
        return;
      }
      setStep(3);
    }
  };

  const handleBackStep = () => {
    setError("");
    setStep(prev => Math.max(1, prev - 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) {
      setModalOpen(false);
      return;
    }

    if (!termsAgreed) {
      setError("You must agree to CodeKap's Terms & Privacy Policy to submit.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/careers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: appType,
          name,
          email,
          phone,
          role,
          education,
          experience: appType === "job" ? experience : "0",
          duration: appType === "internship" ? duration : undefined,
          message,
          portfolio,
          linkedin,
          github,
          resumeBase64,
          resumeFilename,
          resumeMimeType,
          termsAgreed
        })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to submit application.");
      }

      setApplicationSuccess(true);
      setStep(4);
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  const handleOpenModal = (type: "job" | "internship") => {
    setAppType(type);
    setStep(1);
    setError("");
    setApplicationSuccess(false);
    setName("");
    setEmail("");
    setPhone("");
    setRole("Frontend Development");
    setEducation("");
    setExperience("");
    setDuration("3 Months");
    setMessage("");
    setPortfolio("");
    setLinkedin("");
    setGithub("");
    setTermsAgreed(false);
    setResumeFile(null);
    setResumeBase64("");
    setResumeFilename("");
    setResumeMimeType("");
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-grow pt-36 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            subtitle="Grow With Us"
            title="Careers &amp; Internships at CodeKap"
            description="We build high-performance software products and digital innovations. Join our team of vetted remote engineers and designers."
            className="mb-16"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-6xl mx-auto">
            {/* Left side: Why work here */}
            <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
              <div className="space-y-6">
                <h3 className="text-xl font-headline font-extrabold text-primary">Why CodeKap?</h3>
                <p className="text-sm text-text-muted leading-relaxed font-semibold">
                  At CodeKap, we believe in a culture of high engineering standards, complete transparency, and balanced remote environments. We prioritize quality deliverables over administrative overhead.
                </p>

                <div className="space-y-4 pt-4">
                  {values.map((val) => {
                    const IconComp = val.icon;
                    return (
                      <div key={val.title} className="flex gap-4 font-medium">
                        <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center text-gold shrink-0">
                          <IconComp className="h-5 w-5" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-primary">{val.title}</h4>
                          <p className="text-xs text-text-muted mt-1 leading-relaxed">{val.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Direct email queries box */}
              <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100 text-xs space-y-2">
                <h4 className="font-bold text-primary">HR &amp; Careers Queries</h4>
                <p className="text-text-muted">
                  For active applications updates or custom recruitment queries, reach our recruitment desk directly.
                </p>
                <a href="mailto:hr@codekap.in" className="text-sm font-extrabold text-gold hover:underline block font-mono">
                  hr@codekap.in
                </a>
              </div>
            </div>

            {/* Right side: Dual CTAs */}
            <div className="lg:col-span-7 flex flex-col gap-6 justify-center">
              {/* Card 1: Job Applications */}
              <FadeUp>
                <Card variant="spotlight" className="p-8 border border-gray-100 shadow-xl bg-white flex flex-col sm:flex-row justify-between items-center gap-6">
                  <div className="space-y-2 text-center sm:text-left flex-grow">
                    <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center text-gold mx-auto sm:mx-0">
                      <Briefcase className="h-5.5 w-5.5" />
                    </div>
                    <h3 className="text-lg font-headline font-extrabold text-primary pt-2">Apply for a Job</h3>
                    <p className="text-xs text-text-muted max-w-sm leading-relaxed font-semibold">
                      For professionals with engineering, design, or marketing experience seeking full-time roles.
                    </p>
                  </div>
                  <Button
                    variant="gold"
                    size="md"
                    onClick={() => handleOpenModal("job")}
                    className="shrink-0 font-bold uppercase tracking-wider text-[10px] px-6"
                  >
                    Apply for Job
                  </Button>
                </Card>
              </FadeUp>

              {/* Card 2: Internship Applications */}
              <FadeUp>
                <Card variant="spotlight" className="p-8 border border-gray-100 shadow-xl bg-white flex flex-col sm:flex-row justify-between items-center gap-6">
                  <div className="space-y-2 text-center sm:text-left flex-grow">
                    <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center text-gold mx-auto sm:mx-0">
                      <GraduationCap className="h-5.5 w-5.5" />
                    </div>
                    <h3 className="text-lg font-headline font-extrabold text-primary pt-2">Apply for Internship</h3>
                    <p className="text-xs text-text-muted max-w-sm leading-relaxed font-semibold">
                      For college graduates or final-year students looking to intern and learn under expert mentorship.
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="md"
                    onClick={() => handleOpenModal("internship")}
                    className="shrink-0 font-bold uppercase tracking-wider text-[10px] px-6"
                  >
                    Apply for Internship
                  </Button>
                </Card>
              </FadeUp>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      {/* Careers Modal Application */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-lg bg-white border border-gray-100 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto"
            >
              <button 
                onClick={() => setModalOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-gray-100 transition-colors text-primary"
                aria-label="Close career application modal"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold bg-gold/15 text-gold px-2.5 py-1 rounded">
                    Step {step} of 3
                  </span>
                  <span className="text-[10px] font-bold text-primary uppercase tracking-wider">
                    {appType === "internship" ? "CodeKap Internship" : "CodeKap Job Application"}
                  </span>
                </div>
                <h3 className="text-xl font-headline font-extrabold text-primary">
                  {appType === "internship" ? "Apply for Internship" : "Apply for Job"}
                </h3>
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-100 text-xxs font-bold text-red-600">
                  {error}
                </div>
              )}

              {/* Step 1: Personal Details */}
              {step === 1 && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label htmlFor="cName" className="text-[10px] font-bold uppercase tracking-wider text-primary">Full Name *</label>
                    <input
                      type="text"
                      id="cName"
                      placeholder="Aman Kapoor"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-150 bg-gray-50 focus:border-gold/50 focus:bg-white outline-none transition-all text-xs text-primary"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="cEmail" className="text-[10px] font-bold uppercase tracking-wider text-primary">Email Address *</label>
                      <input
                        type="email"
                        id="cEmail"
                        placeholder="aman@codekap.in"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-150 bg-gray-50 focus:border-gold/50 focus:bg-white outline-none transition-all text-xs text-primary"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="cPhone" className="text-[10px] font-bold uppercase tracking-wider text-primary">Mobile Number *</label>
                      <input
                        type="tel"
                        id="cPhone"
                        placeholder="+91 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-150 bg-gray-50 focus:border-gold/50 focus:bg-white outline-none transition-all text-xs text-primary"
                      />
                    </div>
                  </div>

                  {appType === "job" ? (
                    <div className="space-y-1.5">
                      <label htmlFor="cRole" className="text-[10px] font-bold uppercase tracking-wider text-primary">Role Applying For *</label>
                      <select
                        id="cRole"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-150 bg-gray-50 focus:border-gold/50 focus:bg-white outline-none transition-all text-xs text-primary"
                      >
                        {roles.map(r => (
                          <option key={r} value={r}>{r}</option>
                        ))}
                      </select>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label htmlFor="cRole" className="text-[10px] font-bold uppercase tracking-wider text-primary">Internship Area *</label>
                        <select
                          id="cRole"
                          value={role}
                          onChange={(e) => setRole(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-150 bg-gray-50 focus:border-gold/50 focus:bg-white outline-none transition-all text-xs text-primary"
                        >
                          {roles.map(r => (
                            <option key={r} value={r}>{r}</option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-1.5">
                        <label htmlFor="cDuration" className="text-[10px] font-bold uppercase tracking-wider text-primary">Preferred Duration *</label>
                        <select
                          id="cDuration"
                          value={duration}
                          onChange={(e) => setDuration(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-150 bg-gray-50 focus:border-gold/50 focus:bg-white outline-none transition-all text-xs text-primary"
                        >
                          <option value="3 Months">3 Months</option>
                          <option value="6 Months">6 Months</option>
                          <option value="Flexible">Flexible</option>
                        </select>
                      </div>
                    </div>
                  )}

                  <div className="pt-2 flex justify-end">
                    <Button variant="gold" size="md" onClick={handleNextStep}>
                      Next Step
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 2: Credentials and Resume */}
              {step === 2 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="cEducation" className="text-[10px] font-bold uppercase tracking-wider text-primary">Highest Education *</label>
                      <input
                        type="text"
                        id="cEducation"
                        placeholder="B.Tech, MCA, etc."
                        value={education}
                        onChange={(e) => setEducation(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-150 bg-gray-50 focus:border-gold/50 focus:bg-white outline-none transition-all text-xs text-primary"
                      />
                    </div>
                    {appType === "job" && (
                      <div className="space-y-1.5">
                        <label htmlFor="cExp" className="text-[10px] font-bold uppercase tracking-wider text-primary">Experience (Years) *</label>
                        <input
                          type="number"
                          id="cExp"
                          min="0"
                          placeholder="3"
                          value={experience}
                          onChange={(e) => setExperience(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-150 bg-gray-50 focus:border-gold/50 focus:bg-white outline-none transition-all text-xs text-primary"
                        />
                      </div>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="cPortfolio" className="text-[10px] font-bold uppercase tracking-wider text-primary">Portfolio URL (Optional)</label>
                    <input
                      type="url"
                      id="cPortfolio"
                      placeholder="https://myportfolio.com"
                      value={portfolio}
                      onChange={(e) => setPortfolio(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-150 bg-gray-50 focus:border-gold/50 focus:bg-white outline-none transition-all text-xs text-primary"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="cLinkedin" className="text-[10px] font-bold uppercase tracking-wider text-primary">LinkedIn Profile (Optional)</label>
                      <input
                        type="url"
                        id="cLinkedin"
                        placeholder="https://linkedin.com/in/..."
                        value={linkedin}
                        onChange={(e) => setLinkedin(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-150 bg-gray-50 focus:border-gold/50 focus:bg-white outline-none transition-all text-xs text-primary"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="cGithub" className="text-[10px] font-bold uppercase tracking-wider text-primary">GitHub Profile (Optional)</label>
                      <input
                        type="url"
                        id="cGithub"
                        placeholder="https://github.com/..."
                        value={github}
                        onChange={(e) => setGithub(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-150 bg-gray-50 focus:border-gold/50 focus:bg-white outline-none transition-all text-xs text-primary"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="cMsg" className="text-[10px] font-bold uppercase tracking-wider text-primary">Short Message / Overview</label>
                    <textarea
                      id="cMsg"
                      rows={2}
                      placeholder={appType === "internship" ? "Why do you want to intern at CodeKap?" : "Key highlights of your experience..."}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-150 bg-gray-50 focus:border-gold/50 focus:bg-white outline-none transition-all text-xs text-primary resize-none"
                    />
                  </div>

                  {/* Resume Upload Frame */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-primary block">Upload Resume (PDF, DOC, DOCX up to 5MB) *</span>
                    <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 hover:border-gold/30 rounded-2xl p-4 cursor-pointer transition-colors bg-gray-50">
                      <Upload className="h-6 w-6 text-gray-400 mb-2" />
                      <span className="text-xxs font-bold text-primary">
                        {resumeFile ? resumeFile.name : "Click to select or drag file"}
                      </span>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <div className="pt-2 flex justify-between">
                    <Button variant="outline" size="md" onClick={handleBackStep}>
                      Back
                    </Button>
                    <Button variant="gold" size="md" onClick={handleNextStep}>
                      Next Step
                    </Button>
                  </div>
                </div>
              )}

              {/* Step 3: Terms Checkbox & Final Submission */}
              {step === 3 && (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <input 
                    type="text" 
                    value={honeypot} 
                    onChange={(e) => setHoneypot(e.target.value)} 
                    className="hidden" 
                    tabIndex={-1} 
                    autoComplete="off" 
                  />

                  <div className="p-5 bg-gray-50 border border-gray-100 rounded-2xl space-y-3 text-xxs font-medium text-text-muted leading-relaxed">
                    <h4 className="font-bold text-primary text-xs">Agreement Statement</h4>
                    <p>
                      By checking the confirmation below, you certify that all information submitted is factual and complete. You authorize CodeKap to process your credentials and contact you regarding recruitment status.
                    </p>
                    <p>
                      Your details will be stored securely and will not be shared with external third-party recruiters. Review our <a href="/privacy" target="_blank" className="text-gold underline font-bold">Privacy Policy</a> and <a href="/terms-careers" target="_blank" className="text-gold underline font-bold">Careers Terms</a>.
                    </p>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <input
                      type="checkbox"
                      id="cTerms"
                      checked={termsAgreed}
                      onChange={(e) => setTermsAgreed(e.target.checked)}
                      className="mt-0.5 rounded border-gray-300 accent-gold text-gold"
                    />
                    <label htmlFor="cTerms" className="text-xxs text-primary font-bold leading-normal cursor-pointer select-none">
                      I confirm that the information provided is accurate and I agree to CodeKap's <a href="/terms-careers" target="_blank" className="text-gold underline font-extrabold">Careers Terms &amp; Conditions</a> &amp; <a href="/privacy" target="_blank" className="text-gold underline font-extrabold">Privacy Policy</a>.
                    </label>
                  </div>

                  <div className="pt-2 flex justify-between">
                    <Button variant="outline" size="md" onClick={handleBackStep} disabled={loading}>
                      Back
                    </Button>
                    <Button type="submit" variant="gold" size="md" disabled={loading}>
                      {loading ? (
                        <>
                          <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        "Submit Application"
                      )}
                    </Button>
                  </div>
                </form>
              )}

              {/* Step 4: Success Message */}
              {step === 4 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6 space-y-6"
                >
                  <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center text-gold mx-auto">
                    <CheckCircle2 className="h-10 w-10 fill-gold/5" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-xl font-headline font-extrabold text-primary">Application Submitted!</h3>
                    <p className="text-xs text-text-muted max-w-sm mx-auto leading-relaxed font-semibold">
                      Thank you for your interest in joining CodeKap. We've successfully received your application. Our recruitment desk will review your profile and contact you shortly.
                    </p>
                  </div>

                  <Button
                    variant="outline"
                    size="md"
                    onClick={() => setModalOpen(false)}
                  >
                    Close Window
                  </Button>
                </motion.div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
