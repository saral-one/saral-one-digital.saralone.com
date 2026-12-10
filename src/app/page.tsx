import { Suspense } from "react";
import { connection } from "next/server";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import {
  getSeoSetting,
  getSiteSection,
  listFeatures,
  listVideos,
} from "@/lib/db";
import {
  SoftwareApplicationJsonLd,
  FaqPageJsonLd,
} from "@/components/seo/JsonLd";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeatureCatalogueSection } from "@/components/sections/FeatureCatalogueSection";
import { PowerfulFeaturesSection } from "@/components/sections/PowerfulFeaturesSection";
import { VideoShowcaseSection } from "@/components/sections/VideoShowcaseSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { DemoCtaSection } from "@/components/sections/DemoCtaSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { BrandCredibility } from "@/components/sections/brand-credibility";

export async function generateMetadata(): Promise<Metadata> {
  await connection();
  const seo = await getSeoSetting("home");

  return buildPageMetadata({
    title:
      seo?.meta_title ||
      "Saral Digital | Manage Your Business's Digital Presence",
    description:
      seo?.meta_description ||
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
}

async function HomeContent() {
  await connection();
  const [
    heroSection,
    catalogueSection,
    powerfulSection,
    videoSection,
    publishedFeatures,
    publishedVideos,
  ] = await Promise.all([
    getSiteSection("hero"),
    getSiteSection("feature_catalogue"),
    getSiteSection("powerful_features"),
    getSiteSection("video_showcase"),
    listFeatures({ publishedOnly: true }),
    listVideos({ publishedOnly: true }),
  ]);

  return (
    <>
      <HeroSection section={heroSection} />
      <FeatureCatalogueSection
        features={publishedFeatures}
        section={catalogueSection}
      />
      <PowerfulFeaturesSection section={powerfulSection} />
      <VideoShowcaseSection videos={publishedVideos} section={videoSection} />
      <HowItWorksSection />
      <BenefitsSection />
      <DemoCtaSection />
      <FaqSection />
      <BrandCredibility />
    </>
  );
}

export default function HomePage() {
  return (
    <>
      <SoftwareApplicationJsonLd />
      <FaqPageJsonLd />
      <Suspense fallback={<div className="min-h-screen bg-white" />}>
        <HomeContent />
      </Suspense>
    </>
  );
}
