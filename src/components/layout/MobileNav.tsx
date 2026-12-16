"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { LinkButton } from "@/components/ui/Button";

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-menu"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] border border-[#E8ECF3] bg-white text-[#111827] transition-colors hover:bg-[#F7F9FC]"
      >
        {isOpen ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {isOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setIsOpen(false)}
            className="fixed inset-x-0 top-16 bottom-0 z-40 bg-[#0A1F4D]/30 backdrop-blur-xs"
          />
          <div
            id="mobile-navigation-menu"
            className="fixed inset-x-0 top-16 z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-[#E8ECF3] bg-white px-4 pb-6 pt-4 shadow-[0_18px_40px_rgba(15,23,42,0.12)] sm:px-6"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {siteConfig.navLinks.map((item) =>
                "external" in item && item.external ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between rounded-[12px] px-3.5 py-3 text-sm font-medium text-[#4B5563] hover:bg-[#F7F9FC] hover:text-[#0A1F4D]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#7D8796]" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="rounded-[12px] px-3.5 py-3 text-sm font-medium text-[#4B5563] hover:bg-[#F7F9FC] hover:text-[#0A1F4D]"
                  >
                    {item.label}
                  </Link>
                )
              )}
            </nav>

            <div
              className="mt-4 flex flex-col gap-2.5 border-t border-[#E8ECF3] pt-4"
              onClick={() => setIsOpen(false)}
            >
              <LinkButton
                href={siteConfig.loginUrl}
                external
                variant="secondary"
                size="md"
                className="w-full"
              >
                Login
              </LinkButton>
              <LinkButton
                href={siteConfig.demoBookingUrl}
                external
                variant="primary"
                size="md"
                className="w-full"
              >
                Book a Trial
              </LinkButton>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
