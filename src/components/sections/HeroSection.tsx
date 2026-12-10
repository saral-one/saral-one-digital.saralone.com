import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Globe,
  Sparkles,
  Search,
  MessageCircle,
  Camera,
  Share2,
} from "lucide-react";
import { DashboardMockup } from "@/components/ui/DashboardMockup";
import type { SiteSectionRecord } from "@/lib/db";

interface HeroSectionProps {
  section?: SiteSectionRecord | null;
}

const floatingNodes = [
  {
    label: "Google Business",
    icon: MapPin,
    color: "text-blue-600 bg-blue-50 border-blue-200/80",
    position: "-left-6 top-8 animate-float-slow",
  },
  {
    label: "Instagram",
    icon: Camera,
    color: "text-pink-600 bg-pink-50 border-pink-200/80",
    position: "-right-5 top-6 animate-float-delayed",
  },
  {
    label: "Facebook",
    icon: Share2,
    color: "text-indigo-600 bg-indigo-50 border-indigo-200/80",
    position: "-left-7 bottom-20 animate-float-delayed",
  },
  {
    label: "Local SEO",
    icon: Search,
    color: "text-orange-600 bg-orange-50 border-orange-200/80",
    position: "-right-6 bottom-24 animate-float-slow",
  },
  {
    label: "Website & QR",
    icon: Globe,
    color: "text-teal-700 bg-teal-50 border-teal-200/80",
    position: "left-12 -bottom-5 animate-float-slow",
  },
  {
    label: "AI Assistant",
    icon: Sparkles,
    color: "text-purple-700 bg-purple-50 border-purple-200/80",
    position: "right-12 -bottom-5 animate-float-delayed",
  },
];

export function HeroSection({ section }: HeroSectionProps) {
  const eyebrow = section?.eyebrow || "SARAL DIGITAL BY SARAL ONE";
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
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-[#fffbf7] via-white to-slate-50/70 py-14 sm:py-20 lg:py-24">
      {/* Background subtle grid & gradient orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:44px_44px] opacity-[0.22]"
      />
      <div
        aria-hidden="true"
        className="animate-orb-drift pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-orange-200/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-orb-drift pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-blue-200/35 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50/90 px-4 py-1.5 text-xs font-bold tracking-wider text-orange-700 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
            {eyebrow}
          </p>

          <h1 className="font-editorial mt-6 text-4xl font-bold tracking-tight text-[#0b1426] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            {heading}{" "}
            <span className="text-orange-500">{headingHighlight}</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {description}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={primaryHref}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(249,115,22,0.45)] transition-all hover:-translate-y-0.5 hover:bg-orange-600 sm:w-auto"
            >
              <span>{primaryLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={secondaryHref}
              className="inline-flex w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#0b1426] shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50 sm:w-auto"
            >
              {secondaryLabel}
            </Link>
          </div>

          <ul
            className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs font-medium text-slate-700 sm:text-sm"
            aria-label="Key capabilities"
          >
            {[
              "Manage multiple digital channels",
              "Automate repetitive marketing tasks",
              "Support for multiple business locations",
            ].map((point) => (
              <li key={point} className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-teal-700"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Central Animated Dashboard Composition */}
        <div className="relative mx-auto mt-14 max-w-5xl">
          {/* Animated SVG connecting lines (desktop) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 420"
            className="pointer-events-none absolute -inset-x-6 -top-6 hidden h-[calc(100%+3rem)] w-[calc(100%+3rem)] lg:block"
            fill="none"
          >
            <path
              d="M 40 70 Q 150 90 220 150"
              stroke="#94a3b8"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              className="animate-dash-flow"
            />
            <path
              d="M 960 65 Q 850 95 780 150"
              stroke="#f97316"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              className="animate-dash-flow"
            />
            <path
              d="M 35 290 Q 140 275 220 245"
              stroke="#6366f1"
              strokeOpacity="0.4"
              strokeWidth="1.5"
              className="animate-dash-flow"
            />
            <path
              d="M 965 280 Q 850 270 780 240"
              stroke="#0f766e"
              strokeOpacity="0.4"
              strokeWidth="1.5"
              className="animate-dash-flow"
            />
          </svg>

          {/* Floating Glassmorphism Platform Nodes (Desktop) */}
          <div className="hidden lg:block">
            {floatingNodes.map((node) => {
              const Icon = node.icon;
              return (
                <div
                  key={node.label}
                  className={`absolute z-10 inline-flex items-center gap-2 rounded-2xl border bg-white/90 px-3.5 py-2 shadow-lg backdrop-blur-md ${node.color} ${node.position}`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-bold text-slate-900">
                    {node.label}
                  </span>
                </div>
              );
            })}
            <div className="animate-float-slow absolute -right-8 top-1/2 z-10 hidden -translate-y-1/2 items-center gap-2 rounded-2xl border border-amber-200 bg-white/95 px-3 py-2 shadow-lg backdrop-blur-md xl:inline-flex">
              <MessageCircle
                className="h-4 w-4 text-emerald-600"
                aria-hidden="true"
              />
              <span className="text-[11px] font-semibold text-slate-800">
                WhatsApp Add-on
              </span>
            </div>
          </div>

          {/* Central Dashboard */}
          <div className="relative z-0">
            <DashboardMockup />
          </div>

          {/* Mobile / Tablet Compact Connected Pills */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 lg:hidden">
            {floatingNodes.map((node) => {
              const Icon = node.icon;
              return (
                <span
                  key={node.label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm"
                >
                  <Icon className="h-3.5 w-3.5 text-orange-500" aria-hidden="true" />
                  {node.label}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
