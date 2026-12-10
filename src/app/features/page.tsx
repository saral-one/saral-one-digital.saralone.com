import { buildPageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { DigitalChannelsSection } from "@/components/sections/DigitalChannelsSection";
import { FeatureDeepDives } from "@/components/sections/FeatureDeepDives";
import { DemoCtaSection } from "@/components/sections/DemoCtaSection";

export const metadata = buildPageMetadata({
  title: "Features | Google Business Profile, Social & Local SEO",
  description:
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

export default function FeaturesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Features", path: "/features" },
        ]}
      />
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Features" }]} />
          <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
            Saral Digital Capabilities
          </p>
          <h1 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Everything you need to manage your digital presence in one dashboard
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            From Google Business Profile and social media automation to local
            SEO and website lead capture, Saral Digital brings your everyday
            digital tasks together.
          </p>
        </div>
      </section>

      <DigitalChannelsSection />
      <FeatureDeepDives />
      <DemoCtaSection />
    </>
  );
}
