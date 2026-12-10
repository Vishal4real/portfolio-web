import {
  SiCss3,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiReactquery,
  SiRedux,
  SiShadcnui,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import {
  Accessibility,
  Boxes,
  CloudUpload,
  Container,
  Database,
  Gauge,
  Globe,
  HardDrive,
  Keyboard,
  Layers,
  ListTree,
  Map,
  Server,
  ShieldCheck,
  Smartphone,
  Split,
  Workflow,
} from "lucide-react";

export interface SkillItem {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

export const coreFrontendSkills: SkillItem[] = [
  { id: "react", name: "React.js", icon: SiReact, color: "text-sky-400" },
  { id: "ts", name: "TypeScript", icon: SiTypescript, color: "text-blue-400" },
  { id: "js", name: "JavaScript (ES6+)", icon: SiJavascript, color: "text-yellow-400" },
  { id: "nextjs", name: "Next.js", icon: SiNextdotjs, color: "text-white" },
  { id: "rn", name: "React Native", icon: Smartphone, color: "text-cyan-400" },
  { id: "tailwind", name: "Tailwind CSS", icon: SiTailwindcss, color: "text-cyan-400" },
  { id: "shadcn", name: "shadcn/ui", icon: SiShadcnui, color: "text-white" },
  { id: "html", name: "HTML5", icon: SiHtml5, color: "text-orange-400" },
  { id: "css", name: "CSS3", icon: SiCss3, color: "text-blue-400" },
];

export const stateAndDataSkills: SkillItem[] = [
  { id: "tanstack", name: "TanStack Query", icon: SiReactquery, color: "text-rose-400" },
  { id: "rtk", name: "Redux Toolkit", icon: SiRedux, color: "text-purple-400" },
  { id: "zustand", name: "Zustand", icon: Boxes, color: "text-amber-300" },
  { id: "mapbox", name: "Mapbox GL JS", icon: Map, color: "text-emerald-400" },
  { id: "indexeddb", name: "IndexedDB & LRU", icon: HardDrive, color: "text-sky-300" },
  { id: "rest", name: "REST APIs", icon: Workflow, color: "text-indigo-300" },
];

export const architectureAndPerfSkills: SkillItem[] = [
  { id: "split", name: "Code Splitting", icon: Split, color: "text-blue-300" },
  { id: "lazy", name: "Lazy Loading", icon: Gauge, color: "text-emerald-400" },
  { id: "virt", name: "Virtualization", icon: ListTree, color: "text-cyan-300" },
  { id: "ssr", name: "SSR / SSG / ISR", icon: Globe, color: "text-violet-300" },
  { id: "wcag", name: "WCAG & ARIA", icon: Accessibility, color: "text-emerald-300" },
  { id: "kbd", name: "Keyboard Nav", icon: Keyboard, color: "text-slate-200" },
  { id: "domain", name: "Domain Architecture", icon: Layers, color: "text-blue-400" },
];

export const backendAndToolsSkills: SkillItem[] = [
  { id: "node", name: "Node.js", icon: SiNodedotjs, color: "text-green-400" },
  { id: "express", name: "Express.js", icon: SiExpress, color: "text-white" },
  { id: "s3", name: "Amazon S3", icon: CloudUpload, color: "text-orange-400" },
  { id: "docker", name: "Docker", icon: Container, color: "text-sky-400" },
  { id: "git", name: "Git", icon: SiGit, color: "text-orange-500" },
  { id: "github", name: "GitHub", icon: SiGithub, color: "text-white" },
  { id: "vercel", name: "Vercel", icon: SiVercel, color: "text-white" },
  { id: "middleware", name: "Rate Limiting / APIs", icon: ShieldCheck, color: "text-emerald-400" },
  { id: "storage", name: "Client Caching", icon: Database, color: "text-indigo-300" },
  { id: "server", name: "Backend Services", icon: Server, color: "text-slate-300" },
];
