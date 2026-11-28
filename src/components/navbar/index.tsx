"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MessageSquare, ChevronRight } from "lucide-react";
import AnnouncementBar from "./announcement";
import { mainNavLinks } from "@/content/navigation";
import { contactDetails } from "@/content/contact";
import { companyDetails } from "@/content/company";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      if (currentScrollY <= 50) {
        setIsVisible(true);
      } else if (Math.abs(currentScrollY - lastScrollY) > 5) {
        if (currentScrollY > lastScrollY) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Close mobile menu on page transition
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Lock body scroll while mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const navLinks = mainNavLinks;

  return (
    <>
      <motion.header 
        initial={{ y: 0 }}
        animate={{ y: isVisible ? 0 : -125 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className="fixed top-0 left-0 right-0 z-50 flex flex-col pointer-events-none w-full"
      >
        {/* Top Slim Announcement Bar */}
        <div className="pointer-events-auto w-full">
          <AnnouncementBar />
        </div>

        {/* Floating Glass Pill Navbar Wrapper */}
        <div className="w-full flex justify-center mt-[18px]">
          <div
            className={`pointer-events-auto w-[92%] max-w-[1350px] rounded-full border border-gold/25 shadow-lg bg-white/70 backdrop-blur-[20px] transition-all duration-300 flex items-center justify-between px-6 md:px-8 ${
              isScrolled ? "h-14 bg-white/80 backdrop-blur-[25px] shadow-xl" : "h-18"
            }`}
          >
            {/* Logo Brand */}
            <Link href="/" className="flex items-center gap-2 group shrink-0">
              <div className={`relative rounded-full overflow-hidden border border-gold/30 group-hover:border-gold transition-all duration-300 ${
                isScrolled ? "w-8 h-8 scale-95" : "w-9 h-9"
              }`}>
                <Image
                  src="/images/logo.jpg"
                  alt="CodeKap Logo"
                  fill
                  sizes="36px"
                  className="object-cover"
                />
              </div>
              <span className={`font-headline font-extrabold text-primary tracking-tight group-hover:text-gold transition-all duration-300 ${
                isScrolled ? "text-xl" : "text-2xl"
              }`}>
                Code<span className="text-gold">Kap</span>
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex items-center gap-6">
              {navLinks.map((link) => {
                const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`relative text-[11px] font-extrabold uppercase tracking-widest py-1.5 transition-colors duration-300 ${
                      isActive ? "text-gold" : "text-primary/75 hover:text-gold"
                    }`}
                  >
                    {link.name}
                    {/* Animated Underline */}
                    <span className={`absolute bottom-0 left-0 h-[2px] bg-gold transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 hover:w-full"
                    }`} />
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Action Button */}
            <div className="hidden xl:block shrink-0">
              <Link href="/contact">
                <button className={`rounded-full border-2 border-primary bg-primary text-white font-extrabold text-[10px] uppercase tracking-widest hover:bg-transparent hover:text-primary transition-all duration-300 active:scale-95 shadow-sm ${
                  isScrolled ? "px-4 py-2 scale-95" : "px-5 py-2.5"
                }`}>
                  Book Consultation
                </button>
              </Link>
            </div>

            {/* Mobile Menu Burger Trigger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="xl:hidden p-1.5 text-primary hover:text-gold transition-colors z-50 rounded-full hover:bg-primary/5 shrink-0"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop Blur Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/10 backdrop-blur-sm xl:hidden"
            />

            {/* Full-screen Drawer Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.35 }}
              className="fixed inset-y-0 right-0 z-45 w-full bg-white/95 backdrop-blur-xl xl:hidden flex flex-col justify-between overflow-hidden"
            >
              {/* Header spacer & logo */}
              <div className="pt-24 px-8 flex justify-between items-center border-b border-gray-50 pb-4">
                <span className="text-[10px] font-bold text-gold uppercase tracking-[0.25em]">Navigation Menu</span>
                <span className="text-xs font-bold text-gray-400 font-mono">{companyDetails.name.toUpperCase()}</span>
              </div>

              {/* Main link panel */}
              <div className="flex-grow overflow-y-auto px-8 py-6 space-y-2">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={`flex items-center justify-between py-3 border-b border-gray-50/60 text-sm font-headline font-black uppercase tracking-wider transition-colors ${
                        isActive ? "text-gold" : "text-primary hover:text-gold"
                      }`}
                    >
                      <span>{link.name}</span>
                      <ChevronRight className={`h-4 w-4 ${isActive ? "text-gold" : "text-gray-300"}`} />
                    </Link>
                  );
                })}
              </div>

              {/* Mobile Drawer Sticky CTA Footer */}
              <div className="p-6 border-t border-gray-100 bg-[#fafaf7]/80 backdrop-blur-md grid grid-cols-2 gap-3 pb-safe">
                <a
                  href={contactDetails.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 rounded-xl border border-emerald-500/40 text-emerald-600 font-bold text-xs uppercase tracking-widest text-center hover:bg-emerald-50 transition-colors flex items-center justify-center gap-1.5"
                >
                  WhatsApp
                </a>
                <a
                  href={`tel:${contactDetails.phoneRaw}`}
                  className="py-2.5 rounded-xl border border-gray-200 text-primary font-bold text-xs uppercase tracking-widest text-center hover:bg-gray-50 transition-colors flex items-center justify-center gap-1.5"
                >
                  Call
                </a>
                <a
                  href={`mailto:${contactDetails.emailPrimary}`}
                  className="py-2.5 rounded-xl border border-gray-200 text-primary font-bold text-xs uppercase tracking-widest text-center hover:bg-gray-50 transition-colors flex items-center justify-center gap-1.5"
                >
                  Email
                </a>
                <Link
                  href="/contact"
                  className="py-2.5 rounded-xl bg-gold text-white font-bold text-xs uppercase tracking-widest text-center hover:bg-gold/90 transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-gold/10"
                >
                  <MessageSquare className="h-3.5 w-3.5" /> Strategy
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
