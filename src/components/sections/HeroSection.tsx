import {
  ArrowRight,
  MapPin,
  Globe,
  Sparkles,
  Search,
  MessageCircle,
  Camera,
  Share2,
} from "lucide-react";
import { DashboardMockup } from "@/components/ui/DashboardMockup";
import { MetallicButton } from "@/components/ui/metallic-button";
import { BlurReveal } from "@/components/ui/blur-reveal";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import type { SiteSectionRecord } from "@/lib/db";

interface HeroSectionProps {
  section?: SiteSectionRecord | null;
}

const floatingNodes = [
  {
    label: "Google Business",
    icon: MapPin,
    position: "-left-6 top-8 animate-float-slow",
  },
  {
    label: "Instagram",
    icon: Camera,
    position: "-right-5 top-6 animate-float-delayed",
  },
  {
    label: "Facebook",
    icon: Share2,
    position: "-left-7 bottom-20 animate-float-delayed",
  },
  {
    label: "Local SEO",
    icon: Search,
    position: "-right-6 bottom-24 animate-float-slow",
  },
  {
    label: "Website & QR",
    icon: Globe,
    position: "left-12 -bottom-5 animate-float-slow",
  },
  {
    label: "AI Assistant",
    icon: Sparkles,
    position: "right-12 -bottom-5 animate-float-delayed",
  },
];

export function HeroSection({ section }: HeroSectionProps) {
  const heading = section?.heading || "Your entire digital presence.";
  const headingHighlight =
    section?.heading_highlight || "One intelligent dashboard.";
  const description =
    section?.description ||
    "Manage your business profiles, social channels, website, customer interactions and local visibility from one powerful platform.";
  const primaryLabel = section?.primary_cta_label || "Book a Free Demo";
  const primaryHref = section?.primary_cta_href || "/contact";
  const secondaryLabel = section?.secondary_cta_label || "Explore Features";
  const secondaryHref = section?.secondary_cta_href || "/features";

  return (
    <section className="relative overflow-hidden border-b border-[#E8ECF3] bg-gradient-to-b from-[#F7F9FC] via-white to-white py-14 sm:py-20 lg:py-24">
      {/* Subtle background grid & blue/indigo lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#E8ECF3_1px,transparent_1px),linear-gradient(to_bottom,#E8ECF3_1px,transparent_1px)] bg-[size:44px_44px] opacity-40"
      />
      <div
        aria-hidden="true"
        className="animate-orb-drift pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-blue-100/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-orb-drift pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-indigo-100/60 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <BlurReveal
            as="h1"
            className="font-heading text-center text-4xl font-bold tracking-tight text-[#0A1F4D] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
            speedReveal={1}
            speedSegment={0.7}
            delay={0.15}
            inView={true}
            once={true}
          >
            {[heading, headingHighlight].filter(Boolean).join(" ").trim()}
          </BlurReveal>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#4B5563] sm:text-lg">
            {description}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <MetallicButton
              href={primaryHref}
              baseColor="#0A1F4D"
              hoverColor="#102C68"
              sheenColor="#FFFFFF"
              bandCount={4}
              idleSpeed={0.6}
              hoverSpeed={1}
              clickSpeed={2.4}
              className="w-full sm:w-auto"
            >
              <span>{primaryLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MetallicButton>
            <MetallicButton
              href={secondaryHref}
              baseColor="#0A1F4D"
              hoverColor="#102C68"
              sheenColor="#FFFFFF"
              bandCount={4}
              idleSpeed={0.6}
              hoverSpeed={1}
              clickSpeed={2.4}
              className="w-full sm:w-auto"
            >
              {secondaryLabel}
            </MetallicButton>
          </div>
        </div>

        {/* Central Animated Dashboard Composition with 3D ContainerScroll */}
        <div className="relative mx-auto mt-10 max-w-5xl lg:px-10">
          {/* Soft radial blue ambient glow behind the dashboard */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 top-6 bottom-4 rounded-[36px] bg-gradient-to-r from-blue-100/55 via-indigo-100/45 to-blue-100/55 blur-3xl"
          />

          <ContainerScroll>
            <div className="relative">
              <svg
                aria-hidden="true"
                viewBox="0 0 1000 420"
                className="pointer-events-none absolute -inset-x-4 -top-6 hidden h-[calc(100%+3rem)] w-[calc(100%+2rem)] lg:block"
                fill="none"
              >
                <path
                  d="M 40 70 Q 150 90 220 150"
                  stroke="#7D8796"
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                  className="animate-dash-flow"
                />
                <path
                  d="M 960 65 Q 850 95 780 150"
                  stroke="#0A1F4D"
                  strokeOpacity="0.3"
                  strokeWidth="1.5"
                  className="animate-dash-flow"
                />
                <path
                  d="M 35 290 Q 140 275 220 245"
                  stroke="#0A1F4D"
                  strokeOpacity="0.3"
                  strokeWidth="1.5"
                  className="animate-dash-flow"
                />
                <path
                  d="M 965 280 Q 850 270 780 240"
                  stroke="#7D8796"
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                  className="animate-dash-flow"
                />
              </svg>

              {/* Floating Navy/White Platform Nodes (Desktop) */}
              <div className="hidden lg:block">
                {floatingNodes.map((node) => {
                  const Icon = node.icon;
                  return (
                    <div
                      key={node.label}
                      className={`absolute z-10 inline-flex items-center gap-2.5 rounded-[14px] border border-[#E8ECF3] bg-white/95 px-3.5 py-2 shadow-[0_12px_32px_-8px_rgba(10,31,77,0.14)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#0A1F4D]/30 hover:shadow-[0_18px_36px_-8px_rgba(10,31,77,0.2)] ${node.position}`}
                    >
                      <span className="flex h-6 w-6 items-center justify-center rounded-[8px] bg-[#0A1F4D] text-white">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-semibold text-[#111827]">
                        {node.label}
                      </span>
                    </div>
                  );
                })}
                <div className="animate-float-slow absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 items-center gap-2.5 rounded-[14px] border border-[#E8ECF3] bg-white/95 px-3.5 py-2 shadow-[0_12px_32px_-8px_rgba(10,31,77,0.14)] backdrop-blur-md transition-all duration-300 hover:border-[#0A1F4D]/30 hover:shadow-[0_18px_36px_-8px_rgba(10,31,77,0.2)] xl:inline-flex">
                  <span className="flex h-6 w-6 items-center justify-center rounded-[8px] bg-[#EEF2FA] text-[#0A1F4D]">
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold text-[#111827]">
                    WhatsApp Add-on
                  </span>
                </div>
              </div>

              {/* Central Dashboard */}
              <div className="relative z-0 mx-auto max-w-4xl">
                <DashboardMockup />
              </div>
            </div>
          </ContainerScroll>

          {/* Mobile / Tablet Compact Connected Pills */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 lg:hidden">
            {floatingNodes.map((node) => {
              const Icon = node.icon;
              return (
                <span
                  key={node.label}
                  className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#E8ECF3] bg-white px-3 py-1.5 text-xs font-semibold text-[#111827] shadow-[0_8px_24px_rgba(15,23,42,0.04)]"
                >
                  <Icon className="h-3.5 w-3.5 text-[#0A1F4D]" aria-hidden="true" />
                  {node.label}
                </span>
              );
            })}
            <span className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#E8ECF3] bg-white px-3 py-1.5 text-xs font-semibold text-[#111827] shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
              <MessageCircle className="h-3.5 w-3.5 text-[#0A1F4D]" aria-hidden="true" />
              WhatsApp Add-on
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
