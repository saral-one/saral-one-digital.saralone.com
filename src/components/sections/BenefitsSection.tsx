"use client";

import { CheckCircle2 } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { benefitsContent } from "@/config/content";

const ease = [0.22, 1, 0.36, 1] as const;

export function BenefitsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="benefits"
      aria-labelledby="benefits-heading"
      className="relative overflow-hidden border-t border-[#E8ECF3] bg-gradient-to-b from-white via-white to-[#F7F9FC]/80 py-16 sm:py-24"
    >
      {/* Subtle decorative Midnight Navy radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#EEF2FA] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-8 h-64 w-64 rounded-full bg-indigo-50/70 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease }}
            className="lg:col-span-5"
          >
            <h2
              id="benefits-heading"
              className="font-heading text-2xl font-bold tracking-tight text-[#0A1F4D] sm:text-3xl lg:text-[2.2rem] lg:leading-[1.15]"
            >
              Spend less time{" "}
              <span className="relative inline-block text-[#102C68]">
                <span className="relative z-10">
                  managing separate marketing tasks.
                </span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 left-0 right-0 -z-0 h-2.5 rounded-[4px] bg-[#EEF2FA]"
                />
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
              {benefitsContent.description}
            </p>
          </motion.div>

          <div className="lg:col-span-7">
            <ul className="grid gap-4 sm:grid-cols-2">
              {benefitsContent.items.map((benefit, index) => (
                <motion.li
                  key={benefit}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: prefersReducedMotion ? 0 : index * 0.07,
                    ease,
                  }}
                  className="group flex items-start gap-3.5 rounded-[20px] border border-[#E8ECF3] bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0A1F4D]/30 hover:shadow-[0_14px_36px_rgba(15,23,42,0.08)]"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[#EEF2FA] text-[#0A1F4D] transition-colors duration-300 group-hover:bg-[#0A1F4D] group-hover:text-white">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold leading-snug text-[#111827]">
                    {benefit}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
