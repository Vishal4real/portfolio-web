"use client";
import React from "react";
import { motion } from "motion/react";
import { ArrowDownRight, FileText, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import CodeTerminal from "./CodeTerminal";
import { HoverBorderGradient } from "./ui/hover-border-gradient";
import info from "@/app/constants/info";

function Hero() {
  const fadeIn = {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.25 },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.07,
        delayChildren: 0.04,
      },
    },
  };

  return (
    <div className="relative flex min-h-[calc(100vh-4rem)] w-full items-center overflow-hidden pt-20 pb-12 font-sans">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column */}
          <motion.div
            className="flex flex-col justify-center lg:col-span-6"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.p
              variants={fadeIn}
              className="mb-3 font-mono text-xs font-semibold uppercase tracking-widest text-blue-400 sm:text-sm"
            >
              Frontend Engineer
            </motion.p>

            <motion.h1
              variants={fadeIn}
              className="mb-4 text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl"
            >
              {info.name}
            </motion.h1>

            <motion.p
              variants={fadeIn}
              className="mb-4 text-xl font-semibold leading-snug text-zinc-200 sm:text-2xl lg:text-[26px]"
            >
              React, TypeScript &amp; JavaScript{" "}
              <span className="text-blue-400">
                | Production Apps, Architecture &amp; Performance
              </span>
            </motion.p>

            <motion.p
              variants={fadeIn}
              className="mb-8 max-w-lg text-base leading-relaxed text-zinc-400 sm:text-lg"
            >
              3+ years shipping scalable React, Next.js, and TypeScript
              applications.
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              variants={fadeIn}
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                <span>Case Studies</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={info.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                <HoverBorderGradient
                  as="span"
                  containerClassName="rounded-full"
                  className="flex items-center gap-2 bg-black px-5 py-2.5 text-sm font-medium text-white"
                >
                  <FileText
                    className="h-4 w-4 text-blue-400"
                    aria-hidden="true"
                  />
                  <span>Resume</span>
                </HoverBorderGradient>
              </a>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              variants={fadeIn}
              className="mt-7 flex flex-wrap items-center gap-5 text-sm text-zinc-400"
            >
              <a
                href={info.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md px-1 py-0.5 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <FaGithub className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={info.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md px-1 py-0.5 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <FaLinkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${info.mail}`}
                className="inline-flex items-center gap-2 rounded-md px-1 py-0.5 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{info.mail}</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right column - Terminal */}
          <motion.div
            className="flex items-center justify-center lg:col-span-6"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, delay: 0.08 }}
          >
            <div className="w-full shadow-2xl">
              <CodeTerminal />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
