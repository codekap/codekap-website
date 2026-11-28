"use client";

import React, { useState, useEffect } from "react";
import { Shield, BookOpen, AlertCircle, CheckCircle, Trash2, Check, Search, PlusCircle, HelpCircle, Loader2 } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import FadeUp from "@/animations/fadeUp";
import Button from "@/components/ui/button";

interface UnansweredQuestion {
  id: string;
  question: string;
  count: number;
  last_asked: string;
  language: string;
  category: string;
  similar_questions?: string[];
}

interface ApprovedAnswer {
  id: string;
  question: string;
  answer: string;
  keywords: string[];
  category: string;
  approved_at: string;
}

export default function KnowledgeBaseAdmin() {
  const [secret, setSecret] = useState("");
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [unanswered, setUnanswered] = useState<UnansweredQuestion[]>([]);
  const [approved, setApproved] = useState<ApprovedAnswer[]>([]);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");

  // Manual Add Form State
  const [newQuestion, setNewQuestion] = useState("");
  const [newAnswer, setNewAnswer] = useState("");
  const [newCategory, setNewCategory] = useState("services");
  const [newKeywords, setNewKeywords] = useState("");

  // Editor states (answer values by unanswered question ID)
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [categories, setCategories] = useState<Record<string, string>>({});
  const [keywords, setKeywords] = useState<Record<string, string>>({});

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("codekap_dev_secret");
      if (saved) {
        setSecret(saved);
        fetchData(saved);
      }
    }
  }, []);

  const fetchData = async (secretKey: string) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/developer/knowledge?secret=${encodeURIComponent(secretKey)}`);
      if (res.ok) {
        const data = await res.json();
        setUnanswered(data.unanswered || []);
        setApproved(data.approved || []);
        setIsAuthorized(true);
        if (typeof window !== "undefined") {
          localStorage.setItem("codekap_dev_secret", secretKey);
        }
      } else {
        const err = await res.json();
        setError(err.error || "Invalid secret token");
        setIsAuthorized(false);
      }
    } catch (e) {
      setError("Failed to fetch knowledge parameters");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    fetchData(secret);
  };

  const handleApprove = async (id: string, questionText: string) => {
    const answer = answers[id];
    if (!answer?.trim()) {
      alert("Please write a valid answer before approving.");
      return;
    }

    const cat = categories[id] || "general";
    const kws = (keywords[id] || "").split(",").map(k => k.trim()).filter(Boolean);

    try {
      const res = await fetch("/api/developer/knowledge", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-developer-secret": secret
        },
        body: JSON.stringify({
          action: "approve",
          id,
          answer,
          category: cat,
          keywords: kws
        })
      });

      if (res.ok) {
        // Refresh local listings
        fetchData(secret);
        // Clear editor inputs
        setAnswers(prev => {
          const next = { ...prev };
          delete next[id];
          return next;
        });
      } else {
        alert("Action failed to write on serverless path");
      }
    } catch (e) {
      alert("Error approving query");
    }
  };

  const handleDeleteUnanswered = async (id: string) => {
    if (!confirm("Are you sure you want to dismiss this question?")) return;
    try {
      const res = await fetch("/api/developer/knowledge", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-developer-secret": secret
        },
        body: JSON.stringify({ action: "delete_unanswered", id })
      });
      if (res.ok) fetchData(secret);
    } catch (e) {}
  };

  const handleDeleteApproved = async (id: string) => {
    if (!confirm("Are you sure you want to delete this approved mapping?")) return;
    try {
      const res = await fetch("/api/developer/knowledge", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-developer-secret": secret
        },
        body: JSON.stringify({ action: "delete_approved", id })
      });
      if (res.ok) fetchData(secret);
    } catch (e) {}
  };

  const handleAddCustomAnswer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestion.trim() || !newAnswer.trim()) return;

    try {
      const res = await fetch("/api/developer/knowledge", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-developer-secret": secret
        },
        body: JSON.stringify({
          action: "add_approved",
          question: newQuestion,
          answer: newAnswer,
          category: newCategory,
          keywords: newKeywords.split(",").map(k => k.trim()).filter(Boolean)
        })
      });

      if (res.ok) {
        setNewQuestion("");
        setNewAnswer("");
        setNewKeywords("");
        fetchData(secret);
      }
    } catch (e) {}
  };

  const filteredApproved = approved.filter(app => {
    const matchesSearch = app.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          app.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = filterCategory === "all" || app.category === filterCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-grow pt-36 pb-20 max-w-7xl mx-auto w-full px-6">
        {!isAuthorized ? (
          /* Login Authentication Shield */
          <div className="max-w-md mx-auto my-12">
            <FadeUp>
              <div className="bg-white border border-gray-150 rounded-3xl p-8 shadow-2xl space-y-6 text-center">
                <div className="h-14 w-14 rounded-2xl bg-gold/10 text-gold flex items-center justify-center mx-auto shadow-sm">
                  <Shield className="h-6 w-6" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-xl font-headline font-black text-primary">Knowledge-Base Credentials</h2>
                  <p className="text-xs text-text-muted">Enter your developer access token key to manage KapBot verified answers.</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-4 text-left">
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-primary block mb-1.5">Developer Secret</label>
                    <input
                      type="password"
                      placeholder="Enter token key..."
                      value={secret}
                      onChange={(e) => setSecret(e.target.value)}
                      className="w-full text-xs font-semibold px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-gold"
                    />
                  </div>
                  {error && <p className="text-[10px] font-bold text-red-500">{error}</p>}
                  <Button type="submit" variant="primary" className="w-full justify-center py-3">
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Verify Access"}
                  </Button>
                </form>
              </div>
            </FadeUp>
          </div>
        ) : (
          /* Developer Management Panel dashboard */
          <div className="space-y-10">
            {/* Header */}
            <div className="border-b border-gray-150 pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold block mb-1">Developer Admin</span>
                <h1 className="text-2xl md:text-3xl font-headline font-black text-primary">KapBot Knowledge Console</h1>
              </div>
              <button
                onClick={() => {
                  localStorage.removeItem("codekap_dev_secret");
                  setIsAuthorized(false);
                  setSecret("");
                }}
                className="text-[10px] font-bold text-gray-400 hover:text-red-500 uppercase tracking-widest"
              >
                Logout Console
              </button>
            </div>

            {/* Statistics Row Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 flex items-center justify-between shadow-sm">
                <div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider font-extrabold block">Total Handled</span>
                  <span className="text-3xl font-headline font-black text-primary mt-1 block">{unanswered.length + approved.length}</span>
                </div>
                <BookOpen className="h-8 w-8 text-gold/30 shrink-0" />
              </div>
              <div className="bg-red-50/50 border border-red-100 rounded-2xl p-6 flex items-center justify-between shadow-sm animate-pulse">
                <div>
                  <span className="text-[10px] text-red-650 uppercase tracking-wider font-extrabold block">Pending Review</span>
                  <span className="text-3xl font-headline font-black text-red-600 mt-1 block">{unanswered.length}</span>
                </div>
                <AlertCircle className="h-8 w-8 text-red-300 shrink-0" />
              </div>
              <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-6 flex items-center justify-between shadow-sm">
                <div>
                  <span className="text-[10px] text-emerald-700 uppercase tracking-wider font-extrabold block">Approved Answers</span>
                  <span className="text-3xl font-headline font-black text-emerald-600 mt-1 block">{approved.length}</span>
                </div>
                <CheckCircle className="h-8 w-8 text-emerald-300 shrink-0" />
              </div>
            </div>

            {/* Layout Grid: Left Unanswered review - Right custom manual adder */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Unanswered Gaps Panel */}
              <div className="lg:col-span-8 space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-headline font-bold text-primary flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
                    Unanswered Client Gaps ({unanswered.length})
                  </h2>
                </div>

                {unanswered.length === 0 ? (
                  <div className="text-center p-12 border border-dashed border-gray-200 rounded-3xl text-gray-400 font-semibold text-xs bg-gray-50/30">
                    No pending unanswered questions. KapBot is fully synchronized!
                  </div>
                ) : (
                  <div className="space-y-6">
                    {unanswered.map((q) => (
                      <div key={q.id} className="bg-white border border-gray-150 rounded-2xl p-6 shadow-md hover:border-gold/30 transition-all duration-300 space-y-4">
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <span className="px-2 py-0.5 rounded bg-red-100 text-red-700 text-[8px] font-extrabold uppercase">
                              Asked {q.count} {q.count === 1 ? "time" : "times"}
                            </span>
                            <h3 className="font-bold text-sm text-primary mt-2">"{q.question}"</h3>
                            {q.similar_questions && q.similar_questions.length > 0 && (
                              <div className="mt-2 text-[10px] text-text-muted italic space-y-0.5">
                                <span className="font-bold block">Similar variations asked:</span>
                                {q.similar_questions.map((sq, i) => (
                                  <span key={i} className="block">• "{sq}"</span>
                                ))}
                              </div>
                            )}
                          </div>
                          
                          <button
                            onClick={() => handleDeleteUnanswered(q.id)}
                            className="p-2 text-gray-400 hover:text-red-500 rounded-full hover:bg-gray-50"
                            title="Dismiss Question"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        {/* Inline editor panel */}
                        <div className="border-t border-gray-100 pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="sm:col-span-2">
                            <label className="text-[9px] font-bold uppercase tracking-wider text-primary block mb-1">Response Content</label>
                            <textarea
                              placeholder="Write a clear verified answer..."
                              value={answers[q.id] || ""}
                              onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })}
                              className="w-full text-xs font-semibold px-3 py-2 border border-gray-200 rounded-xl outline-none focus:border-gold"
                              rows={2}
                            />
                          </div>
                          <div>
                            <label className="text-[9px] font-bold uppercase tracking-wider text-primary block mb-1">Category</label>
                            <select
                              value={categories[q.id] || "services"}
                              onChange={(e) => setCategories({ ...categories, [q.id]: e.target.value })}
                              className="w-full text-xs font-semibold px-3 py-2 border border-gray-200 rounded-xl outline-none"
                            >
                              <option value="company">Company</option>
                              <option value="services">Services</option>
                              <option value="pricing">Pricing</option>
                              <option value="portfolio">Portfolio</option>
                              <option value="technology">Technology</option>
                              <option value="products">Products</option>
                              <option value="general">General</option>
                            </select>
                          </div>
                          <div>
                            <label className="text-[9px] font-bold uppercase tracking-wider text-primary block mb-1">Keywords (Comma separated)</label>
                            <input
                              type="text"
                              placeholder="shopify, store, price"
                              value={keywords[q.id] || ""}
                              onChange={(e) => setKeywords({ ...keywords, [q.id]: e.target.value })}
                              className="w-full text-xs font-semibold px-3 py-2 border border-gray-200 rounded-xl outline-none focus:border-gold"
                            />
                          </div>
                          <div className="sm:col-span-2 pt-2">
                            <Button
                              onClick={() => handleApprove(q.id, q.question)}
                              variant="gold"
                              className="w-full justify-center text-[10px] py-2.5"
                            >
                              <Check className="mr-2 h-4 w-4" /> Save & Approve Answer
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Add Custom Answer Sidebar */}
              <div className="lg:col-span-4 bg-gray-50 border border-gray-150 rounded-2xl p-6 space-y-6">
                <div className="flex items-center gap-2 text-primary">
                  <PlusCircle className="h-5 w-5 text-gold" />
                  <h3 className="font-headline font-bold text-sm">Add Custom Mappings</h3>
                </div>

                <form onSubmit={handleAddCustomAnswer} className="space-y-4">
                  <div>
                    <label className="text-[9px] font-bold uppercase tracking-wider text-primary block mb-1">Question Intent</label>
                    <input
                      type="text"
                      placeholder="e.g. Does CodeKap build Shopify sites?"
                      value={newQuestion}
                      onChange={(e) => setNewQuestion(e.target.value)}
                      className="w-full text-xs font-semibold px-3 py-2 border border-gray-200 rounded-xl outline-none focus:border-gold bg-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-[9px] font-bold uppercase tracking-wider text-primary block mb-1">Verified Answer</label>
                    <textarea
                      placeholder="Yes, CodeKap builds..."
                      value={newAnswer}
                      onChange={(e) => setNewAnswer(e.target.value)}
                      className="w-full text-xs font-semibold px-3 py-2 border border-gray-200 rounded-xl outline-none focus:border-gold bg-white"
                      rows={4}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-[9px] font-bold uppercase tracking-wider text-primary block mb-1">Category</label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      className="w-full text-xs font-semibold px-3 py-2 border border-gray-200 rounded-xl outline-none bg-white"
                    >
                      <option value="company">Company</option>
                      <option value="services">Services</option>
                      <option value="pricing">Pricing</option>
                      <option value="portfolio">Portfolio</option>
                      <option value="technology">Technology</option>
                      <option value="products">Products</option>
                      <option value="general">General</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[9px] font-bold uppercase tracking-wider text-primary block mb-1">Keywords (Comma separated)</label>
                    <input
                      type="text"
                      placeholder="shopify, store"
                      value={newKeywords}
                      onChange={(e) => setNewKeywords(e.target.value)}
                      className="w-full text-xs font-semibold px-3 py-2 border border-gray-200 rounded-xl outline-none focus:border-gold bg-white"
                    />
                  </div>
                  <Button type="submit" variant="primary" className="w-full justify-center py-2.5 text-[10px]">
                    Create Mapping Entry
                  </Button>
                </form>
              </div>
            </div>

            {/* Approved Knowledge Mappings list */}
            <div className="bg-white border border-gray-150 rounded-2xl p-6 space-y-6 shadow-sm">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="text-lg font-headline font-bold text-primary flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-emerald-500" />
                  Approved Knowledge Mappings ({filteredApproved.length})
                </h2>
                
                {/* Search / Filter triggers */}
                <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                  <div className="relative flex items-center flex-grow sm:flex-initial">
                    <Search className="h-4 w-4 text-gray-400 absolute left-3" />
                    <input
                      type="text"
                      placeholder="Search mappings..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="text-xs font-semibold pl-9 pr-4 py-2 rounded-xl border border-gray-200 outline-none w-full sm:w-48"
                    />
                  </div>
                  <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="text-xs font-semibold px-3 py-2 rounded-xl border border-gray-200 outline-none"
                  >
                    <option value="all">All Categories</option>
                    <option value="company">Company</option>
                    <option value="services">Services</option>
                    <option value="pricing">Pricing</option>
                    <option value="portfolio">Portfolio</option>
                    <option value="technology">Technology</option>
                    <option value="products">Products</option>
                    <option value="general">General</option>
                  </select>
                </div>
              </div>

              {filteredApproved.length === 0 ? (
                <div className="text-center p-8 text-xs text-gray-400 font-semibold border border-dashed border-gray-100 rounded-xl">
                  No matching approved answers found.
                </div>
              ) : (
                <div className="divide-y divide-gray-100 max-h-[400px] overflow-y-auto pr-2">
                  {filteredApproved.map((app) => (
                    <div key={app.id} className="py-4.5 flex justify-between items-start gap-6 hover:bg-gray-50/50 px-2 rounded-lg transition-colors">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <span className="text-[8px] bg-emerald-50 border border-emerald-100 text-emerald-600 px-2 py-0.5 rounded font-extrabold uppercase select-none">
                            {app.category}
                          </span>
                          <span className="text-[8px] text-gray-400 font-mono">
                            Approved: {new Date(app.approved_at).toLocaleDateString()}
                          </span>
                        </div>
                        <h4 className="font-bold text-xs text-primary">Q: "{app.question}"</h4>
                        <p className="text-xs text-text-muted leading-relaxed font-semibold">A: "{app.answer}"</p>
                        {app.keywords && app.keywords.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-1">
                            {app.keywords.map(kw => (
                              <span key={kw} className="text-[7.5px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded-md font-mono select-none">
                                {kw}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <button
                        onClick={() => handleDeleteApproved(app.id)}
                        className="p-2 text-gray-400 hover:text-red-500 rounded-full hover:bg-gray-50 shrink-0"
                        title="Delete Answer Mapping"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
