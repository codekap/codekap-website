import { getKnowledgeDocs, KnowledgeDoc } from "./knowledge-engine";

export interface SearchResult {
  item: KnowledgeDoc;
  score?: number;
}

export async function searchKnowledge(query: string): Promise<SearchResult[]> {
  const docs = getKnowledgeDocs();
  if (!query || query.trim() === "") {
    return [];
  }

  const normalizedQuery = query.toLowerCase().trim();

  try {
    // 1. Attempt to lazy-load Fuse.js
    const FuseModule = await import("fuse.js");
    const Fuse = FuseModule.default;

    const fuse = new Fuse(docs, {
      keys: [
        { name: "title", weight: 0.5 },
        { name: "keywords", weight: 0.35 },
        { name: "description", weight: 0.15 }
      ],
      threshold: 0.45,
      distance: 120,
      ignoreLocation: true
    });

    const results = fuse.search(query);
    return results.map((r) => ({
      item: r.item,
      score: r.score || 0
    }));
  } catch (error) {
    // 2. Resilient Native Fallback Matcher
    console.warn("Fuse.js not loaded, falling back to native index matching:", error);
    
    const matched: SearchResult[] = [];
    
    docs.forEach((doc) => {
      let score = 1.0;
      let isMatch = false;

      // Check title match (highest weight)
      if (doc.title.toLowerCase().includes(normalizedQuery)) {
        score -= 0.6;
        isMatch = true;
      }

      // Check keywords match
      const keywordMatchCount = doc.keywords.filter((kw) => 
        kw.includes(normalizedQuery) || normalizedQuery.includes(kw)
      ).length;
      if (keywordMatchCount > 0) {
        score -= 0.3 * Math.min(keywordMatchCount, 2);
        isMatch = true;
      }

      // Check description match
      if (doc.description.toLowerCase().includes(normalizedQuery)) {
        score -= 0.15;
        isMatch = true;
      }

      // Check bullets match
      if (doc.bullets && doc.bullets.some(b => b.toLowerCase().includes(normalizedQuery))) {
        score -= 0.1;
        isMatch = true;
      }

      if (isMatch) {
        matched.push({
          item: doc,
          score: Math.max(0.1, score)
        });
      }
    });

    // Sort by score ascending (lowest score means highest relevance)
    return matched.sort((a, b) => (a.score || 1) - (b.score || 1));
  }
}
