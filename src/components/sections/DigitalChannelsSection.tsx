import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const channels = [
  {
    id: "google-business-profile",
    label: "Google Business Profile",
    title: "GMB Automation",
    description:
      "Connect a Google profile once, then audit, optimise, reply, post and track rankings - all from one dashboard.",
    image: "/images/gui/google-profile-growth.webp",
    alt: "Google Business Profile automation",
    href: "/features/google-business-profile",
  },
  {
    id: "facebook",
    label: "Facebook",
    title: "Facebook Automation",
    description:
      "Run every Facebook Page from one place - publish, schedule, and answer comments and Messenger without switching tabs.",
    image: "/images/gui/facebook-automation.webp",
    alt: "Facebook automation",
    href: "/features/facebook-management",
  },
  {
    id: "instagram",
    label: "Instagram",
    title: "Instagram Automation",
    description:
      "Schedule Reels and posts, reply to every DM and mention, and track performance side by side with Facebook.",
    image: "/images/gui/instagram-automation.webp",
    alt: "Instagram automation",
    href: "/features/instagram-management",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    title: "WhatsApp API CRM",
    description:
      "Run every client's WhatsApp from one inbox on the official WhatsApp Cloud API. Reply 24/7, broadcast offers, capture every enquiry as a lead and book appointments inside the chat.",
    image: "/images/gui/whatsapp-crm.webp",
    alt: "WhatsApp API CRM",
    href: "/contact",
  },
  {
    id: "ai-voice",
    label: "AI Voice",
    title: "AI Calling",
    description:
      "An AI voice agent that picks up every call, talks to customers in natural language, qualifies leads and books appointments - day and night.",
    image: "/images/gui/ai-calling.webp",
    alt: "AI calling assistant",
    href: "/features/ai-automation",
  },
  {
    id: "ai-search",
    label: "AI Search",
    title: "AEO + GEO Visibility",
    description:
      "Find out whether ChatGPT, Gemini and Perplexity can find and recommend a business - then fix what's stopping them.",
    image: "/images/gui/aeo-geo.webp",
    alt: "AI search and answer engine visibility",
    href: "/features/local-seo",
  },
  {
    id: "wordpress",
    label: "WordPress",
    title: "WordPress Publishing",
    description:
      "Publish and schedule blog posts to your WordPress site from the same composer you use for social and Google.",
    image: "/images/gui/wordpress-automation.webp",
    alt: "WordPress publishing",
    href: "/features/website-management",
  },
] as const;

export function DigitalChannelsSection() {
  return (
    <section
      id="channels"
      aria-labelledby="digital-channels-heading"
      className="bg-[#F7F9FC] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7D8796]">
            SARAL DIGITAL CHANNELS
          </p>
          <h2
            id="digital-channels-heading"
            className="font-heading mt-2 text-2xl font-bold tracking-tight text-[#0A1F4D] sm:text-3xl lg:text-4xl"
          >
            Every channel, one dashboard
          </h2>
          <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
            Every AI channel is fully white-label and billable as its own line item.
          </p>
        </div>

        <div className="mt-8 grid auto-rows-fr grid-cols-2 gap-3 sm:gap-4 md:gap-5 lg:mt-10 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-8">
          {channels.map((channel, index) => (
            <Link
              key={channel.id}
              href={channel.href}
              aria-label={`${channel.label}: ${channel.title}. ${channel.description}`}
              className={`group flex h-full min-w-0 flex-col items-center rounded-2xl border border-transparent bg-[#F7F9FC] p-3 text-center transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A1F4D] sm:rounded-[20px] sm:p-4 md:p-4 lg:rounded-[22px] lg:p-5 ${
                index === channels.length - 1 ? "lg:col-start-2" : ""
              }`}
            >
              <span className="flex h-24 w-full items-center justify-center sm:h-28 md:h-32 lg:h-36">
                <Image
                  src={channel.image}
                  alt={channel.alt}
                  width={480}
                  height={480}
                  className="h-24 w-24 object-contain transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none sm:h-28 sm:w-28 md:h-32 md:w-32 lg:h-36 lg:w-36"
                />
              </span>
              <span className="mt-1.5 text-[8px] font-bold uppercase tracking-[0.11em] text-[#7D8796] sm:mt-2 sm:text-[9px] sm:tracking-[0.14em] lg:text-[10px]">
                {channel.label}
              </span>
              <span className="font-heading mt-1 text-[13px] font-bold leading-snug text-[#111827] transition-colors group-hover:text-[#0A1F4D] sm:mt-1.5 sm:text-sm md:text-base lg:text-lg">
                {channel.title}
              </span>
              <span className="mt-1.5 line-clamp-3 text-[11px] leading-relaxed text-[#4B5563] sm:mt-2 sm:text-xs md:text-[13px] lg:text-sm">
                {channel.description}
              </span>
              <span className="mt-auto inline-flex items-center justify-center gap-1 pt-3 text-[11px] font-semibold text-[#0A1F4D] transition-all duration-300 group-hover:text-[#F47726] group-hover:drop-shadow-[0_0_7px_rgba(244,119,38,0.6)] sm:gap-1.5 sm:pt-4 sm:text-xs md:text-sm">
                Explore
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 sm:h-4 sm:w-4"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
