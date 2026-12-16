import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CircleHelp,
  Mail,
  Play,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/ui/BrandLogo";

function BrandSocialIcon({ name }: { name: "facebook" | "instagram" | "linkedin" | "whatsapp" }) {
  if (name === "facebook") {
    return <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true"><path d="M13.4 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.2v3.2H10V21h3.4Z" /></svg>;
  }
  if (name === "instagram") {
    return <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.9" aria-hidden="true"><rect x="3.4" y="3.4" width="17.2" height="17.2" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.6" cy="6.7" r="1" className="fill-current stroke-none" /></svg>;
  }
  if (name === "linkedin") {
    return <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true"><path d="M5.2 8.8H2.1V22h3.1V8.8ZM3.7 2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM22 14.4c0-4-2.1-5.9-4.8-5.9a4.1 4.1 0 0 0-3.7 2v-1.7h-3V22h3.1v-6.5c0-1.7.3-3.3 2.4-3.3s2.1 1.9 2.1 3.4V22h3.1l.8-7.6Z" /></svg>;
  }
  return <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true"><path d="M12 2a9.7 9.7 0 0 0-8.4 14.6L2.3 22l5.6-1.2A9.7 9.7 0 1 0 12 2Zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-3.3.7.7-3.2-.2-.3A8 8 0 1 1 12 19.7Zm4.4-5.9c-.2-.1-1.5-.8-1.8-.9-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.3.2-.4.7-1.2.1-.2 0-.4 0-.5l-.8-1.9c-.2-.5-.5-.4-.7-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.3s1 2.7 1.2 2.9c.1.2 2 3.1 4.8 4.2 1.8.7 2.4.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.1-.3-.2-.6-.3Z" /></svg>;
}

export function ClosingCtaSection() {
  return (
    <section className="relative overflow-hidden border-y border-[#E8ECF3] bg-[radial-gradient(ellipse_at_50%_0%,#E8EEFB_0%,#F7F9FC_54%,#F4F7FC_100%)] px-4 py-16 text-center sm:py-20 lg:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(10,31,77,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(10,31,77,0.035)_1px,transparent_1px)] [background-size:48px_48px]" />
      <div className="relative mx-auto max-w-5xl">
        <div className="flex flex-col items-center">
          <BrandLogo showProductLabel={false} />
          <p className="mt-3 text-sm font-medium text-[#647188]">
            Saral One · Digital tools for growing businesses
          </p>
        </div>

        <h2 className="font-heading mx-auto mt-10 max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight text-[#0A1F4D] sm:text-5xl lg:text-7xl">
          Bring your digital presence together.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#596982] sm:text-lg">
          Manage your business channels, content, reviews, and customer enquiries from one calm workspace.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F1] bg-white px-5 py-3 text-sm font-semibold text-[#0A1F4D] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <Mail className="h-4 w-4 text-[#3158A4]" aria-hidden="true" /> Contact
          </Link>
          <Link href="/videos" className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F1] bg-white px-5 py-3 text-sm font-semibold text-[#0A1F4D] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <Play className="h-4 w-4 text-[#3158A4]" aria-hidden="true" /> Videos
          </Link>
          <Link href="#faq" className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F1] bg-white px-5 py-3 text-sm font-semibold text-[#0A1F4D] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <CircleHelp className="h-4 w-4 text-[#3158A4]" aria-hidden="true" /> FAQ
          </Link>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a href={siteConfig.demoBookingUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#0A1F4D] px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_rgba(10,31,77,0.2)] transition hover:-translate-y-0.5 hover:bg-[#102C68]">
            Book a Demo <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <Link href="/features" className="inline-flex items-center gap-2 rounded-xl border border-[#D8E0EC] bg-white/80 px-7 py-3.5 text-sm font-bold text-[#0A1F4D] transition hover:bg-white">
            Explore Features <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a href="mailto:contact@saralone.com" aria-label="Email Saral One" className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E2E8F1] bg-white text-[#3158A4] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <Mail className="h-5 w-5" aria-hidden="true" />
          </a>
          <a href="https://www.facebook.com/saralone" target="_blank" rel="noopener noreferrer" aria-label="Saral One on Facebook" className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E2E8F1] bg-white text-[#1877F2] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <BrandSocialIcon name="facebook" />
          </a>
          <a href="https://www.instagram.com/saralone/" target="_blank" rel="noopener noreferrer" aria-label="Saral One on Instagram" className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E2E8F1] bg-white text-[#C54493] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <BrandSocialIcon name="instagram" />
          </a>
          <a href="https://www.linkedin.com/company/saral-one/" target="_blank" rel="noopener noreferrer" aria-label="Saral One on LinkedIn" className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E2E8F1] bg-white text-[#0A66C2] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <BrandSocialIcon name="linkedin" />
          </a>
          <a href="https://wa.me/919238951375" target="_blank" rel="noopener noreferrer" aria-label="Contact Saral One on WhatsApp" className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E2E8F1] bg-white text-[#20B878] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <BrandSocialIcon name="whatsapp" />
          </a>
          <span className="mx-1 hidden h-8 w-px bg-[#D8E0EC] sm:block" aria-hidden="true" />
          <span className="inline-flex h-12 items-center gap-2 rounded-full border border-[#E2E8F1] bg-white px-5 text-sm font-semibold text-[#0A1F4D] shadow-sm">
            <span aria-hidden="true">🇮🇳</span> Made in India
          </span>
        </div>
      </div>
    </section>
  );
}
