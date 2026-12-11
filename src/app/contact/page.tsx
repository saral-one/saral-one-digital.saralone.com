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
      <section className="py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Book a Demo" }]} />

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#7D8796]">
                Book a Free Demo
              </p>
              <h1 className="font-heading mt-2 text-[clamp(1.75rem,4vw,2.5rem)] font-bold tracking-tight text-[#0A1F4D]">
                See how Saral Digital can fit your business
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
                Share a few details about your business and locations. We will
                walk you through managing Google Business Profile, social
                channels, website, and local SEO from one dashboard.
              </p>

              <ul className="mt-8 space-y-3 text-sm text-[#111827]">
                {[
                  "Walkthrough tailored to your channels and location count",
                  "Clarify plan inclusions for website hosting and domain connection",
                  "Confirm availability and pricing for optional WhatsApp lead messages",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0A1F4D]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-[20px] border border-[#E8ECF3] bg-[#F7F9FC] p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#7D8796]">
                  Existing User?
                </p>
                <p className="mt-1 text-sm text-[#4B5563]">
                  Sign in directly to your Saral Digital workspace.
                </p>
                <a
                  href={siteConfig.loginUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A1F4D] hover:text-[#102C68]"
                >
                  <span>Go to login.saralone.com</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <DemoEnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
