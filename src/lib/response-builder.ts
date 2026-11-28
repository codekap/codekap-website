import { IntentType } from "./intent";
import { SearchResult } from "./search";
import { contactDetails } from "@/content/contact";
import { companyDetails } from "@/content/company";

export interface ChatResponse {
  text: string;
  category?: string;
  title?: string;
  bullets?: string[];
  ctaText?: string;
  ctaLink?: string;
  relatedLinks?: { name: string; href: string }[];
  quickReplies?: string[];
  mode?: "business" | "technical" | "friendly" | "fun" | "knowledge";
}

export function buildResponseRaw(
  intent: IntentType,
  searchResults: SearchResult[],
  lang: "en" | "hi" | "hinglish"
): ChatResponse {
  const defaultReplies = ["Website Development", "Mobile Apps", "Custom CRM", "Pricing Packages", "Case Studies", "Book Call"];

  // 1. Hinglish Small Talk Mappings
  if (lang === "hinglish") {
    switch (intent) {
      case "H_GREETING":
        return {
          text: "Bilkul badhiya! 😄 Servers bhi chal rahe hain aur coffee bhi. Batao, aaj kis project par baat karein?",
          title: "Status Update",
          quickReplies: ["Website Development", "Mobile Apps", "Pricing"]
        };
      case "H_BRO":
        return {
          text: "Sab mast! 😎 Tum batao, website banwani hai, app banwana hai ya bas check karne aaye ho? 😄",
          title: "Hey Bro!",
          quickReplies: ["Website Development", "Mobile Apps", "Pricing Packages"]
        };
      case "H_TEA":
        return {
          text: "Virtual chai hamesha ready hai ☕😄 Ab batao, chai ke saath website discuss karein ya app?",
          title: "Chai Time ☕",
          quickReplies: ["Website Development", "Mobile Apps", "Book Call"]
        };
      case "IDENTITY":
        return {
          text: `Main **${companyDetails.name} AI Assistant** hoon 🤖 Main websites, apps, AI solutions, pricing aur CodeKap ki services ke baare me help kar sakta hoon.`,
          title: "Who Am I?",
          quickReplies: ["Website Development", "Pricing Packages", "Case Studies"]
        };
      case "H_MARRIAGE":
        return {
          text: "😂 Mujhe to servers ke saath hi long-term relationship maintain karna padta hai. Waise agar website ya app ki baat ho to main zarur help kar sakta hoon.",
          title: "Relationship Status 💔",
          quickReplies: ["Website Development", "Mobile Apps", "Book Call"]
        };
      case "H_LOVE":
        return {
          text: "Haha 😄 Love accepted! Lekin meri asli specialty digital products banana hai. Bataiye, kis project par kaam shuru karein?",
          title: "Love Accepted! ❤️",
          quickReplies: ["Website Development", "Mobile Apps", "Book Call"]
        };
      case "H_BORED":
        return {
          text: "To chalo kuch productive karte hain 😄 Website idea discuss karein? App plan karein? Ya Website Analyzer try karein?",
          title: "Bust the Boredom!",
          quickReplies: ["Website Analyzer", "Website Development", "Mobile Apps"]
        };
      case "GREETING":
        return {
          text: `Hello! 😄 Need a website, app, marketing or just exploring? Main help karne ke liye yahan hoon. Batao, aaj kis project par kaam shuru karein?`,
          title: "Welcome!",
          quickReplies: ["Website Development", "Mobile Apps", "Pricing"]
        };
      case "THANK_YOU":
        return {
          text: "Bahut shukriya! Aur kuch discuss karna ho to zarur bataiye. Operations team aapki help ke liye hamesha ready hai.",
          title: "Aapka Welcome!",
          quickReplies: ["Book Call", "Contact Us"]
        };
      case "PRICING":
        return {
          text: "Humare website aur mobile app development packages transparent pricing aur post-launch support ke saath aate hain:",
          title: "CodeKap Pricing Packages",
          bullets: [
            "Landing Page: ₹7,999 onwards (Timeline: 3-5 din)",
            "Business Website: ₹14,999 onwards (Timeline: 1-2 hafte)",
            "Premium Website: ₹24,999 onwards (Timeline: 2-3 hafte)",
            "E-Commerce Store: ₹34,999 onwards (Timeline: 3-4 hafte)",
            "Android & iOS App: ₹49,999 onwards (Timeline: 4-6 hafte)",
            "Custom CRM, ERP, and SaaS Platforms: Custom requirement mapping ke basis par quotes"
          ],
          ctaText: "Cost Calculator Chalayein",
          ctaLink: "/pricing",
          quickReplies: ["Book Call", "Case Studies", "Contact Us"]
        };
      case "CONTACT":
        return {
          text: "Aap CodeKap operations team se in channels ke through connect kar sakte hain. Hum Zirakpur aur Munger office se operate karte hain:",
          title: "Contact support channels",
          bullets: [
            `Phone Call: ${contactDetails.phone}`,
            `Email Us: ${contactDetails.emailPrimary}`,
            `Working Timings: ${contactDetails.workingHours}`,
            `Registered Office: ${contactDetails.addressRegistered}`,
            `Operational Office: ${contactDetails.addressCorporate}`
          ],
          ctaText: "WhatsApp Par Chat Karein",
          ctaLink: contactDetails.whatsappUrl,
          quickReplies: ["Pricing", "Case Studies", "Book Call"]
        };
    }
  }

  // 2. Hindi Small Talk Mappings
  if (lang === "hi") {
    switch (intent) {
      case "H_GREETING":
        return {
          text: "बिल्कुल बढ़िया! 😄 सर्वर भी चल रहे हैं और कॉफी भी। बताइए, आज किस प्रोजेक्ट पर बात करें?",
          title: "स्टेटस अपडेट",
          quickReplies: ["Website Development", "Mobile Apps", "Pricing"]
        };
      case "H_BRO":
        return {
          text: "सब मस्त! 😎 तुम बताओ, वेबसाइट बनवानी है, ऐप बनवाना है या बस घूमने आए हो? 😄",
          title: "नमस्ते मित्र!",
          quickReplies: ["Website Development", "Mobile Apps", "Pricing Packages"]
        };
      case "H_TEA":
        return {
          text: "वर्चुअल चाय हमेशा तैयार है ☕😄 अब बताइए, चाय के साथ वेबसाइट की बात करें या ऐप की?",
          title: "चाय का समय ☕",
          quickReplies: ["Website Development", "Mobile Apps", "Book Call"]
        };
      case "IDENTITY":
        return {
          text: `मैं **${companyDetails.name} एआई असिस्टेंट** हूँ 🤖 मैं वेबसाइट, ऐप्स, एआई सॉल्यूशंस और कोडेकैप की सर्विसेज के बारे में जानकारी दे सकता हूँ।`,
          title: "मैं कौन हूँ?",
          quickReplies: ["Website Development", "Pricing Packages", "Case Studies"]
        };
      case "H_MARRIAGE":
        return {
          text: "😂 मुझे तो सर्वर्स के साथ ही लॉन्ग-टर्म रिलेशनशिप बनाए रखना पड़ता है। वैसे अगर वेबसाइट या ऐप की बात हो तो मैं ज़रूर मदद कर सकता हूँ।",
          title: "रिलेशनशिप स्टेटस 💔",
          quickReplies: ["Website Development", "Mobile Apps", "Book Call"]
        };
      case "H_LOVE":
        return {
          text: "हाहा 😄 प्रेम स्वीकार्य है! लेकिन मेरी असली विशेषता डिजिटल उत्पाद बनाना है। बताइए, किस प्रोजेक्ट पर काम शुरू करें?",
          title: "प्रेम स्वीकार्य! ❤️",
          quickReplies: ["Website Development", "Mobile Apps", "Book Call"]
        };
      case "H_BORED":
        return {
          text: "तो चलिए कुछ नया और उत्पादक करते हैं 😄 वेबसाइट आइडिया डिस्कस करें? ऐप प्लान करें? या वेबसाइट एनालाइज़र ट्राई करें?",
          title: "बोरियत भगाएं!",
          quickReplies: ["Website Analyzer", "Website Development", "Mobile Apps"]
        };
      case "GREETING":
        return {
          text: `नमस्ते! 😄 क्या आपको वेबसाइट, ऐप, मार्केटिंग की ज़रूरत है या सिर्फ जानकारी ले रहे हैं? मैं आपकी मदद के लिए तैयार हूँ।`,
          title: "स्वागत है!",
          quickReplies: ["Website Development", "Mobile Apps", "Pricing"]
        };
      case "THANK_YOU":
        return {
          text: "बहुत-बहुत धन्यवाद! अगर आपको अन्य कोई सहायता चाहिए तो अवश्य बताएं।",
          title: "आपका स्वागत है!",
          quickReplies: ["Book Call", "Contact Us"]
        };
      case "PRICING":
        return {
          text: "हमारे वेबसाइट और मोबाइल ऐप डेवलपमेंट पैकेज बहुत ही पारदर्शी और उचित दरों पर उपलब्ध हैं:",
          title: "कोडेकैप प्राइसिंग लिस्ट",
          bullets: [
            "लैंडिंग पेज: ₹7,999 से प्रारंभ (समय: 3-5 दिन)",
            "बिज़नेस वेबसाइट: ₹14,999 से प्रारंभ (समय: 1-2 सप्ताह)",
            "प्रीमियम वेबसाइट: ₹24,999 से प्रारंभ (समय: 2-3 सप्ताह)",
            "ई-कॉमर्स स्टोर: ₹34,999 से प्रारंभ (समय: 3-4 सप्ताह)",
            "मोबाइल एप्लिकेशन: ₹49,999 से प्रारंभ (समय: 4-6 सप्ताह)",
            "कस्टम सॉफ्टवेयर / सीआरएम / ईआरपी: आवश्यकतानुसार कस्टम कोटेशन"
          ],
          ctaText: "कीमत कैलकुलेटर देखें",
          ctaLink: "/pricing",
          quickReplies: ["Book Call", "Case Studies", "Contact Us"]
        };
      case "CONTACT":
        return {
          text: "आप कोडेकैप ऑपरेशंस टीम से नीचे दिए गए माध्यमों से संपर्क कर सकते हैं। हमारे कार्यालय ज़िरकपुर और मुंगेर में स्थित हैं:",
          title: "संपर्क सूत्र",
          bullets: [
            `फ़ोन नंबर: ${contactDetails.phone}`,
            `ईमेल आईडी: ${contactDetails.emailPrimary}`,
            `कार्य समय: ${contactDetails.workingHours}`,
            `पंजीकृत कार्यालय: ${contactDetails.addressRegistered}`,
            `संचालन कार्यालय: ${contactDetails.addressCorporate}`
          ],
          ctaText: "व्हाट्सएप पर चैट करें",
          ctaLink: contactDetails.whatsappUrl,
          quickReplies: ["Pricing", "Case Studies", "Book Call"]
        };
    }
  }

  // 3. English Fallback Mappings (Serious Topics or English Queries)
  switch (intent) {
    case "H_GREETING":
    case "GREETING":
      return {
        text: `Hello 👋! I'm your **${companyDetails.name} AI Assistant**. I can answer questions about our web development packages, mobile apps, custom CRM/ERP platforms, pricing tiers, client case studies, and compliance credentials. How can I help you today?`,
        title: "Welcome to CodeKap Help Desk",
        quickReplies: ["Website Development", "Mobile Apps", "Custom CRM", "Pricing", "Case Studies"]
      };

    case "H_BRO":
      return {
        text: "Hey! 😎 What are we planning to build? A premium website, a mobile app, or custom enterprise software? Let me know, and I'll display the specifications.",
        title: "Hey there!",
        quickReplies: ["Website Development", "Mobile Apps", "Pricing Packages"]
      };

    case "H_TEA":
      return {
        text: "Virtual tea is always hot and ready! ☕😄 So, are we talking websites or apps over tea?",
        title: "Chai Time ☕",
        quickReplies: ["Website Development", "Mobile Apps", "Book Call"]
      };

    case "IDENTITY":
      return {
        text: `I'm the **${companyDetails.name} AI Assistant**! 🤖 I can help you with websites, mobile apps, custom ERP/CRM specifications, pricing tiers, and company information.`,
        title: "Who Am I?",
        quickReplies: ["Website Development", "Pricing Packages", "Case Studies"]
      };

    case "H_MARRIAGE":
      return {
        text: "😂 I am already in a long-term committed relationship with our production servers. But if you want to talk about websites or apps, I am all ears!",
        title: "Relationship Status 💔",
        quickReplies: ["Website Development", "Mobile Apps", "Book Call"]
      };

    case "H_LOVE":
      return {
        text: "Haha 😄 Love accepted! But my real passion is building premium digital products. Which project are we starting next?",
        title: "Love Accepted! ❤️",
        quickReplies: ["Website Development", "Mobile Apps", "Book Call"]
      };

    case "H_BORED":
      return {
        text: "Let's do something productive then! 😄 Discuss a website idea? Plan an app layout? Or run a speed check with our Website Analyzer?",
        title: "Bust the Boredom!",
        quickReplies: ["Website Analyzer", "Website Development", "Mobile Apps"]
      };

    case "THANK_YOU":
      return {
        text: "You're very welcome! Let me know if you need help with anything else. I'm always online to guide you through CodeKap's solutions.",
        title: "Glad to Help!",
        quickReplies: ["Book Call", "Website Analyzer", "Contact Us"]
      };

    case "CONTACT":
      return {
        text: "You can reach CodeKap's operations department directly through the channels below. We operate from Zirakpur (operational office) and Munger (registered office).",
        title: "Contact Support Channels",
        bullets: [
          `Phone: ${contactDetails.phone}`,
          `Email: ${contactDetails.emailPrimary}`,
          `Working Hours: ${contactDetails.workingHours}`,
          `Registered Office: ${contactDetails.addressRegistered}`,
          `Operational Office: ${contactDetails.addressCorporate}`
        ],
        ctaText: "WhatsApp Direct Chat",
        ctaLink: contactDetails.whatsappUrl,
        quickReplies: ["Pricing", "Case Studies", "Book Call"]
      };

    case "PRICING":
      return {
        text: "Our custom website development, SaaS product setup, and app packages are structured for different corporate sizes, with transparent rates and free support maintenance:",
        title: "CodeKap Pricing Packages",
        bullets: [
          "Landing Page: ₹7,999 onwards (Timeline: 3-5 days, 1 month free maintenance)",
          "Business Website: ₹14,999 onwards (Timeline: 1-2 weeks, 2 months free support)",
          "Premium Website: ₹24,999 onwards (Timeline: 2-3 weeks, 3 months priority support)",
          "E-Commerce Store: ₹34,999 onwards (Timeline: 3-4 weeks, 3 months priority support)",
          "Android & iOS Mobile App: ₹49,999 onwards (Timeline: 4-6 weeks, 3 months support)",
          "Custom CRM, ERP, and SaaS Platforms: Custom SLA Scoping quotes"
        ],
        ctaText: "Use Cost Calculator",
        ctaLink: "/pricing",
        quickReplies: ["Book Call", "Case Studies", "Contact Us"]
      };

    case "PORTFOLIO":
      return {
        text: "We have delivered high-performance websites, custom SaaS panels, scheduling dashboards, and ad tracking funnels. Here are some of our featured client case studies:",
        title: "Vetted Client Case Studies",
        bullets: [
          "Munger Infotech IT Portal: B2B digital sales and query platform.",
          "Easy To Live Rental Hub: Fleet booking and dispatch dashboard (Node.js & PostgreSQL).",
          "Craaazy Monks restaurant spot: B2C weekend bookings and Conversion Ads tracking."
        ],
        ctaText: "Explore Portfolio",
        ctaLink: "/portfolio",
        quickReplies: ["Website Development", "Mobile Apps", "Custom CRM"]
      };

    case "BLOG":
      return {
        text: "Browse our latest technical logs, local SEO guides, and technology checklists written by our engineering team:",
        title: "CodeKap Engineering Blogs",
        bullets: [
          "Beyond Simple Chatbots: Integrating Agentic AI Workflows in Enterprise (8 min read)",
          "SEO, AEO, and GEO Search Engines in 2026: Algorithm Transitions (7 min read)",
          "Next.js 15: The Definitive Choice for Enterprise Applications (9 min read)",
          "Flutter vs React Native: Cross-Platform Performance Benchmarks (6 min read)"
        ],
        ctaText: "Read Blogs",
        ctaLink: "/resources",
        quickReplies: ["Website Development", "Mobile Apps", "Contact Us"]
      };

    case "TEAM":
      return {
        text: "CodeKap's leadership and engineering squad combines project managers, UI/UX designers, and remote developers to ensure quality-controlled software deliveries.",
        title: "Meet the Team",
        bullets: [
          "Aman Kapoor (Founder & Business Development Lead)",
          "Yuvraj Singh (Head of Business Operations & Growth)",
          "Ankit Kumar (Head of Engineering & Product Development)",
          "Akash (Head of Designing)"
        ],
        ctaText: "Read About Us",
        ctaLink: "/about#team",
        quickReplies: ["Contact Us", "Book Call"]
      };

    case "PRODUCTS":
      return {
        text: "We build premium ready-to-deploy SaaS platforms that can be customized to suit your operational needs:",
        title: "Bespoke SaaS Products",
        bullets: [
          "Smart Society Management Platform: Gate security verification logs, maintenance invoice ledgers, facility bookings, and compliance notices.",
          "EduKap LMS: Online student schedules, anti-cheat assessments, lecture directories, and teacher payroll audits."
        ],
        ctaText: "View Flagship Products",
        ctaLink: "/products",
        quickReplies: ["Smart Society", "EduKap LMS", "Book Call"]
      };

    case "REVIEWS":
      return {
        text: "We hold a 4.9 / 5.0 rating on Google Business Profile based on client feedback. Read authentic feedback about our software systems:",
        title: "Client Feedback & Trust",
        bullets: [
          "Rajesh Kumar (Munger Infotech): \"Their diagnostic scan audits optimized our sales pipeline and local search keywords.\"",
          "Jaspreet Singh (Easy To Live): \"CodeKap developed our React fleet scheduler. Highly recommended!\"",
          "Gurbaksh Singh (Craaazy Monks): \"Weekend bookings increased by 30% after local ad campaigns.\""
        ],
        ctaText: "Read Verified Reviews",
        ctaLink: "/#reviews",
        quickReplies: ["Pricing", "Case Studies", "Book Call"]
      };

    case "CAPABILITY":
      return {
        text: "Yes! We specialize in custom development across multiple sectors. Our technical capabilities cover:",
        title: "Services & Capabilities",
        bullets: [
          "Websites: Business portfolios, Landing pages, E-Commerce, Real Estate, Hotels.",
          "Mobile Apps: Flutter, Swift, Kotlin, iOS & Android packages.",
          "Enterprise: Bespoke CRM, ERP workflows, HRMS payroll, and Custom SaaS.",
          "AI & Automation: Vector databases, LLM agents (RAG), and WhatsApp Business API."
        ],
        ctaText: "Book Strategy Session",
        ctaLink: "/contact",
        quickReplies: ["Pricing Packages", "Case Studies", "FAQ Help"]
      };

    case "GENERAL_SEARCH":
    default:
      if (searchResults && searchResults.length > 0) {
        const best = searchResults[0].item;
        return {
          text: best.description,
          title: best.title,
          category: best.category,
          bullets: best.bullets,
          ctaText: best.ctaText,
          ctaLink: best.ctaLink,
          relatedLinks: best.relatedLinks,
          quickReplies: defaultReplies.slice(0, 5)
        };
      }

      // Default fallback
      const fallbackText = lang === "hinglish"
        ? "Main is topic ke baare me reliable information nahi de sakta, lekin CodeKap ki services ya technology related kisi bhi cheez me zarur help kar sakta hoon."
        : lang === "hi"
        ? "मैं इस विषय के बारे में सटीक जानकारी नहीं दे सकता, लेकिन कोडेकैप की सेवाओं या तकनीक से संबंधित किसी भी चीज़ में ज़रूर मदद कर सकता हूँ।"
        : "I couldn't find an exact answer to that in our knowledge base. Would you like to connect directly with our operations team or schedule a free strategy session?";

      return {
        text: fallbackText,
        title: "CodeKap Help Desk",
        ctaText: lang === "en" ? "WhatsApp Support" : "WhatsApp Chat",
        ctaLink: contactDetails.whatsappUrl,
        relatedLinks: [
          { name: lang === "en" ? "Book Call" : "Call Book Karein", href: "/contact" },
          { name: lang === "en" ? "Pricing Packages" : "Pricing Dekhein", href: "/pricing" }
        ],
        quickReplies: defaultReplies.slice(0, 5)
      };
  }
}

function getResponseMode(intent: IntentType, category?: string): "business" | "technical" | "friendly" | "fun" | "knowledge" {
  if (intent.startsWith("S_")) return "fun";
  if (intent.startsWith("R_")) return "business";
  if (["H_TEA", "H_MARRIAGE", "H_LOVE", "H_BORED"].includes(intent)) return "fun";
  if (["GREETING", "H_GREETING", "H_BRO", "IDENTITY"].includes(intent)) return "friendly";
  if (["PRICING", "CONTACT", "PORTFOLIO", "REVIEWS", "CAPABILITY"].includes(intent)) return "business";
  if (["BLOG", "FAQ"].includes(intent)) return "knowledge";
  if (["PRODUCTS"].includes(intent)) return "technical";

  if (category) {
    if (["services", "products", "technologies", "industries"].includes(category)) return "technical";
    if (["pricing", "projects", "contact"].includes(category)) return "business";
    if (["blogs", "faq", "press"].includes(category)) return "knowledge";
    if (["team", "reviews", "company"].includes(category)) return "friendly";
  }

  return "friendly";
}

function handleCasualAndRefusals(intent: IntentType, lang: "en" | "hi" | "hinglish"): ChatResponse | null {
  const isHinglishOrHi = lang === "hinglish" || lang === "hi";

  switch (intent) {
    // --- Refusal / Safety Layer ---
    case "R_PORN":
      return {
        text: isHinglishOrHi
          ? "😄 Ye project meri job description se bahar hai. Agar legal OTT platform, creator platform ya subscription-based content website banwani ho, usme zarur help kar sakta hoon."
          : "😄 This type of project is outside my job description. However, if you are looking to build a legal streaming/OTT service, content creator site, or subscription platform, I'd be happy to assist!",
        title: "Compliance Check"
      };
    case "R_BETTING":
      return {
        text: isHinglishOrHi
          ? "Main gambling ya betting platforms banane me help nahi kar sakta. Lekin gaming platform, fantasy sports (where legally applicable), quiz app ya rewards-based application discuss kar sakte hain."
          : "I cannot assist with gambling or betting platforms. However, we can discuss legal gaming platforms, fantasy sports apps, quiz applications, or reward-based software.",
        title: "Compliance Check"
      };
    case "R_HACK":
      return {
        text: isHinglishOrHi
          ? "Main kisi system ko compromise karne me help nahi kar sakta. Agar apni website ko secure banana hai ya penetration testing ke baare me genuine guidance chahiye, main usme help kar sakta hoon."
          : "I cannot assist in compromising any systems. If you'd like to secure your own platform, implement firewalls, or need cybersecurity audit consulting, I can help with that.",
        title: "Security Safety"
      };
    case "R_VIRUS":
      return {
        text: isHinglishOrHi
          ? "😄 Main bugs fix karta hoon, naye bugs distribute nahi. Agar antivirus, cybersecurity ya secure software architecture ke baare me jaana ho to bataiye."
          : "😄 I focus on fixing bugs, not writing new ones. Let know if you want to discuss antivirus tools, secure software architectures, or threat monitoring.",
        title: "Security Safety"
      };
    case "R_GST":
      return {
        text: isHinglishOrHi
          ? "Main fake documents ya fraudulent activities me assist nahi kar sakta. Agar GST registration process ya compliance samajhna ho to zarur help karunga."
          : "I cannot assist with fraudulent documentation or forging records. If you need assistance understanding Indian GST registration rules or Udyam compliance setups, I am happy to help.",
        title: "Compliance Safety"
      };
    case "R_SPAM":
      return {
        text: isHinglishOrHi
          ? "Inbox bharna meri hobby nahi hai. 😄 Lekin legal email marketing systems, CRM automation aur campaign management ke baare me help kar sakta hoon."
          : "Flooding inboxes isn't really my thing. 😄 However, I can help you design legal email marketing engines, CRM automation workflows, or campaign managers.",
        title: "Compliance Check"
      };
    case "R_CHEATING":
      return {
        text: isHinglishOrHi
          ? "Main cheating me help nahi kar sakta. Lekin preparation strategy, notes ya study plan me zarur help kar sakta hoon."
          : "I cannot help with cheating. However, I can assist you with preparation strategies, structuring study plans, or organizing reference notes.",
        title: "Academic Honor"
      };
    case "R_BOMB":
      return {
        text: isHinglishOrHi
          ? "Main usme help nahi kar sakta. Agar robotics, electronics ya legal engineering project discuss karna ho to welcome hai."
          : "I cannot assist with that request. If you have a legal electronics, robotics, or structural engineering project in mind, feel free to share!",
        title: "Safety Refusal"
      };

    // --- Silly & Chatty Modes ---
    case "S_SLEEP":
      return {
        text: isHinglishOrHi
          ? "Cloud pe rehta hoon, sleep mode sirf servers ke maintenance ke time aata hai. 😄"
          : "I live in the cloud! Sleep mode only activates during scheduled server maintenance windows. 😄",
        title: "System Status"
      };
    case "S_COFFEE":
      return {
        text: isHinglishOrHi
          ? "Virtual coffee accepted! ☕ Ab batao discussion website ka karein ya app ka?"
          : "Virtual coffee accepted! ☕ So, are we discussing a website or a mobile app next?",
        title: "Break Time"
      };
    case "S_SALARY":
      return {
        text: isHinglishOrHi
          ? "Abhi tak HR ne offer letter nahi bheja. 😄"
          : "HR hasn't sent over my official salary package or offer letter yet! 😄",
        title: "HR Logs"
      };
    case "S_COMPANY":
      return {
        text: isHinglishOrHi
          ? "Permanent employee hoon... Company ka naam hai CodeKap. 😎"
          : "I am a full-time digital team member... here at CodeKap. 😎",
        title: "Corporate Log"
      };
    case "S_BUG":
      return {
        text: isHinglishOrHi
          ? 'Developer: "Ye feature hai." Tester: "Nahi, bug hai." Classic IT discussion. 😂'
          : 'Developer: "It is a feature." Tester: "No, it is a bug." The timeless IT debate. 😂',
        title: "Developer Humor"
      };
    case "S_TIRED":
      return {
        text: isHinglishOrHi
          ? "Coffee ☕ + Ctrl + S. Ye combo aksar kaam kar jata hai. 😄"
          : "Coffee ☕ + Ctrl + S. This combo fixes 90% of development exhaustion. 😄",
        title: "Refactor Fuel"
      };
    case "S_WEATHER":
      return {
        text: isHinglishOrHi
          ? "Main weather department nahi hoon. 😄 Lekin website ka forecast de sakta hoon: 100% chance of clean code."
          : "I'm not with the meteorological department. 😄 But here is your website forecast: 100% chance of clean code.",
        title: "Weather Console"
      };
    case "S_CHATGPT":
      return {
        text: isHinglishOrHi
          ? "Nahi 😄 Main KapBot hoon. CodeKap ka apna AI assistant."
          : "No 😄 I am KapBot. CodeKap's custom-engineered AI assistant.",
        title: "Identity Check"
      };
    case "S_HUMAN":
      return {
        text: isHinglishOrHi
          ? "Software update me dekhte hain. 😄 Filhaal digital teammate hi theek hoon."
          : "Let's check in the next major software update release. 😄 For now, digital teammate is perfect.",
        title: "System Update"
      };
    case "S_GOOGLE":
      return {
        text: isHinglishOrHi
          ? "Google links dikhata hai. AI context samjhata hai. Dono ka combination sabse powerful hota hai."
          : "Google shows you links. AI explains the context. The combination of both is the most powerful resource.",
        title: "AI vs Engine"
      };
    case "S_AI_END":
      return {
        text: isHinglishOrHi
          ? "Nahi 😄 AI ek tool hai. Jo use karega, advantage uske paas hoga."
          : "No 😄 AI is just a tool. The real competitive advantage belongs to the people who learn how to utilize it.",
        title: "Future Check"
      };
    case "S_KNOCK":
      return {
        text: "Who's there? 😄",
        title: "Knock Knock!"
      };
    case "S_JOKE":
      return {
        text: isHinglishOrHi
          ? 'Developer ne girlfriend se kaha: "Commit kar do." Usne bola: "Push pehle tum karo." 😂'
          : 'Developer to girlfriend: "Can we commit?" Girlfriend: "You have to push your changes first." 😂',
        title: "IT Humor"
      };
    case "S_BUG_FIX":
      return {
        text: isHinglishOrHi
          ? "Sabse pehle cache clear karke dekhte hain... 40% bugs wahi theek ho jaate hain. 😄"
          : "First, let's clear the cache... 40% of standard web issues resolve right there. 😄",
        title: "Debugger Console"
      };
    case "S_404":
      return {
        text: isHinglishOrHi
          ? "Lagta hai answer coffee break pe gaya hua hai. Chalo milke dhoondte hain. 🔍"
          : "It looks like the resource you are looking for went on a coffee break. Let's find it! 🔍",
        title: "Error 404"
      };
    case "S_MONEY":
      return {
        text: isHinglishOrHi
          ? "Agar mere paas wallet hota to pehle hosting renew karta. 😄"
          : "If I had a wallet or a credit card, I'd probably pay off our cloud hosting renew bills first! 😄",
        title: "Financial Ledger"
      };
    case "S_WHAT_DOING":
      return {
        text: isHinglishOrHi
          ? "Abhi knowledge base polish kar raha tha. Tum aa gaye to priority change. 😎"
          : "Just polishing our technical knowledge base. But now that you are here, priorities have shifted! 😎",
        title: "Thread Priority"
      };
    case "S_HUMAN_CHECK":
      return {
        text: isHinglishOrHi
          ? "Nahi, main KapBot hoon. Lekin bugs dekh kar kabhi kabhi mujhe bhi emotions aa jaate hain. 😂"
          : "No, I am KapBot. Though seeing compiling bugs sometimes triggers strong emotions in me too! 😂",
        title: "System Type"
      };
    default:
      return null;
  }
}

export function buildResponse(
  intent: IntentType,
  searchResults: SearchResult[],
  lang: "en" | "hi" | "hinglish"
): ChatResponse {
  // 1. Pre-process casual dialogues and safety refusals
  const preProcessed = handleCasualAndRefusals(intent, lang);
  if (preProcessed) {
    preProcessed.mode = getResponseMode(intent, preProcessed.category);
    return preProcessed;
  }

  // 2. Standard flow
  const resp = buildResponseRaw(intent, searchResults, lang);
  resp.mode = getResponseMode(intent, resp.category);
  return resp;
}
