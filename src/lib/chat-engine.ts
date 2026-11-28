import { detectIntent } from "./intent";
import { searchKnowledge } from "./search";
import { buildResponse, ChatResponse } from "./response-builder";
import { KnowledgeStore } from "./knowledge-store";

export type LanguageType = "en" | "hi" | "hinglish";

export function detectLanguage(query: string): LanguageType {
  const normalized = query.toLowerCase();

  // Hindi Unicode range: \u0900-\u097F
  const hasHindiChars = /[\u0900-\u097F]/.test(query);
  if (hasHindiChars) {
    return "hi";
  }

  const hinglishWords = [
    "bhai", "yaar", "kya", "haal", "kaun", "hai", "piyoge", "chai",
    "shaadi", "love", "bore", "banegi", "banega", "chahiye", "badhiya",
    "batao", "kuch", "karoge", "kitne", "me", "tum", "tu", "sab", "mast",
    "kaam", "shuru", "par", "aaj", "kis", "baat", "karein", "zarur", "kar",
    "sakta", "hoon", "bas", "check", "aaye", "daam", "paise", "kharcha", "bana",
    "doge", "karte", "ho", "pe"
  ];

  if (hinglishWords.some((w) => normalized.includes(w))) {
    return "hinglish";
  }

  return "en";
}

function classifyCategory(query: string): string {
  const q = query.toLowerCase();
  if (q.includes("price") || q.includes("cost") || q.includes("charge") || q.includes("rupees") || q.includes("rate") || q.includes("paise")) return "pricing";
  if (q.includes("app") || q.includes("website") || q.includes("software") || q.includes("develop") || q.includes("code")) return "services";
  if (q.includes("work") || q.includes("portfolio") || q.includes("project") || q.includes("showcase") || q.includes("client")) return "portfolio";
  if (q.includes("tech") || q.includes("flutter") || q.includes("react") || q.includes("nextjs") || q.includes("php")) return "technology";
  if (q.includes("office") || q.includes("address") || q.includes("where") || q.includes("call") || q.includes("contact") || q.includes("phone")) return "contact";
  if (q.includes("who") || q.includes("about") || q.includes("codekap") || q.includes("found")) return "company";
  return "general";
}

export async function getBotResponse(userMessage: string): Promise<ChatResponse> {
  const query = userMessage.trim();
  if (!query) {
    return {
      text: "I didn't receive a message. How can I help you?",
      quickReplies: ["Website Development", "Mobile Apps", "Pricing"]
    };
  }

  // 1. Detect query language preference
  const lang = detectLanguage(query);

  // 2. Detect user query intent
  const intentMatch = detectIntent(query);

  // 3. Safety refusal check runs first
  if (intentMatch.type.startsWith("R_")) {
    return buildResponse(intentMatch.type, [], lang);
  }

  // 4. Search Approved Custom Answers
  const customAnswer = KnowledgeStore.searchApprovedAnswers(query);
  if (customAnswer) {
    return {
      text: customAnswer.answer,
      title: "Verified Response",
      category: customAnswer.category,
      quickReplies: ["Website Development", "Mobile Apps", "Pricing Packages"]
    };
  }

  // 5. Casual talk/Greeting check bypasses knowledge base requirements
  const isGreetingOrCasual =
    intentMatch.type === "GREETING" ||
    intentMatch.type === "THANK_YOU" ||
    intentMatch.type === "IDENTITY" ||
    intentMatch.type.startsWith("H_") ||
    intentMatch.type.startsWith("S_");

  if (isGreetingOrCasual) {
    const searchResults = await searchKnowledge(query);
    return buildResponse(intentMatch.type, searchResults, lang);
  }

  // 6. Perform fuzzy search across compiled knowledge base
  const searchResults = await searchKnowledge(query);
  
  // Evaluate confidence (lower score is more relevant in Fuse.js, threshold 0.45)
  const topMatch = searchResults[0];
  const isConfident = topMatch && topMatch.score !== undefined && topMatch.score <= 0.45;

  if (isConfident) {
    // Route to GENERAL_SEARCH if we matched a knowledge doc confidently
    return buildResponse("GENERAL_SEARCH", searchResults, lang);
  }

  // 7. Log unanswered question (Knowledge Gap)
  const category = classifyCategory(query);
  
  // Ignore short generic terms (like "hello", "ok", "yes", etc.) from spamming unanswered-questions
  const isGenericWord = query.split(/\s+/).length <= 1 && !["shopify", "wordpress", "lms", "erp", "crm"].includes(query.toLowerCase());
  
  if (!isGenericWord) {
    const storeLang = lang === "hi" ? "hindi" : lang === "hinglish" ? "hinglish" : "english";
    KnowledgeStore.saveUnansweredQuestion(query, storeLang, category);
  }

  // 8. Return friendly unknown response
  let fallbackText = "";
  if (lang === "hinglish") {
    fallbackText = "Hmm, ye wala question mere current CodeKap knowledge base me properly available nahi hai 😄\n\nMain ise note kar raha hoon. Tab tak aap direct team se bhi confirm kar sakte hain.";
  } else if (lang === "hi") {
    fallbackText = "यह एक अच्छा प्रश्न है। मुझे वर्तमान में कोडेकैप नॉलेज बेस में इसका कोई सटीक उत्तर नहीं मिला। मैंने इसे समीक्षा के लिए नोट कर लिया है।";
  } else {
    fallbackText = "That's a good question. I don't currently have a verified answer for this in my CodeKap knowledge base.\n\nI've noted it for review.";
  }

  return {
    text: fallbackText,
    title: "Knowledge Gap",
    quickReplies: ["Pricing Packages", "Case Studies", "Book Call"]
  };
}
