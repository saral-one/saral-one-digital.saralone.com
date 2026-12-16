import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { FeatureRecord, SiteSectionRecord } from "@/lib/db";
import { FeatureIllustration } from "@/components/illustrations/FeatureIllustrations";

interface FeatureCatalogueSectionProps {
  features: FeatureRecord[];
  section?: SiteSectionRecord | null;
}

export function FeatureCatalogueSection({
  features,
  section,
}: FeatureCatalogueSectionProps) {
  if (section && !section.is_visible) return null;

  const heading = section?.heading || "Every channel,";
  const headingHighlight = section?.heading_highlight || "one dashboard";
  const description =
    section?.description ||
    "Manage your business's digital presence through one connected platform.";

  return (
    <section
      id="features"
      aria-labelledby="feature-catalogue-heading"
      className="bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7D8796]">
              PRODUCT CAPABILITIES
            </p>
            <h2
              id="feature-catalogue-heading"
              className="font-heading mt-2 text-2xl font-bold tracking-tight text-[#0A1F4D] sm:text-3xl lg:text-4xl"
            >
              {heading} <span className="text-[#102C68]">{headingHighlight}</span>
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
              {description}
            </p>
          </div>
          <Link
            href="/features"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#0A1F4D] hover:text-[#102C68]"
          >
            View all features
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {features.length > 0 && (
          <div className="mt-8 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-12">
            {features.map((feature) => (
              <article key={feature.id} className="group min-w-0">
                <Link
                  href={`/features/${feature.slug}`}
                  aria-label={`${feature.title} — ${feature.category}`}
                  className="block h-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A1F4D]"
                >
                  <div className="flex h-36 items-center justify-center sm:h-40">
                    <FeatureIllustration
                      illustrationKey={feature.illustration_key}
                      accentTheme={feature.accent_theme}
                      title={feature.title}
                      size="compact"
                    />
                  </div>
                  <h3 className="font-heading mt-3 text-center text-base font-bold leading-snug text-[#111827] transition-colors group-hover:text-[#0A1F4D] sm:text-lg">
                    {feature.title}
                  </h3>
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
