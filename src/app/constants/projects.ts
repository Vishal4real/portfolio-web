export interface CaseStudyDecision {
  title: string;
  detail: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  company: string;
  period: string;
  badge: string;
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
  npmUrl?: string;
  summary: string;
  decisions: CaseStudyDecision[];
  stack: string[];
}

export const featuredCaseStudies: CaseStudy[] = [
  {
    id: "xiganto",
    title: "Xiganto | Virtual Tour Platform",
    subtitle: "Production SaaS Re-engineering",
    role: "Frontend Engineer",
    company: "Savitara Infotel",
    period: "Nov 2025 – Present",
    badge: "Primary Case Study",
    liveUrl: "https://xiganto.com",
    liveLabel: "xiganto.com",
    summary:
      "Re-engineered an AI-generated SaaS prototype into a maintainable production virtual tour platform.",
    decisions: [
      {
        title: "Architecture",
        detail:
          "Domain-oriented boundaries separating UI (shadcn/ui), business logic, data access, and infra.",
      },
      {
        title: "Client Cache",
        detail:
          "IndexedDB persistence with an LRU cache for cubemap asset reuse and bounded eviction.",
      },
      {
        title: "S3 Multipart & A11y",
        detail:
          "Chunked uploads with progress, retry, and cancel controls, plus WCAG keyboard navigation.",
      },
    ],
    stack: ["Next.js", "TypeScript", "shadcn/ui", "IndexedDB", "Amazon S3"],
  },
  {
    id: "kshetram",
    title: "Kshetram | Unified Town Planning Insights",
    subtitle: "Geospatial Vector-Tile Platform",
    role: "Frontend Engineer",
    company: "Savitara Infotel",
    period: "Nov 2025 – Present",
    badge: "Primary Case Study",
    liveUrl: "https://kshetram.land",
    liveLabel: "kshetram.land",
    summary:
      "Browser-based geospatial visualization and inspection interface for town-planning workflows.",
    decisions: [
      {
        title: "Vector Tiles",
        detail:
          "Mapbox GL JS integrated with z/x/y PBF tile endpoints for fast client-side inspection.",
      },
      {
        title: "Server State",
        detail:
          "TanStack Query managing spatial search lifecycles, caching, loading, and API error states.",
      },
      {
        title: "Responsive UI",
        detail:
          "Adaptive map layouts and controls built across desktop, tablet, and mobile viewports.",
      },
    ],
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "Mapbox GL JS",
      "TanStack Query",
    ],
  },
];

export const additionalProject: CaseStudy = {
  id: "rate-limiter",
  title: "easy-rate-limiter",
  subtitle: "Express.js Token Bucket Rate Limiter (npm)",
  role: "Author & Maintainer",
  company: "Open Source",
  period: "2025",
  badge: "npm Package",
  npmUrl: "https://www.npmjs.com/package/easy-rate-limiter",
  repoUrl: "https://github.com/EasyBro-Tech/easy-rate-limiter",
  summary:
    "Configurable Express.js rate-limiting middleware published on npm using the Token Bucket algorithm with IP restrictions and custom key policies.",
  decisions: [],
  stack: ["Node.js", "Express.js", "TypeScript", "Token Bucket"],
};
