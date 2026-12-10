import { Button } from "@/components/ui/button";
import Link from "next/link";

interface FooterProps {
  logo: React.ReactNode;
  brandName: string;
  socialLinks: Array<{
    icon: React.ReactNode;
    href: string;
    label: string;
  }>;
  mainLinks: Array<{
    href: string;
    label: string;
  }>;
  legalLinks?: Array<{
    href: string;
    label: string;
  }>;
  copyright: {
    text: string;
    license?: string;
  };
}

export function Footer({
  logo,
  brandName,
  socialLinks,
  mainLinks,
  copyright,
}: FooterProps) {
  return (
    <footer className="pt-8 pb-8">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Brand and Social Links Section */}
        <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <Link
            href="#home"
            className="flex shrink-0 items-center gap-x-2.5 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-md"
            aria-label={brandName}
          >
            {logo}
            <span className="text-base font-semibold sm:text-lg">
              {brandName}
            </span>
          </Link>

          <div className="flex flex-wrap gap-2.5">
            {socialLinks.map((item) => (
              <Button
                key={item.label}
                variant="secondary"
                size="icon"
                className="h-9 w-9 rounded-full"
                asChild
              >
                <a
                  href={item.href}
                  target="_blank"
                  aria-label={item.label}
                  rel="noopener noreferrer"
                >
                  {item.icon}
                </a>
              </Button>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10" />

        {/* Bottom Links & Copyright */}
        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-2 sm:gap-4"
          >
            {mainLinks.map((navLink) => (
              <Button
                key={navLink.label}
                variant="link"
                asChild
                className="h-auto px-2 py-1 text-zinc-300 hover:text-white"
              >
                <Link href={navLink.href} className="text-xs sm:text-sm">
                  {navLink.label}
                </Link>
              </Button>
            ))}
          </nav>

          <div className="space-y-0.5 text-xs text-zinc-400 sm:text-right sm:text-sm">
            <div>{copyright.text}</div>
            {copyright.license && (
              <div className="text-zinc-500">{copyright.license}</div>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
