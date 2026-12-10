import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { FeatureRecord, SiteSectionRecord } from "@/lib/db";
import { FeatureIllustration } from "@/components/illustrations/FeatureIllustrations";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

interface FeatureCatalogueSectionProps {
  features: FeatureRecord[];
  section?: SiteSectionRecord | null;
}

export function FeatureCatalogueSection({
  features,
  section,
}: FeatureCatalogueSectionProps) {
  if (section && !section.is_visible) return null;

  const eyebrow = section?.eyebrow || "PRODUCT CAPABILITIES";
  const heading = section?.heading || "Every channel,";
  const headingHighlight = section?.heading_highlight || "one dashboard";
  const description =
    section?.description ||
    "Manage your business's digital presence through one connected platform.";

  return (
    <section
      id="features"
      aria-labelledby="feature-catalogue-heading"
      className="bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#7D8796]">
            {eyebrow}
          </p>
          <h2
            id="feature-catalogue-heading"
            className="font-heading mt-3 text-3xl font-bold tracking-tight text-[#0A1F4D] sm:text-4xl lg:text-[2.75rem]"
          >
            {heading}{" "}
            <span className="text-[#102C68]">{headingHighlight}</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4B5563] sm:text-lg">
            {description}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <RevealOnScroll key={feature.id} delayMs={(index % 4) * 60}>
              <article className="group flex h-full flex-col justify-between rounded-[20px] border border-[#E8ECF3] bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0A1F4D]/30 hover:shadow-[0_14px_36px_rgba(15,23,42,0.09)]">
                <div>
                  <FeatureIllustration
                    illustrationKey={feature.illustration_key}
                    accentTheme={feature.accent_theme}
                    title={feature.title}
                  />

                  <p className="mt-6 text-[11px] font-semibold uppercase tracking-widest text-[#7D8796]">
                    {feature.category}
                  </p>
                  <h3 className="font-heading mt-1.5 text-xl font-bold leading-snug text-[#111827]">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                    {feature.description}
                  </p>
                </div>

                <div className="mt-6 pt-2">
                  <Link
                    href={`/features/${feature.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A1F4D] transition-colors group-hover:text-[#102C68]"
                  >
                    <span>Explore</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
