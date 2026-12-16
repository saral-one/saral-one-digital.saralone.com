import Link from "next/link";
import { ArrowRight, Building2, Target, Users } from "lucide-react";
import type { FeatureRecord } from "@/lib/db";

type OverviewCopy = {
  problems: [string, string];
  audiences: string[];
  industries: string[];
};

const overviewBySlug: Record<string, OverviewCopy> = {
  "google-business-profile": {
    problems: [
      "Profile updates and posts are easy to leave outdated.",
      "Reviews and local visibility are hard to monitor across locations.",
    ],
    audiences: ["Local business owners", "Marketing teams", "Digital agencies"],
    industries: ["Retail & hospitality", "Clinics & professional services"],
  },
  "facebook-management": {
    problems: [
      "Publishing consistently across Facebook Pages takes time.",
      "Comments and Messenger conversations can be missed between Pages.",
    ],
    audiences: ["Local business owners", "Social media managers", "Digital agencies"],
    industries: ["Retail & hospitality", "Education & coaching"],
  },
  "instagram-management": {
    problems: [
      "Planning posts and Reels across a busy week is difficult.",
      "DMs, comments, and mentions can get scattered across accounts.",
    ],
    audiences: ["Creators & social teams", "Local business owners", "Digital agencies"],
    industries: ["Retail & lifestyle", "Food, beauty & hospitality"],
  },
  "ai-automation": {
    problems: [
      "Incoming calls may arrive when a team is busy or unavailable.",
      "Qualifying enquiries and arranging follow-ups takes repeated manual work.",
    ],
    audiences: ["Service businesses", "Sales teams", "Digital agencies"],
    industries: ["Clinics & wellness", "Real estate & local services"],
  },
  "local-seo": {
    problems: [
      "It can be difficult to see how a business appears in local and AI search.",
      "Search visibility signals and improvement tasks are spread across tools.",
    ],
    audiences: ["Local business owners", "SEO consultants", "Digital agencies"],
    industries: ["Location-based services", "Retail & hospitality"],
  },
  "website-management": {
    problems: [
      "Website and blog updates can be disconnected from the content workflow.",
      "Preparing and scheduling posts across channels creates extra steps.",
    ],
    audiences: ["Business owners", "Content teams", "Digital agencies"],
    industries: ["Professional services", "Retail & hospitality"],
  },
};

export function FeatureOverviewSection({ feature }: { feature: FeatureRecord }) {
  const copy = overviewBySlug[feature.slug] ?? {
    problems: [
      `Managing ${feature.title.toLowerCase()} can involve too many separate steps.`,
      "Keeping work and updates in one place helps teams stay organised.",
    ] as [string, string],
    audiences: ["Business owners", "Marketing teams", "Digital agencies"],
    industries: ["Local businesses", "Professional services"],
  };

  return (
    <>
      <section className="bg-[linear-gradient(180deg,#EAF1FC_0%,#F7F9FC_72%,#FFFFFF_100%)] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="relative flex min-h-[350px] flex-col justify-between overflow-hidden rounded-[26px] border-t-4 border-[#2878F0] bg-[#0A1F4D] p-7 text-white shadow-[0_18px_40px_rgba(10,31,77,0.18)] sm:p-9 lg:col-span-5 lg:p-10">
            <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#2878F0]/20 blur-3xl" />
            <div className="relative">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#8FC0FF]">
                <Target className="h-7 w-7" aria-hidden="true" />
              </span>
              <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#72AEFF]">OVERVIEW</p>
              <h2 className="font-heading mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                What is {feature.title}?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                {feature.description}
              </p>
            </div>
            <Link href="/features" className="relative mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15">
              Part of Saral Digital <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-5 lg:col-span-7">
            <section className="rounded-[26px] border border-[#E6EBF3] bg-white p-6 shadow-[0_10px_28px_rgba(10,31,77,0.055)] sm:p-8">
              <h3 className="font-heading flex items-center gap-3 text-xl font-bold text-[#0A1F4D]">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E7F0FF] text-[#2878F0]"><Target className="h-5 w-5" aria-hidden="true" /></span>
                What problems does it solve?
              </h3>
              <ol className="mt-6 space-y-4">
                {copy.problems.map((problem, index) => (
                  <li key={problem} className="flex items-start gap-3 text-sm leading-relaxed text-[#52617A] sm:text-base">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#2878F0] text-xs font-bold text-white">{index + 1}</span>
                    <span>{problem}</span>
                  </li>
                ))}
              </ol>
            </section>

            <div className="grid gap-5 sm:grid-cols-2">
              <section className="rounded-[26px] border border-[#E6EBF3] bg-white p-6 shadow-[0_10px_28px_rgba(10,31,77,0.045)]">
                <h3 className="font-heading flex items-center gap-3 text-lg font-bold text-[#0A1F4D]">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E7F0FF] text-[#2878F0]"><Users className="h-5 w-5" aria-hidden="true" /></span>
                  Who is it for?
                </h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {copy.audiences.map((item) => <span key={item} className="rounded-full bg-[#EAF0FF] px-3.5 py-2 text-sm font-medium text-[#3158A4]">{item}</span>)}
                </div>
              </section>
              <section className="rounded-[26px] border border-[#E6EBF3] bg-white p-6 shadow-[0_10px_28px_rgba(10,31,77,0.045)]">
                <h3 className="font-heading flex items-center gap-3 text-lg font-bold text-[#0A1F4D]">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F1EAFE] text-[#8A51E8]"><Building2 className="h-5 w-5" aria-hidden="true" /></span>
                  Which industries use it?
                </h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {copy.industries.map((item) => <span key={item} className="rounded-full border border-[#E2E8F1] bg-[#F9FAFC] px-3.5 py-2 text-sm text-[#52617A]">{item}</span>)}
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F9FC] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-[#0A1F4D] sm:text-3xl">
            What can {feature.title} do?
          </h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {feature.highlights.map((highlight, index) => (
              <article key={highlight} className="flex items-start gap-4 rounded-2xl border border-[#E6EBF3] bg-white p-5 shadow-[0_6px_20px_rgba(10,31,77,0.035)] sm:p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0A1F4D] text-sm font-bold text-white">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="font-heading pt-2 text-base font-semibold leading-snug text-[#172746]">{highlight}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
