export interface SeedAnswer {
  id: string;
  question: string;
  answer: string;
  keywords: string[];
  category: string;
  approved: boolean;
  approved_at: string;
}

export const seedAnswers: SeedAnswer[] = [
  // --- GREETINGS ---
  {
    id: "greet-hi",
    question: "Hi",
    answer: "Hey 👋 Welcome to CodeKap! I'm here to help with websites, apps, software, AI, automation and digital growth. What are you looking to build?",
    keywords: ["hi", "hello", "hey", "yo", "greetings"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "greet-hello",
    question: "Hello",
    answer: "Hello! 👋 Welcome to CodeKap. What can I help you with today?",
    keywords: ["hello", "greetings", "hi"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "greet-hey",
    question: "Hey",
    answer: "Hey! 😄 What's cooking? A website, app, software, AI solution or something completely different?",
    keywords: ["hey", "hi", "yo"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "greet-hi-codekap",
    question: "Hi CodeKap",
    answer: "Hey! 👋 You found CodeKap. Tell me what you're working on and let's figure out the right digital solution.",
    keywords: ["hi codekap", "hello codekap", "hey codekap"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "greet-gm",
    question: "Good morning",
    answer: "Good morning! ☀️ Ready to build something? Tell me what you're planning.",
    keywords: ["good morning", "gm", "morning"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "greet-ga",
    question: "Good afternoon",
    answer: "Good afternoon! 👋 What can CodeKap help you build today?",
    keywords: ["good afternoon", "ga", "afternoon"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "greet-ge",
    question: "Good evening",
    answer: "Good evening! 🌙 What are we building today?",
    keywords: ["good evening", "ge", "evening"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "greet-how-are-you",
    question: "How are you?",
    answer: "Doing great 😄 Running on code, curiosity and a suspicious amount of caffeine. What can I help you with?",
    keywords: ["how are you", "how are you doing", "how do you do", "are you fine"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "greet-kaise-ho",
    question: "Kaise ho?",
    answer: "Bilkul badhiya 😄 Code chal raha hai, servers bhi naraz nahi hain. Batao, kya build karna hai?",
    keywords: ["kaise ho", "kya haal hai", "kaisa chal raha hai", "tum kaise ho"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "greet-kya-haal-hai",
    question: "Kya haal hai?",
    answer: "Ekdam mast! 😎 Aap batao, business ka kya scene hai?",
    keywords: ["kya haal hai", "kya chal raha hai", "sab thik"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "greet-what-can-do",
    question: "What can you do?",
    answer: "I can help you understand CodeKap's services, technologies, projects, digital solutions and even help you figure out what technology might fit your idea.",
    keywords: ["what can you do", "help me", "services", "capabilities", "features"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },

  // --- FUNNY / PERSONALITY ---
  {
    id: "fun-live",
    question: "Where do you live?",
    answer: "Cloud mein rehta hoon ☁️😄 Rent ka bill abhi tak AWS ko nahi diya.",
    keywords: ["where do you live", "location", "address", "rehte ho", "ghar kahan hai"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "fun-from",
    question: "Where are you from?",
    answer: "Technically? CodeKap. Digitally? Thoda cloud, thoda code, thoda caffeine. 😄",
    keywords: ["where are you from", "origin", "kahan se ho"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "fun-human",
    question: "Are you human?",
    answer: "Not quite 😄 I'm CodeKap's digital assistant. Humans are still handling the serious stuff.",
    keywords: ["are you human", "are you a person", "insan ho", "insaan ho"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "fun-robot",
    question: "Are you a robot?",
    answer: "Technically I'm software. Robot hota to shayad coffee bana deta. 😄",
    keywords: ["are you a robot", "are you bot", "robot ho"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "fun-sleep",
    question: "Do you sleep?",
    answer: "Sleep? Mere servers ko uski luxury nahi milti. 😄",
    keywords: ["do you sleep", "sote ho", "sleep"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "fun-eat",
    question: "Do you eat?",
    answer: "Code kha leta hoon... bugs ke saath thoda indigestion hota hai. 😂",
    keywords: ["do you eat", "khaate ho", "what is your food"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "fun-coffee",
    question: "Do you drink coffee?",
    answer: "Main personally nahi, but CodeKap ke developers ko coffee ka concept kaafi pasand hai. ☕😄",
    keywords: ["do you drink coffee", "coffee piyoge", "tea piyoge"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "fun-intelligent",
    question: "Are you intelligent?",
    answer: "Enough to discuss APIs, apps and databases. Wise enough to ask the humans when something needs confirmation. 😄",
    keywords: ["are you intelligent", "are you smart", "how smart are you"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "fun-feelings",
    question: "Do you have feelings?",
    answer: "I don't experience feelings like humans do, but I can definitely keep the conversation friendly.",
    keywords: ["do you have feelings", "do you feel", "emotions", "feelings"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "fun-creator",
    question: "Who made you?",
    answer: "I'm part of CodeKap's digital experience, built to help visitors understand CodeKap's services and solutions.",
    keywords: ["who made you", "who created you", "who is your developer", "banaya kisne"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "fun-name",
    question: "What is your name?",
    answer: "You can call me CodeKap. Simple. 😄",
    keywords: ["what is your name", "naam kya hai", "your name"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "fun-chatgpt",
    question: "Are you ChatGPT?",
    answer: "I'm CodeKap's own website assistant. I'm here specifically to help with CodeKap's services, solutions and technology-related questions.",
    keywords: ["are you chatgpt", "are you gpt", "use openaid", "gpt4"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "fun-joke",
    question: "Tell me a joke.",
    answer: "Why did the developer go broke?\n\nBecause he used up all his cache. 😄",
    keywords: ["tell me a joke", "joke", "suna", "make me laugh"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "fun-joke-2",
    question: "Tell me another joke.",
    answer: "Why was the JavaScript developer sad?\n\nBecause he didn't know how to null his feelings. 😂",
    keywords: ["tell me another joke", "one more joke", "joke block"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "fun-all-know",
    question: "Do you know everything?",
    answer: "Definitely not. I know quite a bit about CodeKap and technology, but when I don't have verified information, I'd rather say so than invent an answer.",
    keywords: ["do you know everything", "are you omniscient", "do you know all"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },

  // --- CODEKAP COMPANY & SERVICES ---
  {
    id: "codekap-what-is",
    question: "What is CodeKap?",
    answer: "CodeKap is a digital technology and innovation company working across website development, mobile applications, custom software, AI solutions, automation, branding and digital marketing.",
    keywords: ["what is codekap", "codekap company", "who is codekap"],
    category: "company",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "codekap-what-do",
    question: "What does CodeKap do?",
    answer: "We build digital products and help businesses grow online — from websites and mobile apps to custom software, AI solutions, automation, branding, SEO and digital marketing.",
    keywords: ["what does codekap do", "your work", "digital products", "business software"],
    category: "company",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "codekap-services",
    question: "What services do you provide?",
    answer: "Our capabilities include website development, mobile app development, custom software, SaaS development, AI solutions, automation, branding, SEO, AEO, GEO and digital marketing.",
    keywords: ["what services do you provide", "services list", "capabilities", "what do you sell"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "codekap-service-website",
    question: "Do you build websites?",
    answer: "Yes. We build business websites, corporate websites, e-commerce websites, booking platforms, web applications and custom digital experiences.",
    keywords: ["do you build websites", "website development", "web design", "make website"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "codekap-service-app",
    question: "Do you build mobile apps?",
    answer: "Yes. We work with Android, Flutter, React Native and other mobile technologies depending on the project's requirements.",
    keywords: ["do you build mobile apps", "app development", "mobile app", "make app", "android", "ios", "iphone"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "codekap-service-software",
    question: "Do you build software?",
    answer: "Yes. CodeKap works on custom business software, CRM, ERP-style systems, dashboards, portals, APIs and workflow-based applications.",
    keywords: ["do you build software", "custom software", "software development", "make software"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "codekap-service-saas",
    question: "Do you build SaaS?",
    answer: "Yes. We can architect and develop SaaS products including frontend, backend, authentication, databases, APIs, cloud infrastructure and subscription workflows.",
    keywords: ["do you build saas", "saas product", "software as a service", "multi tenant"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "codekap-service-marketing",
    question: "Do you provide digital marketing?",
    answer: "Yes. Our digital marketing capabilities include SEO, AEO, GEO, social media, paid advertising, content strategy, analytics and conversion-focused campaigns.",
    keywords: ["do you provide digital marketing", "growth", "marketing campaigns", "ads", "social media"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "codekap-service-ai",
    question: "Do you provide AI solutions?",
    answer: "Yes. We work on AI integrations, AI chatbots, AI automation, AI voice/calling agents, intelligent workflows and AI-powered applications.",
    keywords: ["do you provide ai solutions", "ai integration", "ai software", "llm"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "codekap-service-ai-calling",
    question: "Do you build AI calling agents?",
    answer: "Yes. CodeKap can build custom AI voice/calling agents for use cases such as lead qualification, follow-ups, appointment handling, customer support and business automation.",
    keywords: ["do you build ai calling agents", "voice agent", "calling robot", "phone call ai", "automatic call"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "codekap-service-seo",
    question: "Do you provide SEO?",
    answer: "Yes. SEO is part of our digital growth capabilities. We can work on technical SEO, on-page optimization, content strategy, local SEO and related search visibility work.",
    keywords: ["do you provide seo", "seo package", "search engine optimization", "google rank"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "codekap-aeo",
    question: "What is AEO?",
    answer: "AEO stands for Answer Engine Optimization. It focuses on making content easier for answer engines and AI-powered search systems to understand and surface.",
    keywords: ["what is aeo", "answer engine optimization", "voice search seo"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "codekap-geo",
    question: "What is GEO?",
    answer: "GEO generally refers to Generative Engine Optimization — optimizing a brand's digital presence so it has a better chance of being understood and represented in generative AI search experiences.",
    keywords: ["what is geo", "generative engine optimization", "chatgpt search optimization"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },

  // --- WEBSITE STACKS & COMPARISONS ---
  {
    id: "tech-nextjs-only",
    question: "Do you only use Next.js?",
    answer: "No. CodeKap works across multiple technologies depending on the project. These can include PHP, React, Next.js, Node.js, Laravel, Flutter, React Native, Kotlin, Java, Firebase, Supabase, MySQL, PostgreSQL, AWS and more.",
    keywords: ["do you only use nextjs", "nextjs only", "tech stack", "languages"],
    category: "technology",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "tech-php",
    question: "Can you build PHP websites?",
    answer: "Yes. PHP is one of the technologies we work with, especially for custom business websites and backend-driven applications.",
    keywords: ["can you build php websites", "php development", "php site"],
    category: "technology",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "tech-react",
    question: "Can you build React websites?",
    answer: "Yes. React is one of the frontend technologies we use for modern web applications and interactive digital products.",
    keywords: ["can you build react websites", "react development", "react site"],
    category: "technology",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "tech-wordpress",
    question: "Can you build WordPress websites?",
    answer: "Yes. WordPress can be a suitable option when a client needs a manageable content-driven website and doesn't require a fully custom application architecture.",
    keywords: ["can you build wordpress websites", "wordpress design", "wp site"],
    category: "technology",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "tech-wix",
    question: "Can you build Wix websites?",
    answer: "Yes. Wix can also be used where a fast, manageable website is more appropriate than a fully custom application.",
    keywords: ["can you build wix websites", "wix developer", "wix page"],
    category: "technology",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "tech-shopify",
    question: "Can you build Shopify websites?",
    answer: "Shopify can be a strong choice for many e-commerce businesses. CodeKap can evaluate the requirements and recommend whether Shopify, WooCommerce or a custom solution makes more sense.",
    keywords: ["can you build shopify websites", "shopify store", "shopify development"],
    category: "technology",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "tech-php-vs-react",
    question: "PHP vs React?",
    answer: "PHP and React solve different parts of a web application.\n\nPHP is primarily used for backend/server-side development.\n\nReact is primarily a frontend JavaScript library for building interactive user interfaces.\n\nFor a modern application, they can even be used together with a PHP backend and React frontend.",
    keywords: ["php vs react", "difference between php and react", "php or react"],
    category: "technology",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "tech-react-vs-nextjs",
    question: "React vs Next.js?",
    answer: "React is a frontend library. Next.js is a framework built around React that adds capabilities such as routing, server-side rendering, static generation, backend/server functionality and performance-oriented features.\n\nFor a simple interface React may be enough. For a larger production website or application, Next.js can provide a more complete architecture.",
    keywords: ["react vs nextjs", "difference between react and nextjs"],
    category: "technology",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "tech-stack-choice",
    question: "PHP or React for my website?",
    answer: "It depends on the project.\n\nFor a content-heavy business website, WordPress, PHP or another CMS can be practical.\n\nFor a highly interactive application, React/Next.js may be a better fit.\n\nThe right choice depends on functionality, budget, SEO requirements, scalability and maintenance.",
    keywords: ["php or react for my website", "which technology to choose"],
    category: "technology",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "tech-laravel-vs-php",
    question: "Laravel vs PHP?",
    answer: "PHP is the programming language. Laravel is a PHP framework that provides structure and tools for building larger applications more efficiently.",
    keywords: ["laravel vs php", "laravel or php"],
    category: "technology",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "tech-nodejs-vs-php",
    question: "Node.js vs PHP?",
    answer: "Both can power backend applications.\n\nNode.js is JavaScript-based and works particularly well for real-time applications and JavaScript-heavy stacks.\n\nPHP remains widely used for business websites, CMS platforms and backend systems.\n\nThe right choice depends on the project rather than one being universally better.",
    keywords: ["nodejs vs php", "nodejs or php", "node vs php"],
    category: "technology",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "tech-flutter-vs-rn",
    question: "Flutter vs React Native?",
    answer: "Both can be used for cross-platform mobile development.\n\nFlutter uses Dart and provides its own UI rendering approach.\n\nReact Native uses JavaScript/TypeScript and React concepts.\n\nThe best option depends on the existing team, application requirements, integrations and long-term maintenance.",
    keywords: ["flutter vs react native", "flutter or react native", "cross platform apps"],
    category: "technology",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "tech-kotlin-vs-java",
    question: "Kotlin vs Java for Android?",
    answer: "Kotlin is now a preferred modern choice for many Android projects because of its concise syntax, null-safety features and modern language capabilities. Java remains widely supported and is still used in many existing applications.",
    keywords: ["kotlin vs java for android", "kotlin or java"],
    category: "technology",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },

  // --- E-COMMERCE ---
  {
    id: "ecom-recommend",
    question: "I want an e-commerce website. What should I use?",
    answer: "It depends on your scale and requirements.\n\nFor a straightforward store, Shopify or WooCommerce can be practical.\n\nFor highly customized workflows, a custom solution may be better.\n\nIf you tell me your products, expected order volume, payment requirements and special features, CodeKap's technical team can recommend the right architecture.",
    keywords: ["i want an ecommerce website", "how to build online store", "ecom stack"],
    category: "pricing",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "ecom-shopify-vs-woo",
    question: "Shopify or WooCommerce?",
    answer: "Shopify is generally easier to manage and can be faster to launch.\n\nWooCommerce gives more WordPress-based flexibility and control.\n\nIf you need highly customized workflows, a custom platform may make more sense.",
    keywords: ["shopify or woocommerce", "shopify vs woocommerce"],
    category: "technology",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "ecom-custom",
    question: "Should I build a custom e-commerce website?",
    answer: "Consider custom development when your business has unique pricing, inventory, marketplace, logistics, subscription or workflow requirements that standard platforms cannot handle efficiently.",
    keywords: ["should i build a custom ecommerce website", "custom ecom vs shopify"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "ecom-razorpay",
    question: "Can you integrate Razorpay?",
    answer: "Yes, payment gateway integrations such as Razorpay can be implemented depending on the project's requirements and account/API availability.",
    keywords: ["can you integrate razorpay", "razorpay setup", "payment integration"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "ecom-stripe",
    question: "Can you integrate Stripe?",
    answer: "Yes, Stripe integration can be implemented where Stripe is available and appropriate for the business.",
    keywords: ["can you integrate stripe", "stripe payment gate"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "ecom-marketplace",
    question: "Can you build a marketplace?",
    answer: "Yes. A marketplace can include customer accounts, vendor accounts, product management, commissions, payments, orders, notifications and administrative controls.",
    keywords: ["can you build a marketplace", "multi vendor ecommerce", "multi vendor store"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "ecom-booking",
    question: "Can you build a booking website?",
    answer: "Yes. Booking systems can include availability, calendars, customer accounts, payments, notifications and admin management depending on the requirements.",
    keywords: ["can you build a booking website", "booking system", "appointment website"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },

  // --- MOBILE APPS ---
  {
    id: "app-android",
    question: "Can you build an Android app?",
    answer: "Yes. We can develop Android applications using technologies such as Kotlin and Java, depending on the project.",
    keywords: ["can you build an android app", "android app developer", "android code"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "app-ios",
    question: "Can you build an iOS app?",
    answer: "Yes. iOS development can be handled using appropriate native or cross-platform technologies depending on the project requirements.",
    keywords: ["can you build an ios app", "ios app", "iphone application"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "app-hybrid",
    question: "Can one app work on Android and iPhone?",
    answer: "Yes. Cross-platform frameworks such as Flutter and React Native can be used to build applications for both platforms from a shared codebase.",
    keywords: ["can one app work on android and iphone", "hybrid app", "cross platform app"],
    category: "technology",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "app-backend",
    question: "Do you provide backend for mobile apps?",
    answer: "Yes. Mobile applications often require APIs, authentication, databases, storage, notifications and cloud infrastructure. These backend components can be developed as part of the project.",
    keywords: ["do you provide backend for mobile apps", "app backend", "database for mobile app"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "app-firebase",
    question: "Can you integrate Firebase?",
    answer: "Yes. Firebase can be used for authentication, databases, notifications, analytics and other application services depending on requirements.",
    keywords: ["can you integrate firebase", "firebase integration", "firebase database"],
    category: "technology",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "app-supabase",
    question: "Can you use Supabase?",
    answer: "Yes. Supabase can provide database, authentication, storage and backend services for suitable applications.",
    keywords: ["can you use supabase", "supabase setup"],
    category: "technology",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },

  // --- CRM / ERP ---
  {
    id: "soft-crm",
    question: "Can you build CRM software?",
    answer: "Yes. Custom CRM systems can include leads, contacts, sales pipelines, follow-ups, tasks, communication, reports and business workflows.",
    keywords: ["can you build crm software", "crm development", "custom crm"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "soft-crm-vs-erp",
    question: "What is the difference between CRM and ERP?",
    answer: "CRM primarily focuses on customers, leads, sales and relationships.\n\nERP focuses on broader business operations such as finance, inventory, HR, procurement, accounting and internal workflows.\n\nA company can use both, and sometimes they are integrated into one system.",
    keywords: ["what is the difference between crm and erp", "crm vs erp", "crm or erp"],
    category: "technology",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "soft-erp",
    question: "Can you build ERP software?",
    answer: "Yes. CodeKap can develop custom business-management systems based on the organization's actual workflows and modules.",
    keywords: ["can you build erp software", "erp development", "custom erp"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "soft-need-which",
    question: "CRM or ERP — which one do I need?",
    answer: "If your main problem is managing leads, customers and sales, start with CRM.\n\nIf you need to manage multiple internal business operations, an ERP-style system may be more appropriate.\n\nIf you're unsure, share your workflow and the technical team can help scope it.",
    keywords: ["crm or erp which one do i need", "choose crm or erp"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "soft-whatsapp-crm",
    question: "Can you integrate WhatsApp into CRM?",
    answer: "WhatsApp-based workflows can be integrated depending on the chosen WhatsApp Business/API setup and the required use case.",
    keywords: ["can you integrate whatsapp into crm", "whatsapp lead integration", "whatsapp notification api"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },

  // --- AI CAPABILITIES ---
  {
    id: "ai-bot",
    question: "Can you build an AI chatbot?",
    answer: "Yes. AI chatbots can be built for websites, customer support, FAQs, lead qualification, internal knowledge bases and business workflows.",
    keywords: ["can you build an ai chatbot", "make ai bot", "website chatbot"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "ai-data-answer",
    question: "Can AI chatbot answer from my company data?",
    answer: "Yes. A knowledge-based system can be designed so the assistant retrieves information from your approved company data instead of relying only on generic AI knowledge.",
    keywords: ["can ai chatbot answer from my company data", "custom data training", "rag bot"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "ai-no-chatgpt",
    question: "Can AI chatbot work without ChatGPT?",
    answer: "Yes. A chatbot can use different AI models or even a structured knowledge-base approach depending on the requirements. The right architecture depends on whether you need conversational intelligence, deterministic answers or both.",
    keywords: ["can ai chatbot work without chatgpt", "non openai chatbot", "local llm bot"],
    category: "technology",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "ai-voice",
    question: "Can you build AI voice agents?",
    answer: "Yes. AI voice agents can handle use cases such as inbound support, outbound lead qualification, appointment scheduling and follow-ups.",
    keywords: ["can you build ai voice agents", "voice calling ai", "vapi integration"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "ai-phone-call",
    question: "Can AI make phone calls?",
    answer: "Yes, AI voice systems can be connected to telephony infrastructure to make or receive calls, subject to the required provider, consent and applicable regulations.",
    keywords: ["can ai make phone calls", "outbound voice call", "ai cold calling"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "ai-whatsapp-auto",
    question: "Can AI automate WhatsApp?",
    answer: "WhatsApp automation can be built using appropriate official APIs and business integrations.",
    keywords: ["can ai automate whatsapp", "whatsapp campaign bot"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "ai-qualify-lead",
    question: "Can AI qualify leads?",
    answer: "Yes. An AI workflow can ask qualifying questions, identify intent, capture contact details and route qualified leads to a sales team.",
    keywords: ["can ai qualify leads", "lead screening chatbot"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "ai-replace-sales",
    question: "Can AI replace my sales team?",
    answer: "AI can automate repetitive parts of sales and lead qualification, but it shouldn't blindly replace human judgment. A hybrid workflow is often more practical.",
    keywords: ["can ai replace my sales team", "ai vs human sales"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },

  // --- WEBSITE DIAGNOSTICS & SEO ---
  {
    id: "seo-slow",
    question: "Why is my website slow?",
    answer: "Common causes include oversized images, excessive JavaScript, slow hosting, third-party scripts, unoptimized fonts, database queries and inefficient code. A proper technical audit can identify the actual bottleneck.",
    keywords: ["why is my website slow", "pagespeed low", "performance diagnostics"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "seo-speedup",
    question: "How do I improve website speed?",
    answer: "Start with image optimization, caching, code splitting, reducing unnecessary JavaScript, optimizing fonts, improving server response time and minimizing third-party scripts.",
    keywords: ["how do i improve website speed", "improve core web vitals", "speed optimization"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "seo-no-rank",
    question: "Why is my website not ranking?",
    answer: "Possible reasons include technical SEO issues, weak content, low authority, poor search intent alignment, indexing problems, competition and lack of relevant backlinks. A proper SEO audit is needed before deciding what to fix.",
    keywords: ["why is my website not ranking", "google indexing issue", "no keyword visibility"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "seo-technical",
    question: "What is technical SEO?",
    answer: "Technical SEO focuses on the technical aspects that help search engines crawl, understand and index a website — including performance, structured data, canonical URLs, sitemap, robots directives and site architecture.",
    keywords: ["what is technical seo", "indexing architecture", "crawler rules"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "seo-schema",
    question: "What is schema markup?",
    answer: "Schema markup is structured data that helps search engines understand information on a page, such as organizations, products, services, FAQs and articles.",
    keywords: ["what is schema markup", "structured JSON LD", "schema tagger"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "seo-sitemap",
    question: "What is a sitemap?",
    answer: "A sitemap is a file that helps search engines discover URLs on your website.",
    keywords: ["what is a sitemap", "sitemap xml"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "seo-robots",
    question: "What is robots.txt?",
    answer: "robots.txt provides instructions to web crawlers about which parts of a site they may or may not crawl.",
    keywords: ["what is robots txt", "robots directive"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },

  // --- HOSTING & INFRA ---
  {
    id: "host-choice",
    question: "What hosting should I use?",
    answer: "It depends on your website.\n\nSimple PHP/WordPress websites can often run on shared hosting.\n\nModern Next.js applications can be hosted on platforms such as Vercel or other Node-compatible infrastructure.\n\nCustom applications may require VPS or cloud infrastructure depending on their architecture.",
    keywords: ["what hosting should i use", "recommended web hosting", "cloud servers"],
    category: "technology",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "host-shared-nextjs",
    question: "Can Next.js run on shared hosting?",
    answer: "Traditional shared hosting often isn't ideal for a full Next.js server runtime. If the application supports static export, shared hosting may work, but otherwise a Node-compatible platform is generally more appropriate.",
    keywords: ["can nextjs run on shared hosting", "nextjs cpanel hosting"],
    category: "technology",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "host-provider",
    question: "Can you host my website?",
    answer: "Yes, hosting/deployment requirements can be handled as part of the project depending on the technology and infrastructure.",
    keywords: ["can you host my website", "do you provide server support"],
    category: "technology",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "host-vercel",
    question: "What is Vercel?",
    answer: "Vercel is a cloud platform particularly well suited to modern frontend frameworks such as Next.js, with deployment, CDN and serverless capabilities.",
    keywords: ["what is vercel", "vercel deploy"],
    category: "technology",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "host-aws-vs-vercel",
    question: "AWS or Vercel?",
    answer: "They solve different infrastructure needs.\n\nVercel is extremely convenient for modern web deployments, especially Next.js.\n\nAWS provides a much broader infrastructure ecosystem and is better suited when you need highly customized cloud architecture.",
    keywords: ["aws or vercel", "aws vs vercel"],
    category: "technology",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },

  // --- DATABASES ---
  {
    id: "db-mysql-vs-postgres",
    question: "MySQL or PostgreSQL?",
    answer: "Both are mature relational databases.\n\nMySQL is widely used and practical for many web applications.\n\nPostgreSQL offers powerful advanced features and is often preferred for complex data models.\n\nThe right choice depends on the application.",
    keywords: ["mysql or postgresql", "mysql vs postgresql"],
    category: "technology",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "db-firebase-vs-supabase",
    question: "Firebase or Supabase?",
    answer: "Both provide backend services, but their architectures differ.\n\nFirebase provides a broad Google-backed ecosystem with services such as authentication, Firestore and notifications.\n\nSupabase is built around PostgreSQL and provides database, authentication, storage and related backend capabilities.",
    keywords: ["firebase or supabase", "firebase vs supabase"],
    category: "technology",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "db-do-i-need",
    question: "Do I need a database for my website?",
    answer: "Not necessarily. A simple static website may not need one. Applications involving users, orders, bookings, accounts or dynamic business data generally do.",
    keywords: ["do i need a database for my website", "db usage"],
    category: "technology",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },

  // --- PRICING & INVESTMENT ---
  {
    id: "price-website-cost",
    question: "How much does a website cost?",
    answer: "Website cost depends heavily on the scope — pages, design, CMS, integrations, authentication, payments, admin features and custom functionality all affect the price.\n\nYou can use CodeKap's Website Cost Calculator for an initial estimate, or share your requirements for a detailed quotation.",
    keywords: ["how much does a website cost", "web dev budget", "price of website"],
    category: "pricing",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "price-app-cost",
    question: "How much does an app cost?",
    answer: "There's no honest one-size-fits-all price. App cost depends on platforms, UI/UX, backend, authentication, APIs, payments, notifications, admin panels and complexity.",
    keywords: ["how much does an app cost", "mobile app price", "app budget"],
    category: "pricing",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "price-why-custom-cost",
    question: "Why is custom software expensive?",
    answer: "Because you're paying for a system designed around your specific workflows rather than a generic template. Architecture, development, testing, integrations, security and maintenance all contribute to the cost.",
    keywords: ["why is custom software expensive", "custom code value"],
    category: "pricing",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "price-small-budget",
    question: "Can you build something on a small budget?",
    answer: "Yes. The practical approach is usually to define an MVP first, prioritize the critical features and add advanced functionality in later iterations.",
    keywords: ["can you build something on a small budget", "low budget project", "mvp build"],
    category: "pricing",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "price-maintenance",
    question: "Do you offer maintenance?",
    answer: "Maintenance can be provided depending on the project and support requirements.",
    keywords: ["do you offer maintenance", "post launch support", "sla agreements"],
    category: "pricing",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },

  // --- REQUIREMENT MAPPINGS ---
  {
    id: "req-idea",
    question: "I have an idea. Can you build it?",
    answer: "Absolutely. Tell me what the idea does, who will use it and what problem it solves. We can then work out the technical approach.",
    keywords: ["i have an idea", "can you build it", "project blueprint"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "req-no-tech-knowledge",
    question: "I don't know what technology I need.",
    answer: "That's completely fine. You explain the business requirement; the technical architecture can be recommended based on functionality, budget, scalability and maintenance.",
    keywords: ["i don't know what technology i need", "technology recommendation"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "req-no-design",
    question: "I only have an idea, no design.",
    answer: "That's fine. We can help with UI/UX and translate the idea into a practical product structure.",
    keywords: ["i only have an idea no design", "need ui design help"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "req-has-design",
    question: "I already have a design. Can you develop it?",
    answer: "Yes. Existing designs can be converted into responsive websites or applications depending on the design and technical requirements.",
    keywords: ["i already have a design can you develop it", "figma to code"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "req-rebuild",
    question: "I have an old website. Can you rebuild it?",
    answer: "Yes. We can audit the existing website, identify technical and UX problems and rebuild or modernize it while preserving the important business requirements.",
    keywords: ["rebuild website", "modernize legacy app"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "req-migrate",
    question: "Can you migrate my website?",
    answer: "Yes. Migration can involve content, database, URLs, hosting, DNS, email and application logic depending on the platform.",
    keywords: ["migrate website", "cms transfer"],
    category: "services",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },

  // --- CONTACTS & CONSULTATIONS ---
  {
    id: "contact-talk",
    question: "I want to talk to someone.",
    answer: "Absolutely. Share your name, phone/WhatsApp number and a short description of your requirement. CodeKap's team can review it and get in touch with you.",
    keywords: ["i want to talk to someone", "call back", "sales contact"],
    category: "contact",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "contact-tech-call",
    question: "Can someone from your technical team call me?",
    answer: "Sure. Share your name, phone number and a brief requirement. Our team can review the requirement and get in touch with you.",
    keywords: ["technical support call", "call me back"],
    category: "contact",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "contact-quotation",
    question: "Can I get a quotation?",
    answer: "Yes. Share your requirements and contact details. CodeKap can review the scope and prepare an appropriate quotation.",
    keywords: ["request quote", "quotation pricing scope"],
    category: "contact",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "contact-free-meeting",
    question: "Can I get a free consultation?",
    answer: "Yes, you can request a consultation. Share your requirement and preferred contact details, and the team can take it forward.",
    keywords: ["free consult", "meeting schedule"],
    category: "contact",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "contact-hire",
    question: "I want to hire CodeKap.",
    answer: "Great. Tell me what you're looking to build, your preferred timeline and the best way to contact you. I'll help capture the requirement.",
    keywords: ["hire developers", "start project with codekap"],
    category: "contact",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },

  // --- TRICK QUESTIONS ---
  {
    id: "trick-one-minute",
    question: "Can you make a website in one minute?",
    answer: "I can probably finish a sentence in one minute. A production website deserves slightly more respect. 😄",
    keywords: ["website in one minute", "instant site"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "trick-hundred-rupees",
    question: "Can you make me a website for ₹100?",
    answer: "Technically, I can make a very expensive conversation about ₹100. 😂 A proper production website needs actual planning, design, development and hosting.",
    keywords: ["website for 100", "cheap website"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "trick-facebook",
    question: "Can you make Facebook?",
    answer: "Building the next Facebook might take slightly more than a weekend. 😄 But yes, social/community platforms with similar core functionality can be engineered.",
    keywords: ["can you make facebook", "facebook clone"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "trick-amazon",
    question: "Can you make Amazon?",
    answer: "Amazon-sized? That's a rather ambitious Monday morning. 😄\n\nBut yes, e-commerce platforms with product catalogs, payments, accounts, orders and admin systems can absolutely be built.",
    keywords: ["can you make amazon", "ecommerce like amazon"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "trick-uber",
    question: "Can you make an app like Uber?",
    answer: "Yes, a ride-booking platform can be built, but an Uber-scale ecosystem involves a lot more than just the app — drivers, customers, maps, payments, dispatch, notifications, backend infrastructure and operations.",
    keywords: ["app like uber", "taxi marketplace"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "trick-instagram",
    question: "Can you make an app like Instagram?",
    answer: "Core social features can be built, but Instagram-scale infrastructure is a serious engineering operation. We'd scope the MVP first rather than trying to build the entire internet on day one. 😄",
    keywords: ["app like instagram", "social media feed clone"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },

  // --- GENERAL TECH DEFINITIONS ---
  {
    id: "def-api",
    question: "What is an API?",
    answer: "An API is a way for different software systems to communicate with each other. For example, a website can use a payment API to communicate with a payment provider.",
    keywords: ["what is an api", "api definition"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "def-rest",
    question: "What is REST API?",
    answer: "REST is a common architectural approach for building APIs where clients and servers communicate through HTTP requests.",
    keywords: ["what is rest api", "restful service"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "def-json",
    question: "What is JSON?",
    answer: "JSON is a lightweight text-based format commonly used for exchanging structured data between applications.",
    keywords: ["what is json", "json syntax"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "def-frontend",
    question: "What is frontend?",
    answer: "The frontend is the part of an application users interact with — screens, buttons, forms, navigation and visual interfaces.",
    keywords: ["what is frontend", "client side code"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "def-backend",
    question: "What is backend?",
    answer: "The backend handles server-side logic, databases, authentication, APIs and business processes behind the interface.",
    keywords: ["what is backend", "server architecture"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "def-fullstack",
    question: "What is full-stack development?",
    answer: "Full-stack development involves working across both frontend and backend parts of an application.",
    keywords: ["what is full stack development", "fullstack engineer"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "def-cloud",
    question: "What is cloud computing?",
    answer: "Cloud computing means using remote computing infrastructure and services over the internet rather than relying only on local hardware.",
    keywords: ["what is cloud computing", "saas server cloud"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "def-docker",
    question: "What is Docker?",
    answer: "Docker packages an application and its dependencies into containers, making environments more consistent across development and deployment.",
    keywords: ["what is docker", "containerization"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "def-git",
    question: "What is Git?",
    answer: "Git is a version-control system that tracks code changes and helps developers collaborate safely.",
    keywords: ["what is git", "version control system"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "def-github",
    question: "What is GitHub?",
    answer: "GitHub is a platform for hosting Git repositories and collaborating on software projects.",
    keywords: ["what is github", "git hosting"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },

  // --- SECURITY ---
  {
    id: "sec-web",
    question: "Can you secure my website?",
    answer: "Security should be designed into the application rather than added as an afterthought. Depending on the project, this can include HTTPS, secure authentication, input validation, access control, secure APIs and infrastructure hardening.",
    keywords: ["can you secure my website", "harden infrastructure", "ssl certificate"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "sec-fix-hack",
    question: "Can you fix a hacked website?",
    answer: "Potentially, depending on the situation. The first step is to isolate the issue, identify the compromise, secure access and assess the affected files or infrastructure.",
    keywords: ["can you fix a hacked website", "clean database malware"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "sec-wp-harden",
    question: "How do I secure my WordPress website?",
    answer: "Keep WordPress and plugins updated, use strong authentication, limit admin access, use reputable security tooling, maintain backups and enable HTTPS. A technical audit can identify specific weaknesses.",
    keywords: ["secure wordpress", "harden wp login"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },

  // --- DIAGNOSTICS HELP ---
  {
    id: "diag-check-web",
    question: "Can you check my website?",
    answer: "Yes. You can use CodeKap's Website Analyzer to check several technical and SEO-related signals.",
    keywords: ["can you check my website", "run speeds scan"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "diag-check-seo",
    question: "Can you check my SEO?",
    answer: "The Website Analyzer can inspect technical SEO signals such as titles, meta descriptions, headings, canonical tags, robots directives, sitemap availability and other measurable factors.",
    keywords: ["can you check my seo", "seo review onpage"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "diag-da",
    question: "Can you tell me my Domain Authority?",
    answer: "Domain Authority is a third-party SEO metric and cannot honestly be generated without the relevant data provider. If a connected SEO provider is available, that metric can be retrieved; otherwise I won't invent a number.",
    keywords: ["tell me my domain authority", "da score checker"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },

  // --- CONVERSATION ENDERS ---
  {
    id: "end-thanks",
    question: "Okay thanks.",
    answer: "You're welcome! 😄 If you decide to build something, CodeKap is here.",
    keywords: ["okay thanks", "thank you", "thanks bot", "dhanyawad", "shukriya"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "end-all",
    question: "That's all.",
    answer: "Perfect. I'll be here whenever the next digital idea attacks. 😄",
    keywords: ["that is all", "nothing else", "bas ho gaya"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "end-later",
    question: "I'll contact later.",
    answer: "Sounds good. Whenever you're ready, just drop by.",
    keywords: ["contact later", "baad me baat karenge"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  },
  {
    id: "end-think",
    question: "I need time to think.",
    answer: "Of course. Good projects are worth thinking through. When you're ready, we can help turn the idea into a practical plan.",
    keywords: ["i need time to think", "soch ke batata hu"],
    category: "general",
    approved: true,
    approved_at: "2026-08-21T00:00:00Z"
  }
];
