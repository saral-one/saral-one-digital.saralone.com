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
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "FAQ" }]} />
          <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
            Product Answers
          </p>
          <h1 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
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
