const fs = typeof window === "undefined" ? require("fs") : null;
const path = typeof window === "undefined" ? require("path") : null;

export interface UnansweredQuestion {
  id: string;
  question: string;
  normalized_question: string;
  language: "english" | "hindi" | "hinglish";
  timestamp: string;
  count: number;
  last_asked: string;
  status: "unanswered" | "answered";
  confidence: "high" | "medium" | "low" | "unknown";
  category: string;
  answer: string | null;
  approved: boolean;
  answered_at?: string;
  similar_questions?: string[];
}

export interface ApprovedAnswer {
  id: string;
  question: string;
  answer: string;
  keywords: string[];
  category: string;
  approved: boolean;
  approved_at: string;
}

// Memory fallback cache for Serverless/Vercel (when filesystem is read-only)
let memoryUnanswered: UnansweredQuestion[] = [];
let memoryApproved: ApprovedAnswer[] = [];
let memoryInitialized = false;

const STORAGE_DIR = path ? path.join(process.cwd(), "storage", "knowledge") : "";
const UNANSWERED_FILE = path ? path.join(STORAGE_DIR, "unanswered-questions.json") : "";
const APPROVED_FILE = path ? path.join(STORAGE_DIR, "approved-answers.json") : "";

function ensureDirectory() {
  if (typeof window !== "undefined" || !fs || !path) return;
  try {
    if (!fs.existsSync(STORAGE_DIR)) {
      fs.mkdirSync(STORAGE_DIR, { recursive: true });
    }
  } catch (e: any) {
    console.warn("Storage directory creation skipped (read-only environment):", e.message);
  }
}

function readJSONFile<T>(filePath: string, defaultValue: T): T {
  if (typeof window !== "undefined" || !fs) return defaultValue;
  try {
    ensureDirectory();
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, "utf-8");
      return JSON.parse(data) as T;
    }
  } catch (e: any) {
    console.warn(`Failed reading file ${filePath}:`, e.message);
  }
  return defaultValue;
}

function writeJSONFile(filePath: string, data: any): boolean {
  if (typeof window !== "undefined" || !fs) return false;
  try {
    ensureDirectory();
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
    return true;
  } catch (e: any) {
    console.warn(`Write to path ${filePath} failed (serverless environment):`, e.message);
    return false;
  }
}

// Basic Jaccard similarity matcher
export function getSimilarity(str1: string, str2: string): number {
  const clean = (s: string) => s.toLowerCase().replace(/[^\w\s\u0900-\u097F]/g, "").trim();
  const s1 = clean(str1);
  const s2 = clean(str2);
  if (s1 === s2) return 1.0;
  if (!s1 || !s2) return 0;

  const t1 = s1.split(/\s+/);
  const t2 = s2.split(/\s+/);

  const set1 = new Set(t1);
  const set2 = new Set(t2);

  const intersect = new Set([...set1].filter(x => set2.has(x)));
  const union = new Set([...set1, ...set2]);

  return intersect.size / union.size;
}

import { seedAnswers } from "./seed-data";

export class KnowledgeStore {
  private static initialize() {
    if (memoryInitialized) return;
    memoryUnanswered = readJSONFile<UnansweredQuestion[]>(UNANSWERED_FILE, []);
    const loadedApproved = readJSONFile<ApprovedAnswer[]>(APPROVED_FILE, []);
    
    if (loadedApproved.length === 0) {
      memoryApproved = seedAnswers.map(ans => ({
        ...ans,
        id: ans.id,
        question: ans.question,
        answer: ans.answer,
        keywords: ans.keywords,
        category: ans.category,
        approved: ans.approved,
        approved_at: ans.approved_at
      }));
      writeJSONFile(APPROVED_FILE, memoryApproved);
    } else {
      memoryApproved = loadedApproved;
    }
    
    memoryInitialized = true;
  }

  static getUnansweredQuestions(): UnansweredQuestion[] {
    this.initialize();
    return memoryUnanswered;
  }

  static saveUnansweredQuestion(qText: string, lang: "english" | "hindi" | "hinglish", category = "general") {
    this.initialize();
    const cleanQ = qText.trim();
    if (!cleanQ) return;

    // 1. Try to find a similar existing unanswered question (threshold: 0.5)
    const existing = memoryUnanswered.find(
      (item) => getSimilarity(item.question, cleanQ) > 0.5
    );

    if (existing) {
      existing.count += 1;
      existing.last_asked = new Date().toISOString();
      if (!existing.similar_questions) existing.similar_questions = [];
      if (!existing.similar_questions.includes(cleanQ) && existing.question !== cleanQ) {
        existing.similar_questions.push(cleanQ);
      }
    } else {
      // 2. Create a new unanswered record
      const newRecord: UnansweredQuestion = {
        id: `uq_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
        question: cleanQ,
        normalized_question: cleanQ.toLowerCase().replace(/[^\w\s]/g, ""),
        language: lang,
        timestamp: new Date().toISOString(),
        count: 1,
        last_asked: new Date().toISOString(),
        status: "unanswered",
        confidence: "unknown",
        category,
        answer: null,
        approved: false,
        similar_questions: []
      };
      memoryUnanswered.push(newRecord);
    }

    // 3. Write back to disk (falls back gracefully on serverless)
    writeJSONFile(UNANSWERED_FILE, memoryUnanswered);
  }

  static getApprovedAnswers(): ApprovedAnswer[] {
    this.initialize();
    return memoryApproved;
  }

  static approveAnswer(uqId: string, answerText: string, category: string, keywords: string[]): boolean {
    this.initialize();
    const uqIndex = memoryUnanswered.findIndex(q => q.id === uqId);
    if (uqIndex === -1) return false;

    const uq = memoryUnanswered[uqIndex];

    // Remove from unanswered
    memoryUnanswered.splice(uqIndex, 1);
    writeJSONFile(UNANSWERED_FILE, memoryUnanswered);

    // Add to approved
    const newApproved: ApprovedAnswer = {
      id: `app_${Date.now()}`,
      question: uq.question,
      answer: answerText,
      keywords: keywords.map(k => k.trim().toLowerCase()).filter(Boolean),
      category: category,
      approved: true,
      approved_at: new Date().toISOString()
    };

    memoryApproved.push(newApproved);
    writeJSONFile(APPROVED_FILE, memoryApproved);
    return true;
  }

  static saveApprovedAnswer(question: string, answerText: string, category: string, keywords: string[]) {
    this.initialize();
    const newApproved: ApprovedAnswer = {
      id: `app_${Date.now()}`,
      question: question.trim(),
      answer: answerText.trim(),
      keywords: keywords.map(k => k.trim().toLowerCase()).filter(Boolean),
      category: category,
      approved: true,
      approved_at: new Date().toISOString()
    };

    memoryApproved.push(newApproved);
    writeJSONFile(APPROVED_FILE, memoryApproved);
  }

  static deleteApprovedAnswer(id: string): boolean {
    this.initialize();
    const index = memoryApproved.findIndex(a => a.id === id);
    if (index === -1) return false;

    memoryApproved.splice(index, 1);
    writeJSONFile(APPROVED_FILE, memoryApproved);
    return true;
  }

  static deleteUnansweredQuestion(id: string): boolean {
    this.initialize();
    const index = memoryUnanswered.findIndex(q => q.id === id);
    if (index === -1) return false;

    memoryUnanswered.splice(index, 1);
    writeJSONFile(UNANSWERED_FILE, memoryUnanswered);
    return true;
  }

  // Searches approved custom answers for semantic matching
  static searchApprovedAnswers(query: string): ApprovedAnswer | null {
    this.initialize();
    if (memoryApproved.length === 0) return null;

    const cleanQuery = query.toLowerCase().trim();
    let bestMatch: ApprovedAnswer | null = null;
    let maxSimilarity = 0;

    for (const app of memoryApproved) {
      // 1. Exact match on question or keywords
      if (app.question.toLowerCase() === cleanQuery || app.keywords.includes(cleanQuery)) {
        return app;
      }

      // 2. Token overlap similarity
      const sim = getSimilarity(app.question, query);
      if (sim > maxSimilarity && sim >= 0.45) {
        maxSimilarity = sim;
        bestMatch = app;
      }
    }

    return bestMatch;
  }
}
