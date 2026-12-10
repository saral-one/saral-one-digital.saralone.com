"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { FaqItem } from "@/config/content";

const ease = [0.22, 1, 0.36, 1] as const;

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openId === item.id;
        const buttonId = `faq-button-${item.id}`;
        const panelId = `faq-panel-${item.id}`;

        return (
          <motion.div
            key={item.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.4,
              delay: prefersReducedMotion ? 0 : index * 0.04,
              ease,
            }}
            className={`overflow-hidden rounded-[20px] border transition-all duration-200 ${
              isOpen
                ? "border-[#0A1F4D]/35 bg-[#F7F9FC] shadow-[0_8px_30px_rgba(15,23,42,0.06)]"
                : "border-[#E8ECF3] bg-white hover:border-[#0A1F4D]/25 hover:shadow-[0_8px_30px_rgba(15,23,42,0.04)]"
            }`}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-base font-semibold text-[#111827] transition-colors hover:text-[#0A1F4D] sm:px-6"
              >
                <span>{item.question}</span>

                {/* Animated Plus / Minus Indicator */}
                <span
                  aria-hidden="true"
                  className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                    isOpen
                      ? "border-[#0A1F4D] bg-[#0A1F4D] text-white"
                      : "border-[#E8ECF3] bg-[#F7F9FC] text-[#0A1F4D]"
                  }`}
                >
                  <span className="h-0.5 w-3.5 rounded-full bg-current" />
                  <span
                    className={`absolute h-3.5 w-0.5 rounded-full bg-current transition-transform duration-200 ${
                      isOpen ? "rotate-90 scale-y-0" : "rotate-0 scale-y-100"
                    }`}
                  />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1, height: "auto" }
                      : { opacity: 0, height: 0 }
                  }
                  animate={{ opacity: 1, height: "auto" }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0, height: 0 }
                      : { opacity: 0, height: 0 }
                  }
                  transition={{ duration: 0.26, ease }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5 text-sm leading-relaxed text-[#4B5563] sm:px-6 sm:text-base">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
