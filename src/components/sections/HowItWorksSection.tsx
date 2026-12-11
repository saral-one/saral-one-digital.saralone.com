import { howItWorksSteps } from "@/config/content";
import { NotchedProjectCard } from "@/components/ui/notched-project-card";

const stepVisuals: Record<
  string,
  { imageSrc: string; imageAlt: string; href: string; tags: string[] }
> = {
  "01": {
    imageSrc: "/images/steps/step-01-connect.svg",
    imageAlt:
      "Saral Digital workspace showing connected Google Business Profile, Instagram, Facebook, and website channels",
    href: "/features/google-business-profile",
    tags: ["Step 01", "Channels"],
  },
  "02": {
    imageSrc: "/images/steps/step-02-preferences.svg",
    imageAlt:
      "Saral Digital preferences panel for configuring business details, locations, and AI content tone",
    href: "/features/ai-content-assistant",
    tags: ["Step 02", "Preferences"],
  },
  "03": {
    imageSrc: "/images/steps/step-03-automate.svg",
    imageAlt:
      "Saral Digital content calendar and automated scheduling board across supported channels",
    href: "/features/ai-automation",
    tags: ["Step 03", "Automation"],
  },
  "04": {
    imageSrc: "/images/steps/step-04-review.svg",
    imageAlt:
      "Saral Digital activity overview tracking scheduled posts, local keywords, and incoming customer enquiries",
    href: "/features/local-seo",
    tags: ["Step 04", "Activity"],
  },
};

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="border-t border-[#E8ECF3] bg-[#F7F9FC] py-12 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="how-it-works-heading"
            className="font-heading text-2xl font-bold tracking-tight text-[#0A1F4D] sm:text-3xl"
          >
            Four steps to organise your digital presence
          </h2>
        </div>

        <ol className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-6 lg:grid-cols-4 lg:gap-7">
          {howItWorksSteps.map((step) => {
            const meta = stepVisuals[step.stepNumber] || {
              imageSrc: "/images/steps/step-01-connect.svg",
              imageAlt: step.title,
              href: "/features",
              tags: [`Step ${step.stepNumber}`],
            };

            return (
              <li key={step.stepNumber} className="h-full">
                <NotchedProjectCard
                  title={step.title}
                  description={step.description}
                  imageSrc={meta.imageSrc}
                  imageAlt={meta.imageAlt}
                  href={meta.href}
                  tags={meta.tags}
                  surfaceColor="#F7F9FC"
                />
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
