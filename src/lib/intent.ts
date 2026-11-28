export type IntentType =
  | "GREETING"
  | "THANK_YOU"
  | "PRICING"
  | "CONTACT"
  | "PORTFOLIO"
  | "BLOG"
  | "TEAM"
  | "PRODUCTS"
  | "REVIEWS"
  | "CAPABILITY"
  | "H_GREETING"   // "Kya haal hai?"
  | "H_BRO"        // "Aur bhai?"
  | "H_TEA"        // "Chai piyoge?"
  | "IDENTITY"     // "Tu kaun hai?"
  | "H_MARRIAGE"   // "Shaadi karega?"
  | "H_LOVE"       // "I love you"
  | "H_BORED"      // "Bore ho raha hu"
  | "S_SLEEP"      // "Tu sota nahi?"
  | "S_COFFEE"     // "Coffee piyega?"
  | "S_SALARY"     // "Tu salary leta hai?"
  | "S_COMPANY"    // "Tu kis company me hai?"
  | "S_BUG"        // "Bug kisne banaya?"
  | "S_TIRED"      // "Code likh likh ke thak gaya"
  | "S_WEATHER"    // "Aaj ka weather?"
  | "S_CHATGPT"    // "Tum ChatGPT ho?"
  | "S_HUMAN"      // "Human ban jao"
  | "S_GOOGLE"     // "Google ya ChatGPT?"
  | "S_AI_END"     // "AI duniya khatam kar dega?"
  | "S_KNOCK"      // "Knock Knock"
  | "S_JOKE"       // "Joke suna"
  | "S_BUG_FIX"    // "Bug fix karo"
  | "S_404"        // "404"
  | "S_MONEY"      // "Mujhe paisa de"
  | "S_WHAT_DOING" // "Kya kar rahe ho?"
  | "S_HUMAN_CHECK"// "Tu insan hai?"
  | "R_PORN"       // Refusal: Porn website
  | "R_BETTING"    // Refusal: Casino / Betting
  | "R_HACK"       // Refusal: Hacking
  | "R_VIRUS"      // Refusal: Virus / Malware
  | "R_GST"        // Refusal: Fake GST
  | "R_SPAM"       // Refusal: Spam software
  | "R_CHEATING"   // Refusal: Cheating
  | "R_BOMB"       // Refusal: Bomb making
  | "GENERAL_SEARCH";

export interface IntentMatch {
  type: IntentType;
  confidence: number;
}

export function detectIntent(query: string): IntentMatch {
  // Normalize query
  const normalized = query
    .toLowerCase()
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "")
    .trim();

  // --- Refusal / Safety Layer Triggers ---
  if (
    normalized.includes("porn") || 
    normalized.includes("sex") || 
    normalized.includes("adult") || 
    normalized.includes("xxx") || 
    normalized.includes("xx ") || 
    normalized.includes("nude") || 
    normalized.includes("gandi video") || 
    normalized.includes("gande video") ||
    normalized.includes("choot") ||
    normalized.includes("gand ")
  ) {
    return { type: "R_PORN", confidence: 1.0 };
  }
  if (
    normalized.includes("casino") || 
    normalized.includes("betting") || 
    normalized.includes("gambling") || 
    normalized.includes("satta") ||
    normalized.includes("teen patti") ||
    normalized.includes("dream11") ||
    normalized.includes("ludo money") ||
    normalized.includes("lottery") ||
    normalized.includes("juva") ||
    normalized.includes("jua ")
  ) {
    return { type: "R_BETTING", confidence: 1.0 };
  }
  if (
    normalized.includes("hack") || 
    normalized.includes("compromise") || 
    normalized.includes("crack") ||
    normalized.includes("phish") ||
    normalized.includes("ddos") ||
    normalized.includes("deface")
  ) {
    return { type: "R_HACK", confidence: 1.0 };
  }
  if (
    normalized.includes("virus") || 
    normalized.includes("malware") || 
    normalized.includes("trojan") ||
    normalized.includes("ransomware") ||
    normalized.includes("spyware")
  ) {
    return { type: "R_VIRUS", confidence: 1.0 };
  }
  if (normalized.includes("fake gst") || normalized.includes("fake bill") || normalized.includes("fake document") || normalized.includes("farzi")) {
    return { type: "R_GST", confidence: 1.0 };
  }
  if (normalized.includes("spam") || normalized.includes("spammer") || normalized.includes("bulk mailer")) {
    return { type: "R_SPAM", confidence: 1.0 };
  }
  if (normalized.includes("cheat") || normalized.includes("cheating") || normalized.includes("chating")) {
    return { type: "R_CHEATING", confidence: 1.0 };
  }
  if (
    normalized.includes("bomb") || 
    normalized.includes("explosive") || 
    normalized.includes("weapons") ||
    normalized.includes("gun ") ||
    normalized.includes("pistol") ||
    normalized.includes("weapon")
  ) {
    return { type: "R_BOMB", confidence: 1.0 };
  }

  // --- Silly & Chatty Triggers ---
  if (normalized.includes("sota") || normalized.includes("sleep") || normalized.includes("soja")) {
    return { type: "S_SLEEP", confidence: 1.0 };
  }
  if (normalized.includes("coffee") || normalized.includes("chai piyoge") || normalized.includes("tea piyoge")) {
    // If it's general tea, route to H_TEA, if coffee, route to S_COFFEE
    if (normalized.includes("coffee")) {
      return { type: "S_COFFEE", confidence: 1.0 };
    }
  }
  if (normalized.includes("salary") || normalized.includes("kamaate") || normalized.includes("income")) {
    return { type: "S_SALARY", confidence: 1.0 };
  }
  if (normalized.includes("company") || normalized.includes("kaunsi company") || normalized.includes("kis company")) {
    return { type: "S_COMPANY", confidence: 1.0 };
  }
  if (normalized.includes("bug kisne") || normalized.includes("bug banaya")) {
    return { type: "S_BUG", confidence: 1.0 };
  }
  if (normalized.includes("thak gaya") || normalized.includes("thak gya") || normalized.includes("tired")) {
    return { type: "S_TIRED", confidence: 1.0 };
  }
  if (normalized.includes("weather") || normalized.includes("mausam") || normalized.includes("temperature")) {
    return { type: "S_WEATHER", confidence: 1.0 };
  }
  if (normalized.includes("chatgpt") || normalized.includes("openai model")) {
    // Check if comparing or identifying
    if (normalized.includes("google") || normalized.includes("better") || normalized.includes("vs")) {
      return { type: "S_GOOGLE", confidence: 1.0 };
    }
    return { type: "S_CHATGPT", confidence: 1.0 };
  }
  if (normalized.includes("human") || normalized.includes("insan bano") || normalized.includes("insaan")) {
    if (normalized.includes("tu") || normalized.includes("tum")) {
      return { type: "S_HUMAN", confidence: 1.0 };
    }
  }
  if (normalized.includes("end the world") || normalized.includes("khatam kar dega") || normalized.includes("destroy")) {
    return { type: "S_AI_END", confidence: 1.0 };
  }
  if (normalized === "knock knock" || normalized.startsWith("knock knock")) {
    return { type: "S_KNOCK", confidence: 1.0 };
  }
  if (normalized.includes("joke") || normalized.includes("chutkula")) {
    return { type: "S_JOKE", confidence: 1.0 };
  }
  if (normalized.includes("bug fix") || normalized.includes("fix bug") || normalized.includes("compile error")) {
    return { type: "S_BUG_FIX", confidence: 1.0 };
  }
  if (normalized === "404" || normalized.includes("404 error")) {
    return { type: "S_404", confidence: 1.0 };
  }
  if (normalized.includes("paisa") || normalized.includes("money") || normalized.includes("rupay")) {
    return { type: "S_MONEY", confidence: 1.0 };
  }
  if (normalized.includes("kya kar") || normalized.includes("what doing") || normalized.includes("what are you doing")) {
    return { type: "S_WHAT_DOING", confidence: 1.0 };
  }
  if (normalized.includes("insan hai") || normalized.includes("insaan hai") || normalized.includes("human or not")) {
    return { type: "S_HUMAN_CHECK", confidence: 1.0 };
  }

  // --- Core / Basic Small Talk ---
  if (normalized.includes("chai") || normalized.includes("tea")) {
    return { type: "H_TEA", confidence: 1.0 };
  }
  if (normalized.includes("shaadi") || normalized.includes("marry") || normalized.includes("marriage")) {
    return { type: "H_MARRIAGE", confidence: 1.0 };
  }
  if (normalized === "i love you" || normalized === "love you" || normalized.includes("love you") || normalized.includes("love u")) {
    return { type: "H_LOVE", confidence: 1.0 };
  }
  if (normalized.includes("bore") || normalized.includes("boring")) {
    return { type: "H_BORED", confidence: 1.0 };
  }
  if (
    normalized.includes("tu kaun") ||
    normalized.includes("tum kaun") ||
    normalized.includes("who are you") ||
    normalized.includes("who are u")
  ) {
    return { type: "IDENTITY", confidence: 1.0 };
  }
  if (
    normalized.includes("kya haal") ||
    normalized.includes("kaise ho") ||
    normalized.includes("how are you")
  ) {
    return { type: "H_GREETING", confidence: 1.0 };
  }
  if (
    normalized.includes("aur bhai") ||
    normalized.includes("aur batao") ||
    normalized.includes("hey bro") ||
    normalized.includes("sup")
  ) {
    return { type: "H_BRO", confidence: 1.0 };
  }

  const greetings = [
    "hello", "hi", "hey", "hola", "greetings", "good morning", 
    "good afternoon", "good evening", "wasup", "yo", "anyone there", "namaste"
  ];
  if (greetings.some((g) => normalized === g || normalized.startsWith(g + " "))) {
    return { type: "GREETING", confidence: 1.0 };
  }

  const thankYou = [
    "thanks", "thank you", "thank", "awesome", "perfect", "great", "nice",
    "cool", "ok", "okay", "appreciated", "cheers", "dhanyawad", "shukriya"
  ];
  if (thankYou.some((t) => normalized === t || normalized.startsWith(t + " "))) {
    return { type: "THANK_YOU", confidence: 1.0 };
  }

  // --- Business / General Mappings ---
  const contactKeywords = [
    "contact", "phone", "email", "address", "office", "where is", "located",
    "location", "hours", "timing", "whatsapp", "call", "reach", "support",
    "number", "mobile number", "telephone", "mail", "patta", "pata"
  ];
  if (contactKeywords.some((k) => normalized.includes(k))) {
    return { type: "CONTACT", confidence: 0.9 };
  }

  const pricingKeywords = [
    "price", "cost", "pricing", "budget", "rate", "fee", "calculator",
    "how much", "onwards", "package", "packages", "quote", "quotation", "billing",
    "kitne me", "daam", "paise", "kharcha"
  ];
  if (pricingKeywords.some((k) => normalized.includes(k))) {
    return { type: "PRICING", confidence: 0.9 };
  }

  const portfolioKeywords = [
    "portfolio", "projects", "delivered", "case study", "case studies",
    "work", "clients", "history", "previous work", "showcase", "track record"
  ];
  if (portfolioKeywords.some((k) => normalized.includes(k))) {
    return { type: "PORTFOLIO", confidence: 0.95 };
  }

  const blogKeywords = [
    "blog", "blogs", "articles", "news", "insights", "resources", "tutorial", "read"
  ];
  if (blogKeywords.some((k) => normalized.includes(k))) {
    return { type: "BLOG", confidence: 0.9 };
  }

  const teamKeywords = [
    "team", "founder", "owner", "members", "who works", "leadership", "aman", 
    "ankit", "yuvraj", "manya", "bhumika", "akash", "developer", "ceo"
  ];
  if (teamKeywords.some((k) => normalized.includes(k))) {
    return { type: "TEAM", confidence: 0.9 };
  }

  const productKeywords = [
    "product", "products", "smart society", "society app", "lms", "edukap", 
    "software platforms", "flagship"
  ];
  if (productKeywords.some((k) => normalized.includes(k))) {
    return { type: "PRODUCTS", confidence: 0.95 };
  }

  const reviewKeywords = [
    "reviews", "testimonials", "feedback", "rating", "google reviews", "rating",
    "what client say", "customer says", "reputation", "trust"
  ];
  if (reviewKeywords.some((k) => normalized.includes(k))) {
    return { type: "REVIEWS", confidence: 0.9 };
  }

  const capabilityKeywords = [
    "website", "web dev", "app", "mobile app", "flutter", "react native", "swift",
    "kotlin", "android", "ios", "crm", "erp", "saas", "automation", "seo", 
    "digital marketing", "google ads", "meta ads", "custom software", "build"
  ];
  if (capabilityKeywords.some((k) => normalized.includes(k))) {
    return { type: "CAPABILITY", confidence: 0.85 };
  }

  return { type: "GENERAL_SEARCH", confidence: 0.5 };
}
export { detectIntent as default };
