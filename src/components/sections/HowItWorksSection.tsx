import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { howItWorksSteps } from "@/config/content";

const stepVisuals: Record<string, { src: string; alt: string }> = {
  "01": {
    src: "/images/steps/creatives/connect-channels.svg",
    alt: "Business channels connected to one central workspace",
  },
  "02": {
    src: "/images/steps/creatives/train-ai.svg",
    alt: "AI assistant learning the business preferences",
  },
  "03": {
    src: "/images/steps/creatives/manage-automate.svg",
    alt: "Social content scheduled with automation",
  },
  "04": {
    src: "/images/steps/creatives/review-activity.svg",
    alt: "Dashboard showing business activity and reviews",
  },
};

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="bg-[#F8FAFD] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7D8796]">
              HOW IT WORKS
            </p>
            <h2
              id="how-it-works-heading"
              className="font-heading mt-2 text-2xl font-bold tracking-tight text-[#0A1F4D] sm:text-3xl lg:text-4xl"
            >
              Four steps to organise your digital presence
            </h2>
          </div>
          <a
            href={siteConfig.demoBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#0A1F4D] hover:text-[#102C68]"
          >
            Book a Demo <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <ol className="relative mt-9 grid gap-6 before:absolute before:bottom-8 before:left-[1.45rem] before:top-7 before:w-px before:bg-gradient-to-b before:from-[#DCE5F4] before:via-[#AFC1E2] before:to-[#DCE5F4] sm:gap-7 lg:mt-12 lg:grid-cols-4 lg:gap-5 lg:before:bottom-auto lg:before:left-[12.5%] lg:before:right-[12.5%] lg:before:top-6 lg:before:h-px lg:before:w-auto lg:before:bg-gradient-to-r">
          {howItWorksSteps.map((step, index) => {
            const visual = stepVisuals[step.stepNumber] ?? stepVisuals["01"];

            return (
              <li
                key={step.stepNumber}
                className="relative flex items-start gap-4 lg:flex-col lg:items-center lg:gap-0"
              >
                <span
                  className="timeline-step-glow relative z-10 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#C8D5EC] bg-white shadow-[0_3px_12px_rgba(10,31,77,0.10)] ring-4 ring-[#F8FAFD]"
                  style={{ animationDelay: `${index * 180}ms` }}
                >
                  <span className="font-heading text-xs font-bold tracking-wide text-[#0A1F4D]">
                    {step.stepNumber}
                  </span>
                </span>

                <div className="min-w-0 flex-1 pb-1 lg:mt-6 lg:w-full lg:max-w-[280px] lg:flex-none lg:pb-0">
                  <div className="rounded-2xl bg-white/75 px-4 py-4 shadow-[0_8px_24px_rgba(10,31,77,0.035)] sm:px-5 sm:py-5 lg:px-4">
                    <div className="flex h-28 items-center justify-center sm:h-32">
                      <Image
                        src={visual.src}
                        alt={visual.alt}
                        width={240}
                        height={150}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <h3 className="font-heading mt-3 text-base font-bold leading-snug text-[#0A1F4D] sm:text-lg">
                      {step.title}
                    </h3>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
