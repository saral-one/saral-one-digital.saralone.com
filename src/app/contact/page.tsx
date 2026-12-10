import { CheckCircle2, ArrowUpRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { DemoEnquiryForm } from "@/components/forms/DemoEnquiryForm";
import { siteConfig } from "@/config/site";

export const metadata = buildPageMetadata({
  title: "Book a Free Demo | Contact Saral Digital",
  description:
    "Request a free demo of Saral Digital by Saral One. Share your business details and number of locations to see how our dashboard fits your workflow.",
  path: "/contact",
  keywords: [
    "Book Saral Digital demo",
    "Saral One contact",
    "digital presence software demo",
  ],
});

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Book a Demo", path: "/contact" },
        ]}
      />
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Book a Demo" }]} />

          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                Book a Free Demo
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                See how Saral Digital can fit your business
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Share a few details about your business and locations. We will
                walk you through managing Google Business Profile, social
                channels, website, and local SEO from one dashboard.
              </p>

              <ul className="mt-8 space-y-3 text-sm text-slate-700">
                {[
                  "Walkthrough tailored to your channels and location count",
                  "Clarify plan inclusions for website hosting and domain connection",
                  "Confirm availability and pricing for optional WhatsApp lead messages",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-teal-700"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Existing User?
                </p>
                <p className="mt-1 text-sm text-slate-700">
                  Sign in directly to your Saral Digital workspace.
                </p>
                <a
                  href={siteConfig.loginUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
                >
                  <span>Go to login.saralone.com</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <DemoEnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
