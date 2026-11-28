export interface TechCategory {
  category: string;
  items: string[];
  description: string;
}

export const technologies: TechCategory[] = [
  {
    category: "Frontend Platforms",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML5", "CSS3", "JavaScript"],
    description: "Modern, component-driven, high-performance web frontends with Server Component optimization and fluid animations."
  },
  {
    category: "Backend & Systems",
    items: ["Node.js", "Go", "Python", "Express", "NestJS", "REST APIs", "GraphQL", "WebSockets"],
    description: "Highly scalable, secure server architectures, API services, microservices, and real-time communication pipelines."
  },
  {
    category: "Mobile Systems",
    items: ["Flutter", "React Native", "Swift", "Kotlin", "Dart", "Android", "iOS"],
    description: "Native and hybrid mobile applications focusing on cross-platform rendering consistency and offline-first databases."
  },
  {
    category: "Database & Cloud Infrastructure",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Prisma", "Redis", "Docker", "Kubernetes", "AWS", "Vercel", "Cloudflare"],
    description: "Enterprise data stores, edge caching networks, and automated CI/CD containerized clouds."
  },
  {
    category: "AI & Automation",
    items: ["OpenAI API", "Gemini API", "Pinecone", "pgvector", "Python", "LangChain", "Make.com", "Zapier"],
    description: "Intelligent autonomous agents, vector databases, search augmentations (RAG), and WhatsApp Business API automations."
  }
];
