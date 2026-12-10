import React from "react";
import { engineeringFaqs } from "@/app/constants/faq";

export default function EngineeringFAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10"
    >
      <div className="mb-8 space-y-2">
        <p className="font-mono text-xs uppercase tracking-widest text-blue-400">
          Quick Overview
        </p>
        <h2
          id="faq-heading"
          className="text-3xl font-bold tracking-tight text-white md:text-4xl"
        >
          FAQ
        </h2>
      </div>

      <dl className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {engineeringFaqs.map((item) => (
          <div
            key={item.question}
            className="rounded-2xl border border-white/15 bg-zinc-950/75 p-6 backdrop-blur-md"
          >
            <dt className="text-base font-semibold leading-snug text-white">
              {item.question}
            </dt>
            <dd className="mt-2.5 text-sm leading-relaxed text-zinc-300">
              {item.answer}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
