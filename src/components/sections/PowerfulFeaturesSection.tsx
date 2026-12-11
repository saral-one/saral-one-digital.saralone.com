import Link from "next/link";
import {
  MessageCircle,
  ArrowRight,
  Check,
  QrCode,
} from "lucide-react";
import type { SiteSectionRecord } from "@/lib/db";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

interface PowerfulFeaturesSectionProps {
  section?: SiteSectionRecord | null;
}

export function PowerfulFeaturesSection({
  section,
}: PowerfulFeaturesSectionProps) {
  if (section && !section.is_visible) return null;

  const heading = section?.heading || "Everything you need to manage";
  const headingHighlight =
    section?.heading_highlight || "your digital presence";
  const description =
    section?.description ||
    "Designed to replace disconnected marketing tools with one calm, structured workspace.";

  return (
    <section
      aria-labelledby="powerful-features-heading"
      className="border-t border-[#E8ECF3] bg-[#F7F9FC] py-12 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="powerful-features-heading"
            className="font-heading text-2xl font-bold tracking-tight text-[#0A1F4D] sm:text-3xl lg:text-4xl"
          >
            {heading}{" "}
            <span className="text-[#102C68]">{headingHighlight}</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:mt-4 sm:text-base">
            {description}
          </p>
        </div>

        {/* 2-col compact mobile grid -> 12-col asymmetric bento on lg+ */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-5 lg:mt-14 lg:grid-cols-12 lg:gap-6">
          <RevealOnScroll className="min-w-0 lg:col-span-7">
            <div className="flex h-full min-w-0 flex-col justify-between rounded-[16px] border border-[#E8ECF3] bg-white p-3.5 shadow-[0_8px_30px_rgba(15,23,42,0.05)] sm:rounded-[20px] sm:p-5 lg:p-7">
              <div>
                <h3 className="font-heading text-[15px] font-bold leading-snug text-[#111827] sm:text-xl lg:text-2xl">
                  Plan, create and manage social content with AI
                </h3>
                <p className="mt-1.5 line-clamp-3 text-[12px] leading-[1.45] text-[#4B5563] sm:mt-2.5 sm:line-clamp-none sm:text-sm sm:leading-relaxed lg:max-w-xl">
                  Draft posts for Instagram and Facebook, plan your weekly
                  calendar, automate publishing where supported, and handle
                  comments and messages from one inbox.
                </p>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-1.5 sm:mt-6 sm:grid-cols-3 sm:gap-3">
                {[
                  "AI post assistance",
                  "Scheduled publishing",
                  "Unified comments & DMs",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-1.5 rounded-[10px] border border-[#E8ECF3] bg-[#F7F9FC] px-2 py-1.5 text-[11px] font-semibold text-[#111827] sm:gap-2 sm:rounded-[12px] sm:px-3 sm:py-2.5 sm:text-xs"
                  >
                    <Check
                      className="h-3 w-3 shrink-0 text-[#0A1F4D] sm:h-3.5 sm:w-3.5"
                      aria-hidden="true"
                    />
                    <span className="truncate sm:whitespace-normal">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={80} className="min-w-0 lg:col-span-5">
            <div className="flex h-full min-w-0 flex-col justify-between rounded-[16px] border border-[#E8ECF3] bg-white p-3.5 shadow-[0_8px_30px_rgba(15,23,42,0.05)] sm:rounded-[20px] sm:p-5 lg:p-7">
              <div>
                <h3 className="font-heading text-[15px] font-bold leading-snug text-[#111827] sm:text-xl lg:text-2xl">
                  Build a stronger local presence
                </h3>
                <p className="mt-1.5 line-clamp-3 text-[12px] leading-[1.45] text-[#4B5563] sm:mt-2.5 sm:line-clamp-none sm:text-sm sm:leading-relaxed">
                  Publish Google profile posts, monitor reviews, track local
                  keywords, and benchmark nearby competitors.
                </p>
              </div>
              <div className="mt-3 flex flex-col justify-between gap-1.5 rounded-[10px] border border-[#E8ECF3] bg-[#F7F9FC] px-2.5 py-2 text-[11px] font-semibold text-[#111827] sm:mt-6 sm:flex-row sm:items-center sm:rounded-[14px] sm:px-4 sm:py-3 sm:text-xs">
                <span className="line-clamp-1 sm:line-clamp-none">
                  Local keyword &amp; competitor tracking
                </span>
                <Link
                  href="/features/local-seo"
                  className="inline-flex shrink-0 items-center gap-1 text-[#0A1F4D] hover:text-[#102C68]"
                >
                  <span>Details</span>
                  <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={120} className="min-w-0 lg:col-span-5">
            <div className="flex h-full min-w-0 flex-col justify-between rounded-[16px] border border-[#E8ECF3] bg-white p-3.5 shadow-[0_8px_30px_rgba(15,23,42,0.05)] sm:rounded-[20px] sm:p-5 lg:p-7">
              <div>
                <h3 className="font-heading text-[15px] font-bold leading-snug text-[#111827] sm:text-xl lg:text-2xl">
                  Easier ways for customers to reach you
                </h3>
                <p className="mt-1.5 line-clamp-3 text-[12px] leading-[1.45] text-[#4B5563] sm:mt-2.5 sm:line-clamp-none sm:text-sm sm:leading-relaxed">
                  Create your business website, connect your own domain, and
                  collect enquiries with lead forms and QR codes.
                </p>
              </div>
              <div className="mt-3 flex items-start gap-2 rounded-[10px] border border-[#E8ECF3] bg-[#F7F9FC] p-2.5 sm:mt-6 sm:items-center sm:gap-3 sm:rounded-[14px] sm:p-3.5">
                <QrCode className="h-5 w-5 shrink-0 text-[#0A1F4D] sm:h-7 sm:w-7" aria-hidden="true" />
                <p className="line-clamp-2 text-[11px] text-[#4B5563] sm:line-clamp-none sm:text-xs">
                  Hosting and website management included where supported in your
                  selected plan.
                </p>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={180} className="min-w-0 lg:col-span-7">
            <div className="flex h-full min-w-0 flex-col justify-between rounded-[16px] border border-[#0A1F4D] bg-[#0A1F4D] p-3.5 text-white shadow-[0_8px_30px_rgba(15,23,42,0.08)] sm:rounded-[20px] sm:p-5 lg:p-7">
              <div className="grid grid-cols-1 gap-3 sm:gap-5 lg:grid-cols-2 lg:gap-6">
                <div>
                  <h3 className="font-heading text-[15px] font-bold leading-snug text-white sm:text-xl lg:text-2xl">
                    Manage multiple branches with less effort
                  </h3>
                  <p className="mt-1.5 line-clamp-3 text-[12px] leading-[1.45] text-slate-300 sm:mt-2.5 sm:line-clamp-none sm:text-sm sm:leading-relaxed">
                    Keep profiles, posts, and customer reviews organised across
                    all your business locations from one place.
                  </p>
                </div>

                <div className="flex flex-col justify-between rounded-[12px] border border-white/15 bg-white/5 p-3 sm:rounded-[16px] sm:p-4">
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-[6px] bg-white/15 px-2 py-0.5 text-[10px] font-semibold text-white sm:gap-1.5 sm:rounded-[8px] sm:px-2.5 sm:text-[11px]">
                      <MessageCircle className="h-2.5 w-2.5 sm:h-3 sm:w-3" aria-hidden="true" />
                      Optional Paid Add-on
                    </span>
                    <p className="mt-2 text-xs font-bold text-white sm:mt-2.5 sm:text-sm">
                      Add WhatsApp messages for new leads
                    </p>
                    <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-slate-300 sm:line-clamp-none sm:text-xs">
                      Available as an optional paid add-on, subject to actual
                      product and pricing confirmation.
                    </p>
                  </div>
                  <Link
                    href="/contact"
                    className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold text-white underline-offset-4 hover:underline sm:mt-4 sm:text-xs"
                  >
                    <span>Confirm availability</span>
                    <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
