import { Suspense } from "react";
import { connection } from "next/server";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { getSeoSetting, listFeatures } from "@/lib/db";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FeatureCatalogueSection } from "@/components/sections/FeatureCatalogueSection";
import { FeatureDeepDives } from "@/components/sections/FeatureDeepDives";
import { DemoCtaSection } from "@/components/sections/DemoCtaSection";

export async function generateMetadata(): Promise<Metadata> {
  await connection();
  const seo = getSeoSetting("features");
  return buildPageMetadata({
    title:
      seo?.meta_title ||
      "Features | Google Business Profile, Social & Local SEO",
    description:
      seo?.meta_description ||
      "Explore Saral Digital features: Google Business Profile management, Instagram and Facebook scheduling, website management, local SEO tracking, and multi-location support.",
    path: "/features",
    keywords: [
      "Saral Digital features",
      "Google Business Profile software",
      "Instagram and Facebook management",
      "Local SEO tracking",
      "multi-location management",
    ],
  });
}

async function FeaturesContent() {
  await connection();
  const publishedFeatures = listFeatures({ publishedOnly: true });
  return <FeatureCatalogueSection features={publishedFeatures} />;
}

export default function FeaturesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Features", path: "/features" },
        ]}
      />
      <section className="border-b border-slate-200 bg-gradient-to-b from-[#fffbf7] to-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Features" }]} />
          <p className="text-xs font-bold uppercase tracking-widest text-orange-600">
            Saral Digital Capabilities
          </p>
          <h1 className="font-editorial mt-2.5 max-w-3xl text-3xl font-bold tracking-tight text-[#0b1426] sm:text-4xl">
            Everything you need to manage your digital presence in{" "}
            <span className="text-orange-500">one dashboard</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            From Google Business Profile and social media automation to local
            SEO and website lead capture, Saral Digital brings your everyday
            digital tasks together.
          </p>
        </div>
      </section>

      <Suspense fallback={<div className="py-16" />}>
        <FeaturesContent />
      </Suspense>
      <FeatureDeepDives />
      <DemoCtaSection />
    </>
  );
}
