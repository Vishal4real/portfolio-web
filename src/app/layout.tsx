import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { GridBackground } from "@/components/GridBackground";
import Navbar from "@/components/Navbar";
import info from "@/app/constants/info";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(info.siteUrl),
  title: {
    default:
      "Vishal Vishwakarma | Frontend Engineer (React, TypeScript & Architecture)",
    template: "%s | Vishal Vishwakarma",
  },
  description:
    "Frontend Engineer specializing in React, TypeScript, JavaScript, Next.js, state management (TanStack Query, Redux Toolkit, Zustand), IndexedDB caching, and production web performance.",
  keywords: [
    "Vishal Vishwakarma",
    "Frontend Engineer",
    "React Developer",
    "TypeScript Engineer",
    "Next.js Developer",
    "Frontend Architecture",
    "Web Performance",
    "TanStack Query",
    "Redux Toolkit",
    "Mapbox GL JS",
    "Xiganto",
    "Kshetram",
    "easy-rate-limiter",
    "Pune Frontend Engineer",
  ],
  authors: [{ name: info.name, url: info.siteUrl }],
  creator: info.name,
  publisher: info.name,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "profile",
    locale: "en_IN",
    url: info.siteUrl,
    siteName: "Vishal Vishwakarma | Frontend Engineer",
    title:
      "Vishal Vishwakarma | Frontend Engineer (React, TypeScript & Architecture)",
    description: info.positioning,
    firstName: "Vishal",
    lastName: "Vishwakarma",
    username: "vishalbuilds",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Vishal Vishwakarma | Frontend Engineer (React, TypeScript & Architecture)",
    description: info.positioning,
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-white`}
      >
        <Navbar />
        <GridBackground>{children}</GridBackground>
      </body>
    </html>
  );
}
