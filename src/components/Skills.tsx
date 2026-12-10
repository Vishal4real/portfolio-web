"use client";

import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  architectureAndPerfSkills,
  backendAndToolsSkills,
  coreFrontendSkills,
  SkillItem,
  stateAndDataSkills,
} from "@/app/constants/skills";

const SkillCard = ({ name, icon: Icon, color }: SkillItem) => {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-white/15 bg-zinc-950/70 p-4 text-center transition-colors duration-200 hover:border-blue-400/40 hover:bg-white/5">
      <Icon className={`mb-2.5 h-6 w-6 ${color}`} aria-hidden="true" />
      <span className="text-xs font-medium text-zinc-200 sm:text-sm">
        {name}
      </span>
    </div>
  );
};

const skillTabs = [
  {
    value: "frontend",
    label: "Core Frontend",
    heading: "Core Frontend Stack",
    items: coreFrontendSkills,
  },
  {
    value: "state",
    label: "State & Data",
    heading: "State Management, Geospatial & Client Caching",
    items: stateAndDataSkills,
  },
  {
    value: "architecture",
    label: "Architecture & Perf",
    heading: "Frontend Architecture, Performance & Accessibility",
    items: architectureAndPerfSkills,
  },
  {
    value: "backend",
    label: "Backend & Tooling",
    heading: "Backend Services, Cloud Storage & Tooling",
    items: backendAndToolsSkills,
  },
];

const SkillsSection: React.FC = () => {
  return (
    <section
      aria-labelledby="skills-heading"
      className="relative mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10"
    >
      <div className="mb-8 space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-blue-400">
          Technical Capabilities
        </p>
        <h2
          id="skills-heading"
          className="text-3xl font-bold tracking-tight text-white md:text-4xl"
        >
          Technical Expertise
        </h2>
        <p className="max-w-2xl text-sm text-zinc-400 sm:text-base">
          Core stack across UI, state management, performance, and cloud tools.
        </p>
      </div>

      <Tabs defaultValue="frontend" className="w-full">
        <div className="mb-6 flex justify-start sm:justify-center">
          <TabsList className="flex h-auto flex-wrap justify-start gap-1 border border-white/15 bg-zinc-950/80 p-1">
            {skillTabs.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="cursor-pointer px-3 py-1.5 text-xs sm:px-4 sm:text-sm"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {skillTabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value} className="mt-0">
            <div className="rounded-2xl border border-white/10 bg-zinc-950/50 p-5 sm:p-6">
              <h3 className="mb-5 text-base font-semibold text-zinc-200 sm:text-lg">
                {tab.heading}
              </h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {tab.items.map((skill) => (
                  <SkillCard key={skill.id} {...skill} />
                ))}
              </div>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
};

export default SkillsSection;
