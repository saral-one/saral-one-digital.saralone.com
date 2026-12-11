import {
  Check,
  Sparkles,
  CalendarClock,
  MapPin,
  Star,
  Globe,
  QrCode,
  MessageCircle,
  Info,
} from "lucide-react";
import {
  socialAutomationContent,
  localSeoContent,
  websiteLeadContent,
  optionalAddonContent,
} from "@/config/content";

function FeatureList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm text-slate-700 sm:text-base">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function FeatureDeepDives() {
  return (
    <div className="divide-y divide-slate-100">
      {/* Section E: Social Media Automation */}
      <section
        id="social-automation"
        aria-labelledby="social-automation-heading"
        className="py-16 sm:py-20"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="min-w-0 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#7D8796]">
              {socialAutomationContent.eyebrow}
            </p>
            <h2
              id="social-automation-heading"
              className="font-heading mt-2 text-2xl font-bold tracking-tight text-[#0A1F4D] sm:text-3xl"
            >
              {socialAutomationContent.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
              {socialAutomationContent.description}
            </p>
            <FeatureList items={socialAutomationContent.features} />
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-blue-700" aria-hidden="true" />
                    <span className="text-xs font-bold text-slate-900">
                      AI Social Post Assistant
                    </span>
                  </div>
                  <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                    Instagram &amp; Facebook
                  </span>
                </div>
                <div className="mt-4 space-y-3">
                  <div className="rounded-lg border border-slate-100 bg-slate-50 p-3">
                    <p className="text-[11px] font-semibold text-slate-500">
                      Draft Caption
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700">
                      &ldquo;Looking for reliable service near you? Visit our
                      updated website or message us directly to book your
                      appointment.&rdquo;
                    </p>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2.5">
                    <div className="flex items-center gap-2 text-xs text-slate-700">
                      <CalendarClock
                        className="h-4 w-4 text-teal-700"
                        aria-hidden="true"
                      />
                      <span>Scheduled publishing (where supported)</span>
                    </div>
                    <span className="rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                      Ready
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section F: Google Business Profile and Local SEO */}
      <section
        id="local-seo"
        aria-labelledby="local-seo-heading"
        className="bg-slate-50/50 py-16 sm:py-20"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="order-2 min-w-0 lg:order-1 lg:col-span-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-blue-700" aria-hidden="true" />
                  <span className="text-xs font-bold text-slate-900">
                    Local Presence &amp; Review Monitor
                  </span>
                </div>
                <span className="text-[11px] font-medium text-slate-500">
                  GBP + Local SEO
                </span>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
                  <p className="text-[11px] font-semibold text-slate-500">
                    Google Profile Posts
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-900">
                    Updates &amp; announcements
                  </p>
                  <p className="mt-1 text-[11px] text-slate-600">
                    Keep business hours, services, and offers current.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span className="text-[11px] font-semibold text-slate-500">
                      Customer Reviews
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-slate-900">
                    Centralised monitoring
                  </p>
                  <p className="mt-1 text-[11px] text-slate-600">
                    Track and reply to reviews from one workspace.
                  </p>
                </div>
              </div>
              <div className="mt-3 rounded-xl border border-slate-100 bg-slate-50 p-3.5">
                <p className="text-[11px] font-semibold text-slate-700">
                  Local Keyword Tracking &amp; Competitor Analysis
                </p>
                <p className="mt-1 text-[11px] text-slate-600">
                  Monitor local search visibility and nearby competitor profiles
                  without relying on guesswork.
                </p>
              </div>
            </div>
          </div>

          <div className="order-1 min-w-0 lg:order-2 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#7D8796]">
              {localSeoContent.eyebrow}
            </p>
            <h2
              id="local-seo-heading"
              className="font-heading mt-2 text-2xl font-bold tracking-tight text-[#0A1F4D] sm:text-3xl"
            >
              {localSeoContent.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
              {localSeoContent.description}
            </p>
            <FeatureList items={localSeoContent.features} />
          </div>
        </div>
      </section>

      {/* Section G: Website and Lead Capture */}
      <section
        id="website-lead-capture"
        aria-labelledby="website-lead-heading"
        className="py-16 sm:py-20"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="min-w-0 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#7D8796]">
              {websiteLeadContent.eyebrow}
            </p>
            <h2
              id="website-lead-heading"
              className="font-heading mt-2 text-2xl font-bold tracking-tight text-[#0A1F4D] sm:text-3xl"
            >
              {websiteLeadContent.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
              {websiteLeadContent.description}
            </p>
            <FeatureList items={websiteLeadContent.features} />
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                  <Globe className="h-5 w-5 text-blue-700" aria-hidden="true" />
                  <h3 className="mt-3 text-sm font-bold text-slate-900">
                    Business Website &amp; Domain
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Publish a clean business website and connect your own custom
                    domain.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                  <QrCode className="h-5 w-5 text-teal-700" aria-hidden="true" />
                  <h3 className="mt-3 text-sm font-bold text-slate-900">
                    Lead Forms &amp; QR Codes
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Make it simple for walk-in and online customers to submit
                    enquiries.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section H: Optional Add-on */}
      <section
        id="optional-addon"
        aria-labelledby="optional-addon-heading"
        className="bg-slate-50/70 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-amber-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-900">
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  {optionalAddonContent.badge}
                </span>
                <h2
                  id="optional-addon-heading"
                  className="mt-4 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl"
                >
                  {optionalAddonContent.heading}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {optionalAddonContent.description}
                </p>
              </div>
              <div className="shrink-0 rounded-xl border border-slate-200 bg-slate-50 p-4 md:max-w-xs">
                <div className="flex items-start gap-2 text-xs leading-relaxed text-slate-600">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-slate-500"
                    aria-hidden="true"
                  />
                  <span>{optionalAddonContent.note}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
