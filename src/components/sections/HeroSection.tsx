import { ArrowRight } from "lucide-react";
import { MetallicButton } from "@/components/ui/metallic-button";
import { LinkButton } from "@/components/ui/Button";
import { BlurReveal } from "@/components/ui/blur-reveal";
import { HeroConnectedCompact } from "@/components/sections/HeroConnectedCompact";
import type { SiteSectionRecord } from "@/lib/db";
import { siteConfig } from "@/config/site";

interface HeroSectionProps {
  section?: SiteSectionRecord | null;
}

function normalizeTrialLabel(label?: string | null): string {
  if (!label || /^book a (free )?(trial|demo)$/i.test(label.trim())) return "Book a Demo";
  return label;
}

export function HeroSection({ section }: HeroSectionProps) {
  const heading = section?.heading || "Your entire digital presence.";
  const headingHighlight =
    section?.heading_highlight || "One intelligent dashboard.";
  const description =
    section?.description ||
    "Manage your business profiles, social channels, website, customer interactions and local visibility from one powerful platform.";
  const primaryLabel = normalizeTrialLabel(section?.primary_cta_label);
  const primaryHref = siteConfig.demoBookingUrl;
  const fullHeadline = [heading, headingHighlight].filter(Boolean).join(" ").trim();

  return (
    <section className="relative overflow-hidden bg-white py-8 sm:py-12 lg:py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-3 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="relative z-10 text-center lg:col-span-5 lg:text-left">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#7D8796]">
            SARAL DIGITAL BY SARAL ONE
          </p>
          <BlurReveal
            as="h1"
            className="font-heading mx-auto max-w-[13ch] text-[clamp(2rem,5vw,3.65rem)] font-bold leading-[1.04] tracking-[-0.045em] text-[#0A1F4D] lg:mx-0"
            speedReveal={1}
            speedSegment={0.7}
            delay={0.08}
            inView={true}
            once={true}
          >
            {fullHeadline}
          </BlurReveal>

          <p className="mx-auto mt-5 hidden max-w-lg text-base leading-7 text-[#4B5563] lg:mx-0 lg:block lg:text-[17px]">
            {description}
          </p>

          <div className="mt-7 hidden flex-wrap items-center gap-3 lg:flex">
            <MetallicButton
              href={primaryHref}
              external
              baseColor="#0A1F4D"
              hoverColor="#102C68"
              sheenColor="#FFFFFF"
              bandCount={4}
              idleSpeed={0.6}
              hoverSpeed={1}
              clickSpeed={2.4}
            >
              <span>{primaryLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MetallicButton>
            <LinkButton href="/contact" variant="secondary" size="md">
              <span>Start a Free Trial</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
          </div>
        </div>

        <div className="lg:col-span-7">
          <HeroConnectedCompact />
          <div className="mt-4 flex flex-col items-center justify-center gap-3 lg:hidden sm:flex-row">
            <MetallicButton
              href={primaryHref}
              external
              baseColor="#0A1F4D"
              hoverColor="#102C68"
              sheenColor="#FFFFFF"
              bandCount={4}
              idleSpeed={0.6}
              hoverSpeed={1}
              clickSpeed={2.4}
              className="w-full max-w-xs sm:w-auto"
            >
              <span>{primaryLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </MetallicButton>
            <LinkButton href="/contact" variant="secondary" size="md" className="w-full max-w-xs sm:w-auto">
              <span>Start a Free Trial</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
          </div>
        </div>
      </div>
    </section>
  );
}
