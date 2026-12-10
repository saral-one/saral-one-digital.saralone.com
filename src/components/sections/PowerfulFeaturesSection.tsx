import Link from "next/link";
import {
  Sparkles,
  MapPin,
  Globe,
  Building2,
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

  const eyebrow = section?.eyebrow || "BUILT FOR MODERN TEAMS";
  const heading = section?.heading || "Everything you need to manage";
  const headingHighlight =
    section?.heading_highlight || "your digital presence";
  const description =
    section?.description ||
    "Designed to replace disconnected marketing tools with one calm, structured workspace.";

  return (
    <section
      aria-labelledby="powerful-features-heading"
      className="border-t border-slate-200/70 bg-gradient-to-b from-slate-50 to-[#fffbf7] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-orange-600">
            {eyebrow}
          </p>
          <h2
            id="powerful-features-heading"
            className="font-editorial mt-3 text-3xl font-bold tracking-tight text-[#0b1426] sm:text-4xl"
          >
            {heading}{" "}
            <span className="text-orange-500">{headingHighlight}</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            {description}
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          {/* Card 1: Wide AI Social Card */}
          <RevealOnScroll className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-purple-200/70 bg-gradient-to-br from-white via-purple-50/40 to-orange-50/40 p-7 shadow-sm transition-shadow hover:shadow-md">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3 py-1 text-xs font-bold text-purple-800">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  AI Content &amp; Scheduling
                </span>
                <h3 className="font-editorial mt-4 text-2xl font-bold text-[#0b1426]">
                  Plan, create and manage social content with AI
                </h3>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-600">
                  Draft posts for Instagram and Facebook, plan your weekly
                  calendar, automate publishing where supported, and handle
                  comments and messages from one inbox.
                </p>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  "AI post assistance",
                  "Scheduled publishing",
                  "Unified comments & DMs",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-xl border border-white bg-white/90 px-3 py-2.5 text-xs font-semibold text-slate-800 shadow-sm"
                  >
                    <Check
                      className="h-3.5 w-3.5 shrink-0 text-purple-700"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>

          {/* Card 2: GBP & Local SEO */}
          <RevealOnScroll delayMs={80} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-blue-200/70 bg-gradient-to-br from-white via-blue-50/50 to-sky-50/40 p-7 shadow-sm transition-shadow hover:shadow-md">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-800">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  Local SEO &amp; GBP
                </span>
                <h3 className="font-editorial mt-4 text-2xl font-bold text-[#0b1426]">
                  Build a stronger local presence
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  Publish Google profile posts, monitor reviews, track local
                  keywords, and benchmark nearby competitors.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between rounded-2xl border border-blue-100 bg-white/90 px-4 py-3 text-xs font-semibold text-slate-700">
                <span>Local keyword &amp; competitor tracking</span>
                <Link
                  href="/features/local-seo"
                  className="inline-flex items-center gap-1 text-blue-700 hover:text-orange-600"
                >
                  <span>Details</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </RevealOnScroll>

          {/* Card 3: Website & Lead Capture */}
          <RevealOnScroll delayMs={120} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-teal-200/70 bg-gradient-to-br from-white via-teal-50/40 to-emerald-50/30 p-7 shadow-sm transition-shadow hover:shadow-md">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-100 px-3 py-1 text-xs font-bold text-teal-800">
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                  Website &amp; Lead Capture
                </span>
                <h3 className="font-editorial mt-4 text-2xl font-bold text-[#0b1426]">
                  Easier ways for customers to reach you
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  Create your business website, connect your own domain, and
                  collect enquiries with lead forms and QR codes.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-3 rounded-2xl border border-teal-100 bg-white/90 p-3.5">
                <QrCode className="h-7 w-7 shrink-0 text-teal-700" aria-hidden="true" />
                <p className="text-xs text-slate-600">
                  Hosting and website management included where supported in your
                  selected plan.
                </p>
              </div>
            </div>
          </RevealOnScroll>

          {/* Card 4: Multi-Location + Optional WhatsApp Add-on */}
          <RevealOnScroll delayMs={180} className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-[#0b1426] p-7 text-white shadow-lg">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-orange-300">
                    <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Multi-location Ready
                  </span>
                  <h3 className="font-editorial mt-4 text-2xl font-bold text-white">
                    Manage multiple branches with less effort
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    Keep profiles, posts, and customer reviews organised across
                    all your business locations from one place.
                  </p>
                </div>

                <div className="flex flex-col justify-between rounded-2xl border border-amber-400/30 bg-white/5 p-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-bold text-amber-300">
                      <MessageCircle className="h-3 w-3" aria-hidden="true" />
                      Optional Paid Add-on
                    </span>
                    <p className="mt-2.5 text-sm font-bold text-white">
                      Add WhatsApp messages for new leads
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      Available as an optional paid add-on, subject to actual
                      product and pricing confirmation.
                    </p>
                  </div>
                  <Link
                    href="/contact"
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-orange-400 hover:text-orange-300"
                  >
                    <span>Confirm add-on availability</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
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
