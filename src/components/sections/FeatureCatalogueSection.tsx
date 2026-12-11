import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { FeatureRecord, SiteSectionRecord } from "@/lib/db";
import { FeatureIllustration } from "@/components/illustrations/FeatureIllustrations";
import { CardDeal, type CardDealItem } from "@/components/ui/card-deal";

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

  const cardItems: CardDealItem[] = features.map((feature) => ({
    id: feature.id,
    ariaLabel: `${feature.title} — ${feature.category}`,
    content: (
      <article className="group flex h-full min-w-0 flex-col justify-between rounded-[16px] border border-[#E8ECF3] bg-white p-3 shadow-[0_8px_30px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0A1F4D]/35 hover:shadow-[0_18px_40px_-12px_rgba(10,31,77,0.14)] sm:rounded-[22px] sm:p-5">
        <div className="min-w-0">
          <div className="rounded-[12px] border border-[#E8ECF3]/80 bg-[#F7F9FC] p-2.5 transition-colors duration-300 group-hover:bg-[#EEF2FA]/50 sm:rounded-[16px] sm:p-4">
            <FeatureIllustration
              illustrationKey={feature.illustration_key}
              accentTheme={feature.accent_theme}
              title={feature.title}
              size="compact"
            />
          </div>

          <div className="mt-2.5 sm:mt-4">
            <span className="inline-block max-w-full truncate rounded-[6px] bg-[#EEF2FA] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#0A1F4D] sm:rounded-[8px] sm:px-2.5 sm:py-1 sm:text-[10px] sm:tracking-widest">
              {feature.category}
            </span>
          </div>

          <h3 className="font-heading mt-2 text-[15px] font-bold leading-snug text-[#111827] transition-colors group-hover:text-[#0A1F4D] sm:mt-3 sm:text-lg">
            {feature.title}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-[12px] leading-[1.45] text-[#4B5563] sm:mt-2 sm:line-clamp-3 sm:text-sm sm:leading-relaxed">
            {feature.description}
          </p>
        </div>

        <div className="mt-3 border-t border-[#E8ECF3]/80 pt-2.5 sm:mt-5 sm:pt-3.5">
          <Link
            href={`/features/${feature.slug}`}
            className="inline-flex items-center gap-1.5 py-0.5 text-xs font-semibold text-[#0A1F4D] transition-colors group-hover:text-[#102C68] sm:text-sm"
          >
            <span>Explore</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 sm:h-4 sm:w-4"
              aria-hidden="true"
            />
          </Link>
        </div>
      </article>
    ),
  }));

  const sectionHeader = (
    <div className="mx-auto max-w-2xl text-center">
      <h2
        id="feature-catalogue-heading"
        className="font-heading text-3xl font-bold tracking-tight text-[#0A1F4D] sm:text-4xl"
      >
        {heading} <span className="text-[#102C68]">{headingHighlight}</span>
      </h2>
      <p className="mt-3.5 text-base leading-relaxed text-[#4B5563] sm:text-lg">
        {description}
      </p>
    </div>
  );

  return (
    <section
      id="features"
      aria-labelledby="feature-catalogue-heading"
      className="bg-white py-12 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <CardDeal
          items={cardItems}
          header={sectionHeader}
          columns={{ desktop: 4, tablet: 2, mobile: 2 }}
        />
      </div>
    </section>
  );
}
