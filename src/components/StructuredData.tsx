import React from "react";
import info from "@/app/constants/info";
import { engineeringFaqs } from "@/app/constants/faq";
import {
  additionalProject,
  featuredCaseStudies,
} from "@/app/constants/projects";

export default function StructuredData() {
  const allProjects = [...featuredCaseStudies, additionalProject];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${info.siteUrl}/#website`,
        url: info.siteUrl,
        name: "Vishal Vishwakarma | Frontend Engineer",
        description: info.positioning,
        inLanguage: "en-IN",
      },
      {
        "@type": "ProfilePage",
        "@id": `${info.siteUrl}/#profilepage`,
        url: info.siteUrl,
        name: `${info.name} | ${info.title}`,
        isPartOf: { "@id": `${info.siteUrl}/#website` },
        mainEntity: { "@id": `${info.siteUrl}/#person` },
        dateModified: "2026-12-10",
      },
      {
        "@type": "Person",
        "@id": `${info.siteUrl}/#person`,
        name: info.name,
        jobTitle: info.title,
        description:
          "Frontend Engineer with 3+ years of experience building production React, Next.js, TypeScript, and React Native applications, specializing in frontend architecture, state management, client-side caching, and web performance.",
        url: info.siteUrl,
        email: `mailto:${info.mail}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Pune",
          addressRegion: "Maharashtra",
          addressCountry: "IN",
        },
        worksFor: {
          "@type": "Organization",
          name: "Savitara Infotel",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Savitribai Phule Pune University",
        },
        knowsAbout: [
          "React.js",
          "TypeScript",
          "JavaScript",
          "Next.js",
          "React Native",
          "Frontend Architecture",
          "Web Performance",
          "TanStack Query",
          "Redux Toolkit",
          "Zustand",
          "Mapbox GL JS",
          "IndexedDB",
          "Amazon S3 Multipart Upload",
          "WCAG Accessibility",
          "Node.js",
          "Express.js",
        ],
        sameAs: [
          info.github,
          info.linkedin,
          "https://www.npmjs.com/package/easy-rate-limiter",
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${info.siteUrl}/#projects`,
        name: "Featured Frontend Engineering Case Studies",
        itemListElement: allProjects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareApplication",
            name: project.title,
            applicationCategory: "WebApplication",
            description: project.summary,
            url: project.liveUrl || project.npmUrl || project.repoUrl,
            creator: { "@id": `${info.siteUrl}/#person` },
            keywords: project.stack.join(", "),
          },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${info.siteUrl}/#faq`,
        mainEntity: engineeringFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
