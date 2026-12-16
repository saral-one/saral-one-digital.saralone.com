"use client";

import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { faqItems } from "@/config/content";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { LinkButton } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

export function FaqSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-[#E8ECF3] bg-white py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <div className="lg:sticky lg:top-24">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#7D8796]">
                FAQ
              </p>
              <h2
                id="faq-heading"
                className="font-heading mt-1.5 text-2xl font-bold tracking-tight text-[#0A1F4D] sm:text-3xl"
              >
                Common questions about Saral Digital
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                Straightforward answers about supported channels, multi-location
                workflows, websites, and optional add-ons.
              </p>
              <div className="mt-5">
                <LinkButton href={siteConfig.demoBookingUrl} external variant="primary" size="md">
                  <span>Book a Trial</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </LinkButton>
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-8">
            <FaqAccordion items={faqItems} />
          </div>
        </div>
      </div>
    </section>
  );
}
