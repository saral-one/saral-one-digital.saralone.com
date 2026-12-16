import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { SiteSectionRecord } from "@/lib/db";

const featureVisuals = [
  {
    category: "Free Tool",
    title: "Free QR Code Generator",
    image: "/images/gui/card-generator.svg",
    alt: "QR code generator interface",
    href: "/tools/free-qr-code-generator",
  },
  {
    category: "Sell & Earn",
    title: "Dynamic QR Code",
    image: "/images/gui/card-dynamic.svg",
    alt: "Dynamic QR code interface",
    href: "/tools/dynamic-qr-code",
  },
  {
    category: "Ready in 5 Minutes",
    title: "Instant Website",
    image: "/images/gui/card.svg",
    alt: "Instant business website preview",
    href: "/tools/instant-website",
  },
  {
    category: "Reputation",
    title: "Review Booster QR",
    image: "/images/gui/review-booster.webp",
    alt: "Review booster QR tools",
    href: "/tools/review-booster-qr",
  },
  {
    category: "Smart Card",
    title: "Smart Digital Card",
    image: "/images/gui/nfc-smart-card.webp",
    alt: "Smart digital business card",
    href: "/tools/smart-digital-card",
  },
  {
    category: "Links & Website",
    title: "Bio Links Page",
    image: "/images/gui/bio-link.webp",
    alt: "Bio links page preview",
    href: "/tools/bio-links-page",
  },
  {
    category: "Hospitality",
    title: "Smart Digital Menu",
    image: "/images/gui/smart-menu.webp",
    alt: "Smart digital restaurant menu",
    href: "/tools/smart-digital-menu",
  },
  {
    category: "Bookings",
    title: "Appointment Scheduling",
    image: "/images/gui/appointment-scheduling.webp",
    alt: "Appointment scheduling interface",
    href: "/tools/appointment-scheduling",
  },
  {
    category: "Publishing",
    title: "Composer & Content Calendar",
    image: "/images/gui/social-planner.webp",
    alt: "Composer and content calendar",
    href: "/tools/composer-content-calendar",
  },
  {
    category: "AI",
    title: "AI Agent & Autopilot",
    image: "/images/gui/ai-agent-autopilot.webp",
    alt: "AI agent and autopilot interface",
    href: "/tools/ai-agent-autopilot",
  },
] as const;

interface PowerfulFeaturesSectionProps {
  section?: SiteSectionRecord | null;
}

export function PowerfulFeaturesSection({ section }: PowerfulFeaturesSectionProps) {
  if (section && !section.is_visible) return null;

  const heading = section?.heading || "Everything you need to manage";
  const headingHighlight = section?.heading_highlight || "your digital presence";

  return (
    <section
      aria-labelledby="powerful-features-heading"
      className="bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          id="powerful-features-heading"
          className="font-heading max-w-3xl text-2xl font-bold tracking-tight text-[#0A1F4D] sm:text-3xl lg:text-4xl"
        >
          {heading} <span className="text-[#102C68]">{headingHighlight}</span>
        </h2>

        <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-8 sm:mt-10 sm:grid-cols-3 sm:gap-x-7 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-12">
          {featureVisuals.map((feature) => (
            <Link
              key={feature.title}
              href={feature.href}
              aria-label={`${feature.category}: ${feature.title}. Explore`}
              className="group flex min-w-0 flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A1F4D]"
            >
              <span className="flex aspect-[1.2] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#F7F9FC] p-3 sm:p-4">
                <Image
                  src={feature.image}
                  alt={feature.alt}
                  width={480}
                  height={400}
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                />
              </span>
              <span className="mt-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[#7D8796] sm:text-[11px]">
                {feature.category}
              </span>
              <span className="font-heading mt-1 text-sm font-bold leading-snug text-[#111827] transition-colors group-hover:text-[#0A1F4D] sm:text-base">
                {feature.title}
              </span>
              <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A1F4D] sm:text-sm">
                Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          ))}

          <Link
            href="/features"
            aria-label="Many more tools. See every tool"
            className="group flex min-w-0 flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A1F4D]"
          >
            <span className="flex aspect-[1.2] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#F7F9FC] p-3 sm:p-4">
              <Image
                src="/images/gui/many-more.webp"
                alt="More tools available in Saral Digital"
                width={480}
                height={400}
                className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
              />
            </span>
            <span className="mt-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[#7D8796] sm:text-[11px]">
              MORE TOOLS
            </span>
            <span className="font-heading mt-1 text-sm font-bold leading-snug text-[#111827] transition-colors group-hover:text-[#0A1F4D] sm:text-base">
              Many More
            </span>
            <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A1F4D] sm:text-sm">
              See every tool <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
