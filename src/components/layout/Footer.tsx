import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { LinkButton } from "@/components/ui/Button";

export function Footer() {
  return (
    <footer className="border-t border-[#E8ECF3] bg-[#0A1F4D] text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandLogo variant="dark" linkToParent />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              Saral Digital is a standalone digital presence management software
              product by Saral One. Manage Google Business Profile, Instagram,
              Facebook, website, and local SEO activities from one dashboard.
            </p>
            <p className="mt-4 text-xs text-slate-400">
              Product Domain: digital.saralone.com
            </p>
            <div className="mt-5">
              <LinkButton
                href={siteConfig.demoBookingUrl}
                external
                variant="secondary"
                size="sm"
                className="border-white bg-white text-[#0A1F4D] hover:bg-[#F7F9FC]"
              >
                <span>Book a Trial</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </LinkButton>
            </div>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Product
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {siteConfig.footerLinks.product.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-slate-200 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Saral One
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {siteConfig.footerLinks.platform.map((link) =>
                "external" in link && link.external ? (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-slate-200 transition-colors hover:text-white"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    </a>
                  </li>
                ) : (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-slate-200 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-xs text-slate-300 sm:flex-row sm:items-center">
          <p>
            Saral Digital by Saral One. Independent software product at{" "}
            <span className="text-white">digital.saralone.com</span>.
          </p>
          <p>
            No guaranteed search rankings or leads. Optional add-ons subject to
            plan confirmation.
          </p>
        </div>
      </div>
    </footer>
  );
}
