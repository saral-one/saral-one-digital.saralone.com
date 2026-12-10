import { buildPageMetadata } from "@/lib/metadata";
import {
  SoftwareApplicationJsonLd,
  FaqPageJsonLd,
} from "@/components/seo/JsonLd";
import { HeroSection } from "@/components/sections/HeroSection";
import { WalkthroughSection } from "@/components/sections/WalkthroughSection";
import { DigitalChannelsSection } from "@/components/sections/DigitalChannelsSection";
import { FeatureDeepDives } from "@/components/sections/FeatureDeepDives";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { DemoCtaSection } from "@/components/sections/DemoCtaSection";
import { FaqSection } from "@/components/sections/FaqSection";

export const metadata = buildPageMetadata({
  title: "Saral Digital | Manage Your Business's Digital Presence",
  description:
    "Manage Google Business Profile, Instagram, Facebook, website and local SEO activities from one dashboard with Saral Digital by Saral One.",
  path: "/",
  keywords: [
    "Saral Digital",
    "Saral One",
    "digital presence management",
    "Google Business Profile management",
    "local SEO software",
    "social media scheduling",
  ],
});

export default function HomePage() {
  return (
    <>
      <SoftwareApplicationJsonLd />
      <FaqPageJsonLd />
      <HeroSection />
      <WalkthroughSection />
      <DigitalChannelsSection />
      <FeatureDeepDives />
      <HowItWorksSection />
      <BenefitsSection />
      <DemoCtaSection />
      <FaqSection />
    </>
  );
}
