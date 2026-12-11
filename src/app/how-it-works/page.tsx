import { buildPageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { DemoCtaSection } from "@/components/sections/DemoCtaSection";

export const metadata = buildPageMetadata({
  title: "How It Works | Four Steps to Organise Your Digital Presence",
  description:
    "See how Saral Digital works in four clear steps: connect your channels, set up content preferences, manage and automate tasks, and review your activity.",
  path: "/how-it-works",
  keywords: [
    "how Saral Digital works",
    "digital presence workflow",
    "business marketing automation steps",
  ],
});

export default function HowItWorksPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "How It Works", path: "/how-it-works" },
        ]}
      />
      <section className="border-b border-[#E8ECF3] bg-[#F7F9FC] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "How It Works" }]} />
          <p className="text-xs font-semibold uppercase tracking-widest text-[#7D8796]">
            Workflow Overview
          </p>
          <h1 className="font-heading mt-2 max-w-3xl text-[clamp(1.75rem,4vw,2.5rem)] font-bold tracking-tight text-[#0A1F4D]">
            How Saral Digital fits into your weekly workflow
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4B5563]">
            Get started quickly by connecting your business channels, setting
            your preferences, and managing daily updates from one workspace.
          </p>
        </div>
      </section>

      <HowItWorksSection />
      <BenefitsSection />
      <DemoCtaSection />
    </>
  );
}
