export interface FaqItem {
  question: string;
  answer: string;
}

export const engineeringFaqs: FaqItem[] = [
  {
    question: "What does Vishal specialize in?",
    answer:
      "Production React, Next.js, and TypeScript applications focused on domain architecture, state management (TanStack Query, Redux Toolkit, Zustand), caching, and performance.",
  },
  {
    question: "What did Vishal build on Xiganto and Kshetram?",
    answer:
      "On Xiganto (xiganto.com), domain-oriented frontend architecture, IndexedDB + LRU cubemap caching, S3 multipart uploads, and WCAG accessibility. On Kshetram (kshetram.land), Mapbox GL JS with PBF vector tiles and TanStack Query.",
  },
  {
    question: "What measurable impact has Vishal delivered?",
    answer:
      "Cut manual reporting by 40% via a Next.js admin platform at Techrigour, optimized React Native FlatList for 15K+ items, and built a staff CMS reducing updates from days to minutes.",
  },
  {
    question: "What open-source and education background does he have?",
    answer:
      "Author of easy-rate-limiter on npm (Express.js Token Bucket middleware). M.Sc. Computer Science, Savitribai Phule Pune University (2025, CGPA 9.18 / 10).",
  },
];
