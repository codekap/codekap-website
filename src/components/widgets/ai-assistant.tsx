"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, X, Send, ArrowRight, Sparkles, Cpu, Terminal, Compass, Briefcase, Zap, HelpCircle, Volume2, VolumeX } from "lucide-react";
import { getBotResponse } from "@/lib/chat-engine";
import { ChatResponse } from "@/lib/response-builder";
import { contactDetails } from "@/content/contact";

interface Message {
  id: string;
  sender: "user" | "bot";
  timestamp: Date;
  response: ChatResponse;
  isFinished?: boolean;
}

const defaultReplies = ["🚀 Website", "📱 Mobile App", "🤖 AI Solution", "💼 CRM System", "📈 Marketing", "💰 Pricing"];

const placeholders = [
  "Build me an AI powered website...",
  "I need an ERP system...",
  "Estimate website cost...",
  "Analyze my website speed...",
  "Do you build Flutter apps?",
  "Where is your office located?",
  "/pricing",
  "/portfolio"
];

const modeBadges = {
  friendly: { label: "Friendly", icon: Compass, color: "text-sky-500 bg-sky-500/10 border-sky-500/20" },
  fun: { label: "Fun", icon: Zap, color: "text-amber-500 bg-amber-500/10 border-amber-500/20" },
  business: { label: "Business", icon: Briefcase, color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20" },
  knowledge: { label: "Knowledge", icon: HelpCircle, color: "text-indigo-500 bg-indigo-500/10 border-indigo-500/20" },
  technical: { label: "Technical", icon: Cpu, color: "text-purple-500 bg-purple-500/10 border-purple-500/20" }
};

// Premium Sound System with local asset preloading & synthesized Web Audio backup
class SoundSystem {
  private static isMuted = false;
  private static openAudio: HTMLAudioElement | null = null;
  private static messageAudio: HTMLAudioElement | null = null;
  private static ctx: AudioContext | null = null;

  static init(onMuteChange?: (muted: boolean) => void) {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("codekap_chat_sound");
      this.isMuted = saved === "false";
      if (onMuteChange) onMuteChange(this.isMuted);

      this.openAudio = new Audio();
      this.openAudio.preload = "metadata";
      this.openAudio.volume = 0.12;

      const openWebm = document.createElement("source");
      openWebm.src = "/audio/codekap-open.webm";
      openWebm.type = "audio/webm";
      this.openAudio.appendChild(openWebm);

      const openMp3 = document.createElement("source");
      openMp3.src = "/audio/codekap-open.mp3";
      openMp3.type = "audio/mpeg";
      this.openAudio.appendChild(openMp3);

      this.messageAudio = new Audio();
      this.messageAudio.preload = "metadata";
      this.messageAudio.volume = 0.08;

      const msgWebm = document.createElement("source");
      msgWebm.src = "/audio/codekap-message.webm";
      msgWebm.type = "audio/webm";
      this.messageAudio.appendChild(msgWebm);

      const msgMp3 = document.createElement("source");
      msgMp3.src = "/audio/codekap-message.mp3";
      msgMp3.type = "audio/mpeg";
      this.messageAudio.appendChild(msgMp3);
    }
  }

  static toggleMute() {
    this.isMuted = !this.isMuted;
    if (typeof window !== "undefined") {
      localStorage.setItem("codekap_chat_sound", this.isMuted ? "false" : "true");
    }
    return this.isMuted;
  }

  static getMuteStatus() {
    return this.isMuted;
  }

  private static getContext() {
    if (!this.ctx && typeof window !== "undefined") {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    return this.ctx;
  }

  private static playSynthOpen() {
    const ctx = this.getContext();
    if (!ctx || ctx.state === "suspended") return;
    try {
      const now = ctx.currentTime;
      const freqs = [523.25, 659.25, 783.99, 1046.50];
      const duration = 0.35;
      const volume = 0.08;

      freqs.forEach((freq, index) => {
        const time = now + index * 0.06;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, time);

        gain.gain.setValueAtTime(0, time);
        gain.gain.linearRampToValueAtTime(volume, time + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(time);
        osc.stop(time + duration);
      });
    } catch (e) {}
  }

  private static playSynthMessage() {
    const ctx = this.getContext();
    if (!ctx || ctx.state === "suspended") return;
    try {
      const now = ctx.currentTime;
      const freqs = [1318.51, 1975.53];
      const duration = 0.22;
      const volume = 0.06;

      freqs.forEach((freq, index) => {
        const time = now + index * 0.04;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, time);

        gain.gain.setValueAtTime(0, time);
        gain.gain.linearRampToValueAtTime(volume, time + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(time);
        osc.stop(time + duration);
      });
    } catch (e) {}
  }

  static playOpenSound() {
    if (this.isMuted) return;
    if (this.openAudio) {
      this.openAudio.play().catch(() => {
        this.playSynthOpen();
      });
    } else {
      this.playSynthOpen();
    }
  }

  static playMessageSound() {
    if (this.isMuted) return;
    if (this.messageAudio) {
      this.messageAudio.play().catch(() => {
        this.playSynthMessage();
      });
    } else {
      this.playSynthMessage();
    }
  }

  static resume() {
    const ctx = this.getContext();
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
  }
}

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [status, setStatus] = useState<string>("Ready");
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [hasPulseActive, setHasPulseActive] = useState(false);

  // Conversational Lead State Machine
  const [leadStep, setLeadStep] = useState<
    "idle" | "clarify_requirement" | "offer_handoff" | "name" | "company" | "email" | "phone" | "budget" | "timeline"
  >("idle");
  const [leadData, setLeadData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    requirement: "",
    budget: "",
    timeline: ""
  });

  const feedEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    SoundSystem.init((muted) => setIsMuted(muted));
    if (typeof window !== "undefined") {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      setReducedMotion(mediaQuery.matches);
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  // Welcome message matches guidelines
  useEffect(() => {
    setMessages([
      {
        id: "welcome-id",
        sender: "bot",
        timestamp: new Date(),
        response: {
          text: "Welcome to CodeKap. 👋\n\nAsk me anything about our services, technology, projects or digital solutions."
        },
        isFinished: true
      }
    ]);
  }, []);

  useEffect(() => {
    if (isOpen) {
      SoundSystem.resume();
      SoundSystem.playOpenSound();
      setHasPulseActive(true);
      const timer = setTimeout(() => {
        setHasPulseActive(false);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (feedEndRef.current) {
      feedEndRef.current.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  }, [messages, isTyping, status, reducedMotion]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) setIsOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen]);

  const toggleMute = () => {
    const muted = SoundSystem.toggleMute();
    setIsMuted(muted);
  };

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    SoundSystem.resume();

    const userMsg: Message = {
      id: `msg-user-${Date.now()}`,
      sender: "user",
      timestamp: new Date(),
      response: { text: textToSend }
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    // --- Conversational Lead Machine Interceptor ---
    if (leadStep !== "idle") {
      setIsTyping(true);
      setStatus("Processing...");

      setTimeout(async () => {
        let nextStep: "idle" | "clarify_requirement" | "offer_handoff" | "name" | "company" | "email" | "phone" | "budget" | "timeline" = leadStep;
        let botPrompt = "";
        let validationError = false;

        if (leadStep === "clarify_requirement") {
          setLeadData(prev => ({ ...prev, requirement: prev.requirement + " | Subtype: " + textToSend }));
          nextStep = "offer_handoff";
          botPrompt = "Understood! If you'd like, I can have our technical team review your requirement and prepare a custom scope proposal. Would you like to share your details with us? (Yes/No)";
        } else if (leadStep === "offer_handoff") {
          const consent = textToSend.toLowerCase();
          if (consent.includes("no") || consent.includes("na") || consent.includes("dont") || consent.includes("don't") || consent.includes("later") || consent.includes("nahi")) {
            nextStep = "idle";
            botPrompt = "No problem at all! Let me know if you want to explore our services or pricing further. 😄";
          } else {
            nextStep = "name";
            botPrompt = "Great! Let's start with your full name:";
          }
        } else if (leadStep === "name") {
          setLeadData(prev => ({ ...prev, name: textToSend }));
          nextStep = "company";
          botPrompt = "Thank you. What is your company or business name? (Or type 'None')";
        } else if (leadStep === "company") {
          setLeadData(prev => ({ ...prev, company: textToSend }));
          nextStep = "email";
          botPrompt = "Got it. What corporate or business email address should we reach you at?";
        } else if (leadStep === "email") {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(textToSend.trim())) {
            validationError = true;
            botPrompt = "Please enter a valid email address (e.g., name@domain.com) so our team can contact you:";
          } else {
            setLeadData(prev => ({ ...prev, email: textToSend.trim() }));
            nextStep = "phone";
            botPrompt = "Perfect. What is your preferred phone or WhatsApp number?";
          }
        } else if (leadStep === "phone") {
          const cleanPhone = textToSend.replace(/[^\d+]/g, "");
          if (cleanPhone.length < 8) {
            validationError = true;
            botPrompt = "Please enter a valid phone number (at least 8 digits) for WhatsApp/calls:";
          } else {
            setLeadData(prev => ({ ...prev, phone: textToSend.trim() }));
            nextStep = "budget";
            botPrompt = "Understood. What is your approximate project budget? (e.g. ₹20,000, $500, or type 'skip' to bypass)";
          }
        } else if (leadStep === "budget") {
          setLeadData(prev => ({ ...prev, budget: textToSend }));
          nextStep = "timeline";
          botPrompt = "Last question: what is your target timeline? (e.g. 2 weeks, 1 month, or type 'skip' to bypass)";
        } else if (leadStep === "timeline") {
          const finalData = { ...leadData, timeline: textToSend };
          setLeadData(finalData);
          nextStep = "idle";
          botPrompt = "Thanks! 🎉 Your requirement has been submitted successfully. Our team will review the details and get in touch with you shortly.";
          
          // Post lead to server securely
          try {
            await fetch("/api/chat-leads", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(finalData)
            });
          } catch (e) {
            console.warn("Server lead submit failed:", e);
          }
        }

        if (!validationError) {
          setLeadStep(nextStep);
        }

        const botMsgId = `msg-bot-${Date.now()}`;
        setMessages((prev) => [
          ...prev,
          {
            id: botMsgId,
            sender: "bot",
            timestamp: new Date(),
            response: { text: botPrompt },
            isFinished: true
          }
        ]);
        setIsTyping(false);
        setStatus("Ready");
        SoundSystem.playMessageSound();
      }, 600);
      return;
    }

    // --- Standard Bot Flow ---
    setIsTyping(true);
    setStatus("CodeKap is thinking...");

    let query = textToSend;
    if (textToSend.startsWith("/")) {
      query = textToSend.replace("/", "").trim();
    }

    setTimeout(async () => {
      try {
        const botResp = await getBotResponse(query);
        const botMsgId = `msg-bot-${Date.now()}`;
        
        setMessages((prev) => [
          ...prev,
          {
            id: botMsgId,
            sender: "bot",
            timestamp: new Date(),
            response: { ...botResp, text: "" },
            isFinished: false
          }
        ]);

        const words = botResp.text.split(" ");
        let wordIndex = 0;
        let streamedText = "";

        const streamInterval = setInterval(() => {
          if (wordIndex < words.length) {
            streamedText += (streamedText ? " " : "") + words[wordIndex];
            setMessages((prev) =>
              prev.map((m) =>
                m.id === botMsgId
                  ? {
                      ...m,
                      response: { ...m.response, text: streamedText }
                    }
                  : m
              )
            );
            wordIndex++;
          } else {
            clearInterval(streamInterval);
            setMessages((prev) =>
              prev.map((m) => (m.id === botMsgId ? { ...m, isFinished: true } : m))
            );
            setIsTyping(false);
            setStatus("Ready");
            SoundSystem.playMessageSound();

            // Check if user indicated business/project intent to trigger Lead Handoff
            const q = query.toLowerCase();
            const triggersLead = 
              q.includes("hire") || 
              q.includes("build") || 
              q.includes("develop") || 
              q.includes("quote") || 
              q.includes("consultation") || 
              q.includes("ecommerce") || 
              q.includes("crm") || 
              q.includes("erp") || 
              q.includes("marketing") || 
              q.includes("website cost") || 
              q.includes("talk to someone");

            if (triggersLead) {
              setLeadData({
                name: "",
                email: "",
                phone: "",
                company: "",
                requirement: query,
                budget: "",
                timeline: ""
              });
              setLeadStep("clarify_requirement");

              // Append follow-up prompt to clarify requirement
              setTimeout(() => {
                setMessages(prev => [
                  ...prev,
                  {
                    id: `lead-init-${Date.now()}`,
                    sender: "bot",
                    timestamp: new Date(),
                    response: { text: "Absolutely. What are you planning to build — a business website, e-commerce store, web application, or something custom?" },
                    isFinished: true
                  }
                ]);
                SoundSystem.playMessageSound();
              }, 1200);
            }
          }
        }, reducedMotion ? 10 : 35);
      } catch (err) {
        setIsTyping(false);
        setStatus("Ready");
      }
    }, 700);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(input);
  };

  return (
    <>
      <style>{`
        @keyframes scan {
          0% { left: -35%; }
          100% { left: 110%; }
        }
        @keyframes rotate-clockwise {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes rotate-counter {
          0% { transform: rotate(360deg); }
          100% { transform: rotate(0deg); }
        }
        @keyframes float-sparks {
          0% { transform: translateY(8px) scale(0.8); opacity: 0; }
          50% { opacity: 0.6; }
          100% { transform: translateY(-24px) scale(1.1); opacity: 0; }
        }
        .animate-scan {
          animation: scan 1.8s ease-in-out infinite;
        }
        .animate-rotate-cw {
          animation: rotate-clockwise 12s linear infinite;
        }
        .animate-rotate-ccw {
          animation: rotate-counter 9s linear infinite;
        }
        .spark-1 { animation: float-sparks 2.5s ease-in-out infinite; left: 20%; }
        .spark-2 { animation: float-sparks 3s ease-in-out infinite 0.8s; left: 50%; }
        .spark-3 { animation: float-sparks 2.2s ease-in-out infinite 1.5s; left: 80%; }
      `}</style>

      {/* Floating Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={reducedMotion ? { duration: 0.1 } : { delay: 2.5, type: "spring", stiffness: 260, damping: 20 }}
        whileHover={reducedMotion ? {} : { scale: 1.05 }}
        whileTap={reducedMotion ? {} : { scale: 0.95 }}
        className="fixed bottom-6 right-6 z-[999] flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white border border-gold/45 shadow-2xl hover:shadow-gold/15 transition-all select-none"
        aria-label="Chat with CodeKap"
        aria-expanded={isOpen}
      >
        <span className="absolute inset-0 rounded-full bg-gold/10 animate-ping [animation-duration:4s]" />
        {isOpen ? (
          <X className="h-6 w-6 text-gold" />
        ) : (
          <div className="relative w-8 h-8 flex items-center justify-center">
            <div className="absolute w-3.5 h-3.5 bg-gold rounded-full shadow-[0_0_15px_rgba(212,175,55,0.8)] animate-pulse" />
            <div className="absolute w-7 h-7 border border-gold/30 rounded-full animate-rotate-cw" />
            <div className="absolute w-5 h-5 border border-dashed border-gold/40 rounded-full animate-rotate-ccw" />
          </div>
        )}
      </motion.button>

      {/* Futuristic Chat Box */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={containerRef}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.94, filter: "blur(6px)" }}
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.94, filter: "blur(6px)" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed bottom-24 right-6 z-[998] w-[90vw] sm:w-[400px] h-[600px] rounded-[2.5rem] border border-gold/25 bg-primary/80 backdrop-blur-[35px] shadow-[0_0_80px_rgba(212,175,55,0.06)] flex flex-col justify-between overflow-hidden text-white"
            role="dialog"
            aria-modal="true"
            aria-label="CodeKap Chat Console"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5 bg-black/20 flex items-center justify-between relative overflow-hidden shrink-0">
              <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
                <span className="absolute bottom-0 w-1.5 h-1.5 bg-gold rounded-full spark-1" />
                <span className="absolute bottom-0 w-1 h-1 bg-gold rounded-full spark-2" />
                <span className="absolute bottom-0 w-1.5 h-1.5 bg-gold rounded-full spark-3" />
              </div>

              <div className="flex items-center gap-4 relative z-10">
                {/* Visual Activation glow/ring */}
                <div className={`h-11 w-11 bg-black/45 border border-gold/30 rounded-2xl flex items-center justify-center relative select-none transition-all duration-700 ${hasPulseActive ? "ring-4 ring-gold/40 scale-105" : ""}`}>
                  <div className="absolute w-3 h-3 bg-gold rounded-full shadow-[0_0_12px_rgba(212,175,55,0.7)] animate-pulse" />
                  <div className="absolute w-7 h-7 border border-gold/15 rounded-full animate-rotate-cw" />
                  <div className="absolute w-5 h-5 border border-dashed border-gold/25 rounded-full animate-rotate-ccw" />
                </div>
                <div>
                  <h3 className="text-xs font-headline font-black uppercase tracking-[0.18em] text-white flex items-center gap-1.5">
                    CODEKAP
                  </h3>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span className="text-[9px] font-mono font-extrabold uppercase text-white/50 tracking-wider">
                      {status === "Ready" ? "Available to help" : status}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                {/* Sound control button */}
                <button
                  onClick={toggleMute}
                  className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/40 hover:text-white transition-all focus:outline-none"
                  title={isMuted ? "Unmute sounds" : "Mute sounds"}
                  type="button"
                >
                  {isMuted ? (
                    <VolumeX className="h-4 w-4 text-white/40" />
                  ) : (
                    <Volume2 className="h-4 w-4 text-gold" />
                  )}
                </button>

                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/40 hover:text-white transition-all focus:outline-none"
                  aria-label="Minimize console"
                  type="button"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Neural Pulse Scanning bar (visible when thinking) */}
            {isTyping && (
              <div className="h-0.5 w-full bg-white/5 overflow-hidden relative shrink-0">
                <div className="absolute inset-y-0 w-28 bg-gradient-to-r from-transparent via-gold to-transparent animate-scan" />
              </div>
            )}

            {/* Message Feed */}
            <div className="flex-grow overflow-y-auto p-6 space-y-5 scrollbar-hide no-scrollbar">
              {messages.map((msg) => {
                const isBot = msg.sender === "bot";
                const responseMode = msg.response.mode || "friendly";
                const modeInfo = modeBadges[responseMode];
                const ModeIcon = modeInfo ? modeInfo.icon : Compass;

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isBot ? "items-start" : "items-end"}`}
                  >
                    <div
                      className={`max-w-[90%] rounded-3xl p-4.5 text-xs font-semibold leading-relaxed relative ${
                        isBot
                          ? "bg-white/5 border border-white/10 text-white/95 rounded-tl-none shadow-[0_0_20px_rgba(255,255,255,0.01)]"
                          : "bg-white text-primary rounded-tr-none shadow-md"
                      }`}
                    >
                      {/* Mode Badge (Assistant Only) */}
                      {isBot && modeInfo && (
                        <div className="absolute -top-2.5 left-4 flex items-center gap-1 px-2 py-0.5 rounded-md border text-[8px] font-black uppercase tracking-wider select-none bg-primary/90 border-white/10">
                          <ModeIcon className={`h-2.5 w-2.5 ${modeInfo.color.split(" ")[0]}`} />
                          <span className={modeInfo.color.split(" ")[0]}>{modeInfo.label}</span>
                        </div>
                      )}

                      {/* Bot Response Render */}
                      {isBot ? (
                        <div className="space-y-4">
                          {msg.response.title && (
                            <span className="text-[10px] font-black uppercase tracking-widest text-gold block border-b border-white/5 pb-2 mt-1">
                              {msg.response.title}
                            </span>
                          )}

                          <p className="font-sans leading-relaxed text-white/80 whitespace-pre-line">
                            {msg.response.text}
                          </p>

                          {msg.isFinished && msg.response.bullets && msg.response.bullets.length > 0 && (
                            <ul className="space-y-2 border-t border-white/5 pt-3 font-semibold text-white/90">
                              {msg.response.bullets.map((b, idx) => (
                                <li key={idx} className="flex items-start gap-2.5">
                                  <span className="text-gold mt-1 text-[10px]">•</span>
                                  <span>{b}</span>
                                </li>
                              ))}
                            </ul>
                          )}

                          {msg.isFinished && msg.response.ctaText && msg.response.ctaLink && (
                            <div className="pt-2">
                              <a
                                href={msg.response.ctaLink}
                                target={msg.response.ctaLink.startsWith("http") ? "_blank" : "_self"}
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-4.5 py-2.5 bg-white/5 border border-gold/40 hover:border-gold text-gold hover:text-white rounded-xl font-bold text-[9px] uppercase tracking-wider transition-all select-none"
                              >
                                {msg.response.ctaText}
                                <ArrowRight className="h-3 w-3 text-gold" />
                              </a>
                            </div>
                          )}

                          {msg.isFinished && msg.response.relatedLinks && msg.response.relatedLinks.length > 0 && (
                            <div className="flex flex-wrap gap-2.5 pt-3 border-t border-white/5">
                              {msg.response.relatedLinks.map((link, idx) => (
                                <a
                                  key={idx}
                                  href={link.href}
                                  className="text-[9px] font-black text-gold hover:underline flex items-center gap-0.5 select-none"
                                >
                                  {link.name} →
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                      ) : (
                        <p className="font-sans">{msg.response.text}</p>
                      )}
                    </div>
                    
                    <span className="text-[7.5px] text-white/30 font-mono mt-1.5 px-2">
                      {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                );
              })}
              <div ref={feedEndRef} />
            </div>

            {/* Input & Options panel */}
            <div className="p-6 border-t border-white/5 bg-black/25 shrink-0 space-y-4">
              {/* Suggestion Floating Capsules */}
              <div className="flex gap-2 overflow-x-auto pb-1.5 scrollbar-hide no-scrollbar select-none">
                {defaultReplies.map((chip) => (
                  <button
                    key={chip}
                    onClick={() => handleSendMessage(chip)}
                    className="shrink-0 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-gold/30 text-white hover:text-gold text-[9px] font-bold uppercase tracking-wider rounded-full transition-all duration-300 transform hover:-translate-y-0.5"
                    type="button"
                  >
                    {chip}
                  </button>
                ))}
              </div>

              {/* Input prompt box */}
              <form onSubmit={handleFormSubmit} className="flex gap-3">
                <div className="flex-grow relative flex items-center">
                  <span className="absolute left-4.5 text-gold/60 font-mono text-xs select-none">
                    <Terminal className="h-4.5 w-4.5" />
                  </span>
                  <input
                    ref={inputRef}
                    type="text"
                    placeholder={placeholders[placeholderIndex]}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 focus:border-gold/45 rounded-2xl pl-11 pr-4 py-3.5 text-xs outline-none text-white font-medium placeholder-white/30 transition-all select-all font-sans"
                    aria-label="Console prompt"
                  />
                </div>
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="h-12 w-12 shrink-0 bg-white text-primary border border-white hover:bg-transparent hover:text-gold hover:border-gold/50 rounded-2xl flex items-center justify-center transition-all disabled:opacity-30 disabled:pointer-events-none"
                  aria-label="Send query"
                >
                  <Send className="h-4.5 w-4.5" />
                </button>
              </form>

              <div className="flex justify-between items-center text-[7px] text-white/30 font-mono font-bold tracking-wider select-none">
                <span>SYSTEM: COMPLIANT</span>
                <span>🔒 SECURE LOCAL AI NODE</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
