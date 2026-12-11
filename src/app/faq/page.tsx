import { buildPageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd, FaqPageJsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FaqSection } from "@/components/sections/FaqSection";
import { DemoCtaSection } from "@/components/sections/DemoCtaSection";

export const metadata = buildPageMetadata({
  title: "FAQ | Frequently Asked Questions About Saral Digital",
  description:
    "Find answers to common questions about Saral Digital by Saral One, supported channels, multi-location management, website hosting, and optional add-ons.",
  path: "/faq",
  keywords: [
    "Saral Digital FAQ",
    "Saral One digital presence questions",
    "Google Business Profile software FAQ",
  ],
});

export default function FaqPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ]}
      />
      <FaqPageJsonLd />
      <section className="border-b border-[#E8ECF3] bg-[#F7F9FC] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "FAQ" }]} />
          <p className="text-xs font-semibold uppercase tracking-widest text-[#7D8796]">
            Product Answers
          </p>
          <h1 className="font-heading mt-2 max-w-3xl text-[clamp(1.75rem,4vw,2.5rem)] font-bold tracking-tight text-[#0A1F4D]">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4B5563]">
            Clear, straightforward answers about what Saral Digital supports and
            how to get started.
          </p>
        </div>
      </section>

      <FaqSection />
      <DemoCtaSection />
    </>
  );
}
