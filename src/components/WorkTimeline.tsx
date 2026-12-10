"use client";
import React from "react";
import { Timeline } from "@/components/ui/timeline";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const cardImageClass =
  "h-28 w-full rounded-lg border border-white/10 object-cover transition-transform duration-300 group-hover:scale-[1.02] md:h-44 lg:h-56";

const linkFocusClass =
  "group block overflow-hidden rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black";

export function WorkTimeline() {
  const data = [
    {
      title: "Nov 2025 – Present",
      content: (
        <div className="space-y-4">
          <div>
            <h4 className="text-lg font-semibold text-white md:text-xl">
              Frontend Engineer, Savitara Infotel
            </h4>
            <p className="mt-0.5 font-mono text-xs text-zinc-400">Ahmedabad</p>
          </div>

          <div className="grid grid-cols-1 gap-3 text-sm leading-relaxed text-zinc-300 md:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-zinc-950/70 p-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="font-semibold text-white">Xiganto</span>
                <a
                  href="https://xiganto.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded text-xs font-medium text-blue-400 hover:text-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <span>xiganto.com</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <ul className="list-disc space-y-1.5 pl-4 text-xs sm:text-sm">
                <li>
                  Re-engineered AI SaaS prototype into domain-oriented frontend
                  architecture.
                </li>
                <li>
                  Added IndexedDB persistence and LRU cache for cubemap assets.
                </li>
                <li>
                  Built S3 multipart uploads (progress, retry, cancel) and WCAG
                  accessibility with shadcn/ui.
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-white/10 bg-zinc-950/70 p-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="font-semibold text-white">Kshetram</span>
                <a
                  href="https://kshetram.land"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded text-xs font-medium text-blue-400 hover:text-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <span>kshetram.land</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <ul className="list-disc space-y-1.5 pl-4 text-xs sm:text-sm">
                <li>
                  Integrated Mapbox GL JS with z/x/y vector-tile (PBF) services.
                </li>
                <li>
                  Built responsive map UIs in React, Next.js, TypeScript, and
                  Tailwind CSS.
                </li>
                <li>
                  Managed spatial and search APIs with TanStack Query.
                </li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <a
              href="https://xiganto.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Xiganto virtual tour platform"
              className={linkFocusClass}
            >
              <Image
                src="/xiganto.jpg"
                alt="Xiganto real estate 360 virtual tour platform interface"
                width={1024}
                height={640}
                className={cardImageClass}
              />
            </a>
            <a
              href="https://kshetram.land"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Kshetram Unified Town Planning Insights platform"
              className={linkFocusClass}
            >
              <Image
                src="/kshetram.jpg"
                alt="Kshetram Unified Town Planning Insights platform interface"
                width={1024}
                height={640}
                className={cardImageClass}
              />
            </a>
          </div>
        </div>
      ),
    },
    {
      title: "Jun 2024 – Oct 2025",
      content: (
        <div>
          <h4 className="text-lg font-semibold text-white md:text-xl">
            Software Engineer, Techrigour IT Solutions Pvt. Ltd.
          </h4>
          <p className="mt-0.5 mb-3 font-mono text-xs text-zinc-400">Pune</p>
          <ul className="mb-5 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-zinc-300">
            <li>
              Built a Next.js admin platform for 3 apps and ticketing, cutting
              manual reporting by 40%.
            </li>
            <li>
              Centralized dashboard state with Redux Toolkit and optimized
              React Native FlatList for 15K+ items.
            </li>
          </ul>
          <div className="grid grid-cols-2 gap-4">
            <a
              href="https://play.google.com/store/apps/details?id=com.velocitt.customer&pcampaignid=web_share"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Velocitt Customer app on Google Play"
              className={linkFocusClass}
            >
              <Image
                src="/velocitt_app.png"
                alt="Velocitt Customer mobile application screen"
                width={500}
                height={500}
                className={cardImageClass}
              />
            </a>
            <div className="overflow-hidden rounded-lg">
              <Image
                src="/vretail.png"
                alt="VRetail Next.js administration dashboard interface"
                width={500}
                height={500}
                className="h-28 w-full rounded-lg border border-white/10 object-cover md:h-44 lg:h-56"
              />
            </div>
            <a
              href="https://techriigour.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Techrigour official website"
              className={linkFocusClass}
            >
              <Image
                src="/techriigour.png"
                alt="Techrigour IT Solutions official website"
                width={500}
                height={500}
                className={cardImageClass}
              />
            </a>
            <a
              href="https://velocitt.in/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Velocitt official website"
              className={linkFocusClass}
            >
              <Image
                src="/velocitt.png"
                alt="Velocitt web platform landing page"
                width={500}
                height={500}
                className={cardImageClass}
              />
            </a>
          </div>
        </div>
      ),
    },
    {
      title: "2025 (Open Source)",
      content: (
        <div>
          <h4 className="text-lg font-semibold text-white md:text-xl">
            easy-rate-limiter (npm Package)
          </h4>
          <p className="mt-1 mb-4 text-sm leading-relaxed text-zinc-300">
            Express.js Token Bucket rate-limiting middleware with IP
            restrictions and configurable policies.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <a
              href="https://github.com/EasyBro-Tech/easy-rate-limiter"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open easy-rate-limiter quick start documentation on GitHub"
              className={linkFocusClass}
            >
              <Image
                src="/el_1.png"
                alt="easy-rate-limiter quick start and configuration options table"
                width={500}
                height={500}
                className={cardImageClass}
              />
            </a>
            <a
              href="https://www.npmjs.com/package/easy-rate-limiter"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open easy-rate-limiter package on npm"
              className={linkFocusClass}
            >
              <Image
                src="/el_2.png"
                alt="easy-rate-limiter custom key generation and Express router usage examples"
                width={500}
                height={500}
                className={cardImageClass}
              />
            </a>
          </div>
        </div>
      ),
    },
    {
      title: "2024 (Freelance)",
      content: (
        <div>
          <h4 className="text-lg font-semibold text-white md:text-xl">
            Software Engineer (Freelance), Property Bazar+
          </h4>
          <p className="mt-1 mb-4 text-sm leading-relaxed text-zinc-300">
            Built responsive UI components and property discovery workflows.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-lg">
              <Image
                src="/pb_1.png"
                alt="Property Bazar+ web platform homepage"
                width={500}
                height={500}
                className="h-28 w-full rounded-lg border border-white/10 object-cover md:h-44 lg:h-56"
              />
            </div>
            <div className="overflow-hidden rounded-lg">
              <Image
                src="/pb_2.png"
                alt="Property Bazar+ property listing interface"
                width={500}
                height={500}
                className="h-28 w-full rounded-lg border border-white/10 object-cover md:h-44 lg:h-56"
              />
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Dec 2023 – May 2024",
      content: (
        <div>
          <h4 className="text-lg font-semibold text-white md:text-xl">
            Web Development Intern, Pratibha College of Education
          </h4>
          <p className="mt-1 mb-4 text-sm leading-relaxed text-zinc-300">
            Launched 10+ responsive pages and a staff CMS portal, cutting
            content updates from days to minutes.
          </p>
          <a
            href="https://pcoedu.org.in/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Pratibha College of Education website"
            className="group grid grid-cols-2 gap-4 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <Image
              src="/pcoedu_1.png"
              alt="Pratibha College of Education official website hero section"
              width={500}
              height={500}
              className={cardImageClass}
            />
            <Image
              src="/pcoedu_2.png"
              alt="Pratibha College of Education notices and admissions pages"
              width={500}
              height={500}
              className={cardImageClass}
            />
          </a>
        </div>
      ),
    },
  ];
  return (
    <div className="relative w-full overflow-clip">
      <Timeline data={data} />
    </div>
  );
}
