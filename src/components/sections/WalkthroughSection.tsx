import { Play, MonitorPlay } from "lucide-react";
import { walkthroughContent } from "@/config/content";
import { siteConfig } from "@/config/site";

export function WalkthroughSection() {
  return (
    <section
      id="walkthrough"
      aria-labelledby="walkthrough-heading"
      className="py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="walkthrough-heading"
            className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            {walkthroughContent.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {walkthroughContent.description}
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-[0_18px_40px_-15px_rgba(15,23,42,0.18)]">
          <div className="relative flex aspect-video flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 p-6 text-center sm:p-10">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm">
              <Play className="ml-0.5 h-7 w-7" aria-hidden="true" />
            </div>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-200">
              <MonitorPlay className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{walkthroughContent.placeholderTitle}</span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">
              {walkthroughContent.placeholderSubtitle}
            </p>
            <a
              href={siteConfig.demoBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100"
            >
              Book a Trial
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
