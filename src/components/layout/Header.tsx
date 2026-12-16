import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { LinkButton } from "@/components/ui/Button";
import { MobileNav } from "@/components/layout/MobileNav";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E8ECF3] bg-white/95 backdrop-blur-md">
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo productLabel="Digital" />

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {siteConfig.navLinks.map((item) =>
            "external" in item && item.external ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-[#4B5563] transition-colors hover:text-[#0A1F4D]"
              >
                <span>{item.label}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-[#7D8796]"
                  aria-hidden="true"
                />
              </a>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-[#4B5563] transition-colors hover:text-[#0A1F4D]"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LinkButton href={siteConfig.loginUrl} external variant="secondary" size="sm">
            Login
          </LinkButton>
          <LinkButton href={siteConfig.demoBookingUrl} external variant="primary" size="sm">
            Book a Trial
          </LinkButton>
        </div>

        <MobileNav />
      </div>
    </header>
  );
}
