import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { getFeatureBySlug, listFeatures } from "@/lib/db";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FeatureIllustration } from "@/components/illustrations/FeatureIllustrations";
import { FeatureOverviewSection } from "@/components/sections/FeatureOverviewSection";
import { DemoCtaSection } from "@/components/sections/DemoCtaSection";
import { LinkButton } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

interface FeatureDetailPageProps {
  params: Promise<{ slug: string }>;
}

const redirectHeroAssets: Record<string, string> = {
  "google-business-profile": "/images/redirect-assets/gmb.webp",
  "facebook-management": "/images/redirect-assets/facebook-automation.webp",
  "instagram-management": "/images/redirect-assets/instagram-automation.webp",
  "whatsapp-api-crm": "/images/redirect-assets/whatsapp-crm.webp",
  "ai-calling": "/images/redirect-assets/ai-calling.webp",
  "ai-automation": "/images/redirect-assets/ai-calling.webp",
  "aeo-geo-visibility": "/images/redirect-assets/aeo-geo.webp",
  "local-seo": "/images/redirect-assets/aeo-geo.webp",
  "wordpress-publishing": "/images/redirect-assets/wordpress.webp",
  "website-management": "/images/redirect-assets/wordpress.webp",
};

export async function generateMetadata({
  params,
}: FeatureDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const feature = await getFeatureBySlug(slug);

  if (
    !feature ||
    feature.status !== "published" ||
    !feature.is_verified_capability
  ) {
    return buildPageMetadata({
      title: "Feature Not Found",
      description: "The requested Saral Digital feature could not be found.",
      path: `/features/${slug}`,
    });
  }

  return buildPageMetadata({
    title: `${feature.title} | Saral Digital Features`,
    description: feature.description,
    path: `/features/${feature.slug}`,
  });
}

async function FeatureDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const feature = await getFeatureBySlug(slug);

  if (
    !feature ||
    feature.status !== "published" ||
    !feature.is_verified_capability
  ) {
    notFound();
  }

  const otherFeatures = (await listFeatures({ publishedOnly: true }))
    .filter((f) => f.slug !== feature.slug)
    .slice(0, 4);

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Features", path: "/features" },
          { name: feature.title, path: `/features/${feature.slug}` },
        ]}
      />

      <section className="border-b border-[#E8ECF3] bg-[#F7F9FC] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Features", href: "/features" },
              { label: feature.title },
            ]}
          />

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#7D8796]">
                {feature.category}
              </p>
              <h1 className="font-heading mt-3 text-3xl font-bold tracking-tight text-[#0A1F4D] sm:text-4xl lg:text-5xl">
                {feature.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4B5563] sm:text-lg">
                {feature.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <LinkButton href={siteConfig.demoBookingUrl} external variant="primary" size="lg">
                  <span>Book a Trial</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </LinkButton>
                <LinkButton href="/features" variant="secondary" size="lg">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>All Features</span>
                </LinkButton>
              </div>
            </div>

            <div className="lg:col-span-5">
            {redirectHeroAssets[feature.slug] ? (
              <Image
                src={redirectHeroAssets[feature.slug]}
                alt={`${feature.title} product illustration`}
                width={1024}
                height={1024}
                priority
                className="mx-auto h-auto w-full max-w-[540px] object-contain"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            ) : (
              <div className="rounded-[24px] border border-[#E8ECF3] bg-white p-10 shadow-[0_8px_30px_rgba(15,23,42,0.05)]">
                <FeatureIllustration
                  illustrationKey={feature.illustration_key}
                  accentTheme={feature.accent_theme}
                  title={feature.title}
                />
              </div>
            )}
            </div>
          </div>
        </div>
      </section>

      <FeatureOverviewSection feature={feature} />

      {otherFeatures.length > 0 && (
        <section className="py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-2xl font-bold text-[#0A1F4D]">
              Explore more Saral Digital capabilities
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {otherFeatures.map((item) => (
                <Link
                  key={item.id}
                  href={`/features/${item.slug}`}
                  className="group rounded-[20px] border border-[#E8ECF3] bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.04)] transition-all hover:-translate-y-1 hover:border-[#0A1F4D]/30"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7D8796]">
                    {item.category}
                  </p>
                  <h3 className="font-heading mt-1.5 text-lg font-bold text-[#111827] group-hover:text-[#0A1F4D]">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#4B5563]">
                    {item.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <DemoCtaSection />
    </>
  );
}

export default function FeatureDetailPage({ params }: FeatureDetailPageProps) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <FeatureDetailContent params={params} />
    </Suspense>
  );
}
