"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Terminal } from "lucide-react";

const lines = [
  {
    command: "cat skills.json",
    output: `{
  "frontend": ["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
  "state_and_data": ["TanStack Query", "Redux Toolkit", "Zustand", "Mapbox GL JS"],
  "architecture": ["IndexedDB + LRU", "S3 Multipart", "Virtualization", "WCAG / ARIA"],
  "backend_and_tools": ["Node.js", "Express.js", "Git", "GitHub", "Docker"]
}`,
  },
  {
    command: "git status",
    output: `On branch main
Your portfolio is up to date
Ready to collaborate on exciting projects!`,
  },
  {
    command: "./show_experience.sh",
    output: `> 3 years of professional experience
> Always learning and exploring new technologies`,
  },
];

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const CodeTerminal = () => {
  const [displayedLines, setDisplayedLines] = useState<
    Array<{ command: string; output: string }>
  >([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [currentText, setCurrentText] = useState("");

  useEffect(() => {
    if (currentLineIndex >= lines.length) return;

    let cancelled = false;
    const currentLine = lines[currentLineIndex];

    const typeCommand = async () => {
      setIsTyping(true);
      for (let i = 0; i <= currentLine.command.length; i++) {
        if (cancelled) return;
        await sleep(45 + Math.random() * 35);
        if (cancelled) return;
        setCurrentText(currentLine.command.slice(0, i));
      }

      await sleep(350);
      if (cancelled) return;

      setDisplayedLines((prev) => [...prev, currentLine]);
      setCurrentText("");
      setIsTyping(false);

      await sleep(650);
      if (cancelled) return;
      setCurrentLineIndex((prev) => prev + 1);
    };

    typeCommand();

    return () => {
      cancelled = true;
    };
  }, [currentLineIndex]);

  return (
    <motion.div
      className="w-full overflow-hidden rounded-2xl border border-white/15 bg-zinc-950/90 font-mono text-xs sm:text-sm backdrop-blur-md"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      aria-label="Engineering profile terminal"
    >
      {/* Terminal header */}
      <div className="flex items-center justify-between border-b border-white/10 bg-zinc-900/80 px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <Terminal className="h-4 w-4 text-emerald-400" aria-hidden="true" />
          <span className="select-none text-xs font-semibold text-emerald-400">
            portfolio.sh
          </span>
        </div>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
        </div>
      </div>

      {/* Terminal content */}
      <div
        className="min-h-[340px] max-h-[520px] space-y-3 overflow-y-auto p-5 text-zinc-300"
        style={{ scrollbarWidth: "thin" }}
      >
        {displayedLines.map((line) => (
          <div key={line.command} className="space-y-1">
            <div className="flex items-center text-emerald-400 select-text">
              <span className="mr-3 font-semibold" aria-hidden="true">
                $
              </span>
              <span className="font-semibold">{line.command}</span>
            </div>
            <pre className="whitespace-pre-wrap leading-relaxed text-zinc-300 select-text">
              {line.output}
            </pre>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center text-emerald-400">
            <span className="mr-3 font-semibold" aria-hidden="true">
              $
            </span>
            <span>{currentText}</span>
            <motion.span
              className="ml-1"
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 0.9 }}
              aria-hidden="true"
            >
              ▊
            </motion.span>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default CodeTerminal;
