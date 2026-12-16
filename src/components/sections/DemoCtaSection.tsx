"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { demoCtaContent } from "@/config/content";
import { LinkButton } from "@/components/ui/Button";
import { BlurReveal } from "@/components/ui/blur-reveal";
import { siteConfig } from "@/config/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function DemoCtaSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="demo-cta-heading"
      className="relative overflow-hidden border-t border-[#E8ECF3] bg-gradient-to-br from-[#0A1F4D] via-[#0E2861] to-[#102C68] py-16 text-white sm:py-24"
    >
      {/* Subtle grid & radial ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-72 w-96 -translate-x-1/2 rounded-full bg-blue-400/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div id="demo-cta-heading">
          <BlurReveal
            as="h2"
            className="font-heading text-center text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl"
            speedReveal={1.15}
            speedSegment={0.8}
            delay={0.1}
            inView={true}
            once={true}
          >
            {demoCtaContent.heading}
          </BlurReveal>
        </div>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.15, ease }}
          className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-200"
        >
          {demoCtaContent.description}
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.25, ease }}
          className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row"
        >
          <motion.div
            whileHover={prefersReducedMotion ? undefined : { y: -2 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            className="w-full sm:w-auto"
          >
            <LinkButton
              href={siteConfig.demoBookingUrl}
              external
              variant="secondary"
              size="lg"
              className="w-full border-white bg-white text-[#0A1F4D] shadow-[0_12px_30px_rgba(0,0,0,0.18)] hover:bg-[#F7F9FC] sm:w-auto"
            >
              <span>{demoCtaContent.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
          </motion.div>

          <motion.div
            whileHover={prefersReducedMotion ? undefined : { y: -2 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            className="w-full sm:w-auto"
          >
            <LinkButton
              href={demoCtaContent.secondaryCta.href}
              external
              variant="outline"
              size="lg"
              className="w-full border-white/30 bg-white/10 text-white backdrop-blur-sm hover:border-white/50 hover:bg-white/20 sm:w-auto"
            >
              <span>{demoCtaContent.secondaryCta.label}</span>
              <ArrowUpRight className="h-4 w-4 text-slate-200" aria-hidden="true" />
            </LinkButton>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
