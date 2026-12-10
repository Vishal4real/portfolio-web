import React from "react";
import { ArrowUpRight, Code2, Package } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  additionalProject,
  CaseStudy,
  featuredCaseStudies,
} from "@/app/constants/projects";

function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-white/15 bg-zinc-950/80 p-6 sm:p-7 backdrop-blur-md transition-colors duration-200 hover:border-blue-400/40">
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <Badge
            variant="secondary"
            className="border border-blue-400/30 bg-blue-500/10 text-blue-300"
          >
            {study.badge}
          </Badge>
          <span className="font-mono text-xs text-zinc-400">
            {study.company} • {study.period}
          </span>
        </div>

        <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
          {study.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-zinc-300">
          {study.summary}
        </p>

        {study.decisions.length > 0 && (
          <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-4">
            {study.decisions.map((decision) => (
              <li
                key={decision.title}
                className="text-sm leading-relaxed text-zinc-300"
              >
                <span className="font-semibold text-white">
                  {decision.title}:{" "}
                </span>
                {decision.detail}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
        <div className="flex flex-wrap gap-1.5">
          {study.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-xs text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {study.liveUrl && (
          <a
            href={study.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-blue-500 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:text-sm"
          >
            <span>{study.liveLabel || "Live Site"}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}

export default function CaseStudies() {
  return (
    <section
      id="projects"
      aria-labelledby="case-studies-heading"
      className="relative mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10"
    >
      <div className="mb-10 space-y-2">
        <p className="font-mono text-xs uppercase tracking-widest text-blue-400">
          Selected Production Work
        </p>
        <h2
          id="case-studies-heading"
          className="text-3xl font-bold tracking-tight text-white md:text-4xl"
        >
          Case Studies
        </h2>
        <p className="max-w-2xl text-sm text-zinc-400 sm:text-base">
          Architecture, caching, and state management highlights.
        </p>
      </div>

      {/* Primary Case Studies: Xiganto & Kshetram */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {featuredCaseStudies.map((study) => (
          <CaseStudyCard key={study.id} study={study} />
        ))}
      </div>

      {/* Compact Additional Project: easy-rate-limiter */}
      <article className="mt-6 flex flex-col justify-between gap-5 rounded-2xl border border-white/15 bg-zinc-950/80 p-6 backdrop-blur-md transition-colors duration-200 hover:border-blue-400/40 lg:flex-row lg:items-center">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge
              variant="secondary"
              className="border border-emerald-400/30 bg-emerald-500/10 text-emerald-300"
            >
              {additionalProject.badge}
            </Badge>
            <h3 className="text-lg font-bold text-white sm:text-xl">
              {additionalProject.title}
            </h3>
          </div>
          <p className="max-w-3xl text-sm leading-relaxed text-zinc-300">
            {additionalProject.summary}
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {additionalProject.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-xs text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap gap-3">
          {additionalProject.npmUrl && (
            <a
              href={additionalProject.npmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-black transition-colors hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:text-sm"
            >
              <Package className="h-4 w-4" aria-hidden="true" />
              <span>npm</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          {additionalProject.repoUrl && (
            <a
              href={additionalProject.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:text-sm"
            >
              <Code2 className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </article>
    </section>
  );
}
