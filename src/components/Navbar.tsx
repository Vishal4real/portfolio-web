"use client";

import * as React from "react";
import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import link from "@/app/constants/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  React.useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <header>
      {/* Desktop Navigation */}
      <div className="fixed top-5 left-1/2 z-50 hidden -translate-x-1/2 md:block">
        <div className="rounded-full border border-white/15 bg-black/60 shadow-[0_8px_30px_rgba(0,0,0,0.35)] backdrop-blur-lg">
          <nav aria-label="Primary navigation" className="px-4 py-1">
            <NavigationMenu>
              <NavigationMenuList className="space-x-1">
                {link.map((item) => (
                  <NavigationMenuItem key={item.label}>
                    <NavigationMenuLink asChild>
                      <Link
                        href={item.href}
                        className={cn(
                          navigationMenuTriggerStyle(),
                          "rounded-full bg-transparent px-4 py-2 text-sm font-medium text-zinc-200 transition-colors duration-200 hover:bg-white/10 hover:text-white focus:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                        )}
                      >
                        {item.label}
                      </Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </nav>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="fixed top-4 right-4 z-50 md:hidden">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-full border border-white/20 bg-black/70 p-3 shadow-[0_8px_30px_rgba(0,0,0,0.35)] backdrop-blur-lg transition-colors duration-200 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-nav-menu"
        >
          {isOpen ? (
            <X className="h-5 w-5 text-white" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5 text-white" aria-hidden="true" />
          )}
        </button>

        {isOpen && (
          <>
            <div
              className="fixed inset-0 -z-10 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
            />

            <div
              id="mobile-nav-menu"
              className="fixed top-20 right-4 w-56 rounded-2xl border border-white/20 bg-zinc-950/95 shadow-[0_8px_30px_rgba(0,0,0,0.5)] backdrop-blur-lg"
            >
              <nav aria-label="Mobile navigation" className="p-3">
                <ul className="flex flex-col space-y-1">
                  {link.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onClick={handleLinkClick}
                        className="block rounded-xl px-4 py-2.5 text-base font-medium text-zinc-200 transition-colors duration-200 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
