import { Suspense } from "react";
import { connection } from "next/server";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import {
  getSeoSetting,
  getSiteSection,
  listVideos,
} from "@/lib/db";
import {
  SoftwareApplicationJsonLd,
  FaqPageJsonLd,
} from "@/components/seo/JsonLd";
import { HeroSection } from "@/components/sections/HeroSection";
import { DashboardShowcaseSection } from "@/components/sections/DashboardShowcaseSection";
import { VideoShowcaseSection } from "@/components/sections/VideoShowcaseSection";
import { DigitalChannelsSection } from "@/components/sections/DigitalChannelsSection";
import { PowerfulFeaturesSection } from "@/components/sections/PowerfulFeaturesSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { ShortsShowcaseSection } from "@/components/sections/ShortsShowcaseSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { BrandCredibility } from "@/components/sections/brand-credibility";
import { ClosingCtaSection } from "@/components/sections/ClosingCtaSection";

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
    powerfulSection,
    videoSection,
    publishedVideos,
  ] = await Promise.all([
    getSiteSection("hero"),
    getSiteSection("powerful_features"),
    getSiteSection("video_showcase"),
    listVideos({ publishedOnly: true }),
  ]);

  return (
    <>
      <HeroSection section={heroSection} />
      <DashboardShowcaseSection />
      <VideoShowcaseSection videos={publishedVideos} section={videoSection} />
      <DigitalChannelsSection />
      <HowItWorksSection />
      <PowerfulFeaturesSection section={powerfulSection} />
      <ShortsShowcaseSection
        videos={publishedVideos.filter(
          (video) =>
            video.category.toLowerCase().includes("short") ||
            video.video_url.toLowerCase().includes("/shorts/")
        ).length > 0
          ? publishedVideos.filter(
              (video) =>
                video.category.toLowerCase().includes("short") ||
                video.video_url.toLowerCase().includes("/shorts/")
            )
          : publishedVideos.slice(4, 10)}
      />
      <FaqSection />
      <ClosingCtaSection />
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
