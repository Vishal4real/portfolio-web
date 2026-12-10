"use client";
import { motion, useScroll, useTransform } from "motion/react";
import React, { useEffect, useRef, useState } from "react";

interface TimelineEntry {
  title: string;
  content: React.ReactNode;
}

export const Timeline = ({ data }: { data: TimelineEntry[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const updateHeight = () => {
      setHeight(el.getBoundingClientRect().height);
    };

    updateHeight();

    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(updateHeight);
      observer.observe(el);
      return () => observer.disconnect();
    }
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div
      className="mx-auto w-full max-w-[1440px] px-4 py-16 font-sans sm:px-6 lg:px-10"
      ref={containerRef}
    >
      <div className="mb-10 space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-blue-400">
          Career Progression
        </p>
        <h2
          id="experience-heading"
          className="text-3xl font-bold tracking-tight text-white md:text-4xl"
        >
          Experience
        </h2>
        <p className="max-w-2xl text-sm text-zinc-400 sm:text-base">
          3+ years shipping React, Next.js, TypeScript, and React Native apps.
        </p>
      </div>

      <div ref={ref} className="relative pb-12">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex justify-start pt-10 first:pt-4 md:gap-8 md:pt-20"
          >
            {/* Left sticky date column */}
            <div className="sticky top-28 z-20 flex max-w-xs flex-col items-center self-start md:w-64 md:flex-row lg:w-72">
              <div className="absolute left-0 flex h-10 w-10 items-center justify-center rounded-full bg-black">
                <div className="h-4 w-4 rounded-full border border-neutral-700 bg-neutral-800" />
              </div>
              <h3 className="hidden pl-14 text-lg font-bold text-neutral-400 md:block md:text-2xl">
                {item.title}
              </h3>
            </div>

            {/* Right content column */}
            <div className="relative w-full pl-14 md:pl-4">
              <h3 className="mb-3 block text-left text-lg font-bold text-neutral-400 md:hidden">
                {item.title}
              </h3>
              {item.content}
            </div>
          </div>
        ))}

        {/* Vertical timeline beam aligned with center of the 40px (w-10) dot at left-5 */}
        <div
          style={{ height: `${height}px` }}
          className="absolute top-0 left-5 w-[2px] -translate-x-1/2 overflow-hidden bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-neutral-700 to-transparent to-[99%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
          aria-hidden="true"
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0 w-[2px] rounded-full bg-gradient-to-t from-purple-500 via-blue-500 to-transparent from-[0%] via-[10%]"
          />
        </div>
      </div>
    </div>
  );
};
