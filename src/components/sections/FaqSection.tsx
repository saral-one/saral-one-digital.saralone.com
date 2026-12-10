"use client";

import { motion, useReducedMotion } from "motion/react";
import { faqItems } from "@/config/content";
import { FaqAccordion } from "@/components/ui/FaqAccordion";

export function FaqSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-[#E8ECF3] bg-[#F7F9FC] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <h2
            id="faq-heading"
            className="font-heading text-2xl font-bold tracking-tight text-[#0A1F4D] sm:text-3xl"
          >
            Common questions about Saral Digital
          </h2>
        </motion.div>

        <div className="mt-10">
          <FaqAccordion items={faqItems} />
        </div>
      </div>
    </section>
  );
}
