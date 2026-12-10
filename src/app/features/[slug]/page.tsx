import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { getFeatureBySlug, listFeatures } from "@/lib/db";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FeatureIllustration } from "@/components/illustrations/FeatureIllustrations";
import { DemoCtaSection } from "@/components/sections/DemoCtaSection";

interface FeatureDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: FeatureDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const feature = getFeatureBySlug(slug);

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
  const feature = getFeatureBySlug(slug);

  if (
    !feature ||
    feature.status !== "published" ||
    !feature.is_verified_capability
  ) {
    notFound();
  }

  const otherFeatures = listFeatures({ publishedOnly: true })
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

      <section className="border-b border-slate-200 bg-gradient-to-b from-[#fffbf7] to-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Features", href: "/features" },
              { label: feature.title },
            ]}
          />

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-widest text-orange-600">
                {feature.category}
              </p>
              <h1 className="font-editorial mt-3 text-3xl font-bold tracking-tight text-[#0b1426] sm:text-4xl lg:text-5xl">
                {feature.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                {feature.description}
              </p>

              <ul className="mt-8 space-y-3">
                {feature.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3 text-sm text-slate-700 sm:text-base"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-teal-700"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-600"
                >
                  <span>Book a Free Demo</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/features"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>All Features</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">
                <FeatureIllustration
                  illustrationKey={feature.illustration_key}
                  accentTheme={feature.accent_theme}
                  title={feature.title}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {otherFeatures.length > 0 && (
        <section className="py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-editorial text-2xl font-bold text-[#0b1426]">
              Explore more Saral Digital capabilities
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {otherFeatures.map((item) => (
                <Link
                  key={item.id}
                  href={`/features/${item.slug}`}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-1 hover:border-orange-200 hover:shadow-md"
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-orange-600">
                    {item.category}
                  </p>
                  <h3 className="font-editorial mt-1.5 text-lg font-bold text-[#0b1426] group-hover:text-orange-600">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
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
