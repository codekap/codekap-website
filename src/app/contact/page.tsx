"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import SectionHeader from "@/components/ui/sectionHeader";
import { Mail, Phone, MapPin, Send, CheckCircle2, Loader2, Calendar, Clock, X } from "lucide-react";
import { Card } from "@/components/ui/card";
import Button from "@/components/ui/button";
import FadeUp from "@/animations/fadeUp";
import { motion, AnimatePresence } from "framer-motion";
import FAQSection from "@/components/faq";
import { companyDetails } from "@/content/company";
import { contactDetails } from "@/content/contact";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [website, setWebsite] = useState("");
  const [message, setMessage] = useState("");
  const [inquiryType, setInquiryType] = useState("general");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  // Honeypot anti-spam traps
  const [honeypot, setHoneypot] = useState("");

  // Meeting Booking scheduler states
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("10:00 AM IST");
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);
  
  // Booking modal form states
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bName, setBName] = useState("");
  const [bEmail, setBEmail] = useState("");
  const [bPhone, setBPhone] = useState("");
  const [bCompany, setBCompany] = useState("");
  const [bRequirement, setBRequirement] = useState("");
  const [bHoneypot, setBHoneypot] = useState("");
  const [bookingError, setBookingError] = useState("");

  const [dates, setDates] = useState<string[]>([]);
  const times = ["10:00 AM IST", "11:30 AM IST", "02:00 PM IST", "03:30 PM IST"];

  // Dynamically generate dates starting from tomorrow, skipping Sundays
  useEffect(() => {
    const list = [];
    const today = new Date();
    let count = 0;
    let daysAdded = 1;
    
    while (count < 4) {
      const nextDate = new Date(today);
      nextDate.setDate(today.getDate() + daysAdded);
      // Skip Sunday (0)
      if (nextDate.getDay() !== 0) {
        list.push(nextDate.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }));
        count++;
      }
      daysAdded++;
    }
    
    setDates(list);
    if (list.length > 0) {
      setSelectedDate(list[0]);
    }
  }, []);

  const handleBookingStart = (e: React.MouseEvent) => {
    e.preventDefault();
    setBookingError("");
    setBookingModalOpen(true);
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (bHoneypot) {
      // Bot detected
      setBookingModalOpen(false);
      return;
    }

    if (!bName || !bEmail || !bPhone) {
      setBookingError("Please fill in all required fields.");
      return;
    }

    setBookingLoading(true);
    setBookingError("");

    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: bName,
          email: bEmail,
          phone: bPhone,
          company: bCompany,
          requirement: bRequirement,
          date: selectedDate,
          time: selectedTime
        })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to create booking.");
      }

      setBookingConfirmed(true);
      setBookingModalOpen(false);
    } catch (err: any) {
      setBookingError(err.message || "Something went wrong. Please try again.");
    } finally {
      setBookingLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) {
      // Bot submission
      return;
    }

    if (!name || !email) return;
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          companyName: company,
          websiteUrl: website || "N/A",
          overallScore: 0,
          scores: {
            inquiryType,
            message
          }
        })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to submit inquiry.");
      }

      setSubmitted(true);
      setName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setWebsite("");
      setMessage("");
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Close modals on ESC
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setBookingModalOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-grow pt-36 pb-0">
        
        {/* Contact Hero */}
        <section className="py-16 max-w-7xl mx-auto px-6">
          <SectionHeader
            subtitle="Start Your Journey"
            title="Request a Strategy Consultation"
            description="Collaborate with CodeKap. Our team will review your digital product requirements and follow up within 24 hours."
            className="mb-16"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-6xl mx-auto">
            {/* Left Column: Direct Links & Info */}
            <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
              <div className="space-y-6">
                <h3 className="text-xl font-headline font-extrabold text-primary">Corporate Contacts</h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  Have questions about our Next.js design lifecycle, Flutter app delivery, or AI workflow automation retainers? Reach out directly.
                </p>

                <div className="space-y-4 pt-4">
                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center text-gold shrink-0">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-gold uppercase tracking-widest">Email Us</p>
                      <a href={`mailto:${contactDetails.emailPrimary}`} className="text-sm font-semibold text-primary hover:text-gold transition-colors">
                        {contactDetails.emailPrimary}
                      </a>
                    </div>
                  </div>

                  {/* Call */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center text-gold shrink-0">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-gold uppercase tracking-widest">Call Us</p>
                      <a href={`tel:${contactDetails.phoneRaw}`} className="text-sm font-semibold text-primary hover:text-gold transition-colors">
                        {contactDetails.phone}
                      </a>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                      <span className="text-sm font-bold">WA</span>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">WhatsApp Chat</p>
                      <a href={contactDetails.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-primary hover:text-emerald-600 transition-colors">
                        Start WhatsApp Chat
                      </a>
                    </div>
                  </div>

                  {/* Corporate Office */}
                  <div className="flex items-start gap-4 pt-2">
                    <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center text-gold shrink-0">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-gold uppercase tracking-widest">Corporate Office</p>
                      <p className="text-xs font-semibold text-primary leading-normal">
                        {contactDetails.addressCorporate}
                      </p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Corporate and Legal Details Box */}
              <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100 text-xxs text-text-muted/80 space-y-1.5 font-medium">
                <p className="font-bold text-primary text-xs">{companyDetails.legalName}</p>
                <p><span className="font-bold text-primary">Registered Office:</span> {contactDetails.addressRegistered}</p>
                <div className="border-t border-gray-200/60 my-2 pt-2 space-y-1 font-mono font-bold">
                  <p>CIN: {companyDetails.cin}</p>
                  <p>PAN: {companyDetails.pan} | MSME: {companyDetails.msme}</p>
                  <p>DPIIT Reg: {companyDetails.dpiit} | ISO Cert: {companyDetails.iso}</p>
                </div>
              </div>
            </div>

            {/* Right Column: Lead Form */}
            <div className="lg:col-span-7">
              <FadeUp>
                <Card variant="spotlight" className="p-5 md:p-10 border border-gray-100 shadow-xl bg-white">
                  {!submitted ? (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      {error && (
                        <div className="p-4 rounded-xl bg-red-50 border border-red-100 text-xs font-semibold text-red-600 mb-4">
                          {error}
                        </div>
                      )}

                      {/* Honeypot anti-spam trap */}
                      <input 
                        type="text" 
                        value={honeypot} 
                        onChange={(e) => setHoneypot(e.target.value)} 
                        className="hidden" 
                        tabIndex={-1} 
                        autoComplete="off" 
                      />

                      <div className="space-y-1.5 mb-6">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-primary">Inquiry Mode:</label>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                          {[
                            { value: "general", label: "General Scope" },
                            { value: "redesign", label: "Redesign Work" },
                            { value: "seo_audit", label: "SEO Audit" },
                            { value: "consultation", label: "Strategy Call" }
                          ].map((item) => (
                            <button
                              key={item.value}
                              type="button"
                              onClick={() => setInquiryType(item.value)}
                              className={`px-3 py-2.5 rounded-lg text-xxs font-bold uppercase tracking-wider border-2 transition-all ${
                                inquiryType === item.value
                                  ? "bg-primary text-white border-primary"
                                  : "bg-transparent text-primary/70 border-gray-100 hover:border-primary/25"
                              }`}
                            >
                              {item.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label htmlFor="name" className="text-[10px] font-bold uppercase tracking-wider text-primary">Full Name *</label>
                          <input
                            type="text"
                            id="name"
                            placeholder="Aman Kapoor"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            className="w-full px-4 py-3 rounded-xl border border-gray-150 bg-gray-50 focus:border-gold/50 focus:bg-white outline-none transition-all text-sm text-primary"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label htmlFor="email" className="text-[10px] font-bold uppercase tracking-wider text-primary">Corporate Email *</label>
                          <input
                            type="email"
                            id="email"
                            placeholder="aman@codekap.in"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full px-4 py-3 rounded-xl border border-gray-150 bg-gray-50 focus:border-gold/50 focus:bg-white outline-none transition-all text-sm text-primary"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label htmlFor="phone" className="text-[10px] font-bold uppercase tracking-wider text-primary">Phone Number</label>
                          <input
                            type="tel"
                            id="phone"
                            placeholder="+91 98765 43210"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-gray-150 bg-gray-50 focus:border-gold/50 focus:bg-white outline-none transition-all text-sm text-primary"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label htmlFor="company" className="text-[10px] font-bold uppercase tracking-wider text-primary">Company Name</label>
                          <input
                            type="text"
                            id="company"
                            placeholder="CodeKap Technologies"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-gray-150 bg-gray-50 focus:border-gold/50 focus:bg-white outline-none transition-all text-sm text-primary"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="website" className="text-[10px] font-bold uppercase tracking-wider text-primary">Current Website URL (Optional)</label>
                        <input
                          type="text"
                          id="website"
                          placeholder="https://yoursite.com"
                          value={website}
                          onChange={(e) => setWebsite(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-gray-150 bg-gray-50 focus:border-gold/50 focus:bg-white outline-none transition-all text-sm text-primary"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="message" className="text-[10px] font-bold uppercase tracking-wider text-primary">Message Details</label>
                        <textarea
                          id="message"
                          rows={4}
                          placeholder="Briefly describe your software product features or timeline goals..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-gray-150 bg-gray-50 focus:border-gold/50 focus:bg-white outline-none transition-all text-sm text-primary resize-none"
                        />
                      </div>

                      <Button
                        type="submit"
                        variant="gold"
                        size="lg"
                        disabled={loading}
                        className="w-full mt-6"
                      >
                        {loading ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            Submit Inquiry
                            <Send className="ml-2 h-4 w-4" />
                          </>
                        )}
                      </Button>
                    </form>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12 space-y-6"
                    >
                      <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center text-gold mx-auto">
                        <CheckCircle2 className="h-10 w-10 fill-gold/5" />
                      </div>
                      
                      <div className="space-y-2">
                        <h3 className="text-2xl font-headline font-extrabold text-primary">Inquiry Submitted!</h3>
                        <p className="text-sm text-text-muted max-w-sm mx-auto leading-relaxed font-semibold">
                          Thank you for reaching out. A dedicated Product Manager from CodeKap will review your requirements and follow up within 24 hours.
                        </p>
                      </div>

                      <Button
                        variant="outline"
                        size="md"
                        onClick={() => setSubmitted(false)}
                      >
                        Send Another Inquiry
                      </Button>
                    </motion.div>
                  )}
                </Card>
              </FadeUp>
            </div>
          </div>
        </section>

        {/* Meeting Booking Section */}
        <section className="py-20 bg-gray-50 border-y border-gray-100" id="scheduler">
          <div className="max-w-7xl mx-auto px-6">
            <SectionHeader
              subtitle="Direct Access"
              title="Book 1-on-1 Consultation Calendar Session"
              description="Select your preferred date and time slot below to coordinate a secure video strategy review with our lead tech architect."
              className="mb-16"
            />

            <FadeUp className="max-w-3xl mx-auto">
              <Card className="p-8 border border-gray-100 bg-white shadow-xl flex flex-col md:flex-row gap-8">
                {/* Dates select */}
                <div className="flex-1 space-y-4">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2">
                    <Calendar className="h-4.5 w-4.5 text-gold" /> Select Date
                  </h4>
                  <div className="grid grid-cols-2 gap-2.5">
                    {dates.map((d) => (
                      <button
                        key={d}
                        onClick={() => setSelectedDate(d)}
                        className={`px-3 py-3 rounded-xl text-xs font-bold border-2 transition-all text-center ${
                          selectedDate === d
                            ? "bg-primary text-white border-primary"
                            : "bg-transparent text-primary/75 border-gray-100 hover:border-primary/20"
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Times select */}
                <div className="flex-1 space-y-4">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2">
                    <Clock className="h-4.5 w-4.5 text-gold" /> Select Time Slot
                  </h4>
                  <div className="grid grid-cols-2 gap-2.5">
                    {times.map((t) => (
                      <button
                        key={t}
                        onClick={() => setSelectedTime(t)}
                        className={`px-3 py-3 rounded-xl text-xs font-bold border-2 transition-all text-center ${
                          selectedTime === t
                            ? "bg-primary text-white border-primary"
                            : "bg-transparent text-primary/75 border-gray-100 hover:border-primary/20"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </Card>

              {/* Confirm Booking CTA */}
              <div className="mt-8 flex justify-center">
                {!bookingConfirmed ? (
                  <Button
                    variant="gold"
                    size="lg"
                    disabled={bookingLoading}
                    onClick={handleBookingStart}
                    className="px-10"
                  >
                    Confirm Strategy Session: {selectedDate} at {selectedTime}
                  </Button>
                ) : (
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="p-4 rounded-xl border border-emerald-100 bg-emerald-50 text-emerald-700 font-bold text-xs flex items-center gap-2"
                  >
                    <CheckCircle2 className="h-5 w-5 fill-emerald-500/10 text-emerald-600" />
                    <span>Booking Confirmed! Your strategy consultation request has been received and confirmed by CodeKap. Our team will contact you shortly.</span>
                  </motion.div>
                )}
              </div>
            </FadeUp>
          </div>
        </section>

        {/* Corporate Office Map Location */}
        <section className="py-20 bg-white" id="map">
          <div className="max-w-7xl mx-auto px-6">
            <SectionHeader
              subtitle="Map Coordinates"
              title="Corporate Office Location"
              description="Located at Peer Muchalla, Zirakpur, Punjab, India. Operating hours: Monday to Saturday (09:00 AM to 06:00 PM IST)."
              className="mb-12"
            />

            <FadeUp className="max-w-4xl mx-auto">
              <div className="relative aspect-[21/9] w-full rounded-3xl border border-gray-150 shadow-md bg-gray-50 flex items-center justify-center overflow-hidden">
                {/* Styled minimalist vector map mockup */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.08)_0%,transparent_70%)]" />
                <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:2rem_2rem]" />
                
                <div className="relative z-10 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-gold mx-auto shadow-md border-2 border-white animate-bounce">
                    <MapPin className="h-5.5 w-5.5" />
                  </div>
                  <h4 className="text-base font-headline font-extrabold text-primary">Corporate Office</h4>
                  <p className="text-xs text-text-muted">CodeKaps Digital Innovations Pvt Ltd, Zirakpur, Punjab, India</p>
                </div>
              </div>
            </FadeUp>
          </div>
        </section>

        {/* Support FAQ */}
        <FAQSection />

      </main>

      <Footer />

      {/* Booking Progressive Modal */}
      <AnimatePresence>
        {bookingModalOpen && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-lg bg-white border border-gray-100 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6"
            >
              <button 
                onClick={() => setBookingModalOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-gray-100 transition-colors text-primary"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="space-y-2">
                <h3 className="text-xl font-headline font-extrabold text-primary">Confirm Your Details</h3>
                <p className="text-xs text-text-muted">
                  Provide your contact details below to finalize booking for <strong>{selectedDate}</strong> at <strong>{selectedTime}</strong>.
                </p>
              </div>

              {bookingError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-100 text-xxs font-bold text-red-600">
                  {bookingError}
                </div>
              )}

              <form onSubmit={handleBookingSubmit} className="space-y-4">
                {/* Honeypot field */}
                <input 
                  type="text" 
                  value={bHoneypot} 
                  onChange={(e) => setBHoneypot(e.target.value)} 
                  className="hidden" 
                  tabIndex={-1} 
                  autoComplete="off" 
                />

                <div className="space-y-1.5">
                  <label htmlFor="bName" className="text-[10px] font-bold uppercase tracking-wider text-primary">Full Name *</label>
                  <input
                    type="text"
                    id="bName"
                    required
                    placeholder="Aman Kapoor"
                    value={bName}
                    onChange={(e) => setBName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-150 bg-gray-50 focus:border-gold/50 focus:bg-white outline-none transition-all text-xs text-primary"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="bEmail" className="text-[10px] font-bold uppercase tracking-wider text-primary">Email Address *</label>
                    <input
                      type="email"
                      id="bEmail"
                      required
                      placeholder="aman@codekap.in"
                      value={bEmail}
                      onChange={(e) => setBEmail(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-150 bg-gray-50 focus:border-gold/50 focus:bg-white outline-none transition-all text-xs text-primary"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="bPhone" className="text-[10px] font-bold uppercase tracking-wider text-primary">Phone / WhatsApp Number *</label>
                    <input
                      type="tel"
                      id="bPhone"
                      required
                      placeholder="+91 98765 43210"
                      value={bPhone}
                      onChange={(e) => setBPhone(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-150 bg-gray-50 focus:border-gold/50 focus:bg-white outline-none transition-all text-xs text-primary"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="bCompany" className="text-[10px] font-bold uppercase tracking-wider text-primary">Company (Optional)</label>
                  <input
                    type="text"
                    id="bCompany"
                    placeholder="CodeKap Technologies"
                    value={bCompany}
                    onChange={(e) => setBCompany(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-150 bg-gray-50 focus:border-gold/50 focus:bg-white outline-none transition-all text-xs text-primary"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="bRequirement" className="text-[10px] font-bold uppercase tracking-wider text-primary">Project Requirement Description (Optional)</label>
                  <textarea
                    id="bRequirement"
                    rows={3}
                    placeholder="I need website development or AI integration scope..."
                    value={bRequirement}
                    onChange={(e) => setBRequirement(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-150 bg-gray-50 focus:border-gold/50 focus:bg-white outline-none transition-all text-xs text-primary resize-none"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-3">
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="md" 
                    onClick={() => setBookingModalOpen(false)}
                    disabled={bookingLoading}
                  >
                    Cancel
                  </Button>
                  <Button 
                    type="submit" 
                    variant="gold" 
                    size="md" 
                    disabled={bookingLoading}
                  >
                    {bookingLoading ? (
                      <>
                        <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                        Confirming...
                      </>
                    ) : (
                      "Confirm Consultation"
                    )}
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
