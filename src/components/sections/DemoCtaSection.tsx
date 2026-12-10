import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { demoCtaContent } from "@/config/content";

export function DemoCtaSection() {
  return (
    <section
      aria-labelledby="demo-cta-heading"
      className="border-t border-slate-200 bg-slate-900 py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2
          id="demo-cta-heading"
          className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl"
        >
          {demoCtaContent.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
          {demoCtaContent.description}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={demoCtaContent.primaryCta.href}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-500 sm:w-auto"
          >
            <span>{demoCtaContent.primaryCta.label}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href={demoCtaContent.secondaryCta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-slate-700 sm:w-auto"
          >
            <span>{demoCtaContent.secondaryCta.label}</span>
            <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
