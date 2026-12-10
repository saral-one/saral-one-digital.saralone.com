import { ArrowRight, ArrowUpRight } from "lucide-react";
import { demoCtaContent } from "@/config/content";
import { LinkButton } from "@/components/ui/Button";

export function DemoCtaSection() {
  return (
    <section
      aria-labelledby="demo-cta-heading"
      className="border-t border-[#E8ECF3] bg-[#0A1F4D] py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2
          id="demo-cta-heading"
          className="font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl"
        >
          {demoCtaContent.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
          {demoCtaContent.description}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <LinkButton
            href={demoCtaContent.primaryCta.href}
            variant="secondary"
            size="lg"
            className="w-full border-white bg-white text-[#0A1F4D] hover:bg-[#F7F9FC] sm:w-auto"
          >
            <span>{demoCtaContent.primaryCta.label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </LinkButton>
          <LinkButton
            href={demoCtaContent.secondaryCta.href}
            external
            variant="outline"
            size="lg"
            className="w-full border-white/25 bg-white/10 text-white hover:bg-white/20 sm:w-auto"
          >
            <span>{demoCtaContent.secondaryCta.label}</span>
            <ArrowUpRight className="h-4 w-4 text-slate-300" aria-hidden="true" />
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
