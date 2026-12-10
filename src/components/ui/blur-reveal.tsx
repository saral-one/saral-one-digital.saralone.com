"use client";

import React from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";

type ElementTag = "h1" | "h2" | "h3" | "p" | "span" | "div";

export interface BlurRevealProps {
  children: string;
  as?: ElementTag;
  className?: string;
  speedReveal?: number;
  speedSegment?: number;
  delay?: number;
  inView?: boolean;
  once?: boolean;
}

const motionTags: Record<ElementTag, typeof motion.h1> = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  span: motion.span,
  div: motion.div,
};

export function BlurReveal({
  children,
  as = "p",
  className = "",
  speedReveal = 1,
  speedSegment = 0.7,
  delay = 0.2,
  inView = true,
  once = true,
}: BlurRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const Tag = as;
  const MotionTag = motionTags[as];

  if (prefersReducedMotion) {
    return <Tag className={className}>{children}</Tag>;
  }

  const stagger = 0.024 / Math.max(speedReveal, 0.1);
  const duration = 0.42 / Math.max(speedSegment, 0.1);

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const charVariants: Variants = {
    hidden: {
      opacity: 0,
      filter: "blur(10px)",
      y: 6,
    },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: {
        duration,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const words = children.split(/\s+/).filter(Boolean);

  return (
    <MotionTag
      variants={containerVariants}
      initial="hidden"
      {...(inView
        ? { whileInView: "visible", viewport: { once, amount: "some" } }
        : { animate: "visible" })}
      className={className}
    >
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {words.map((word, wordIdx) => (
          <React.Fragment key={`${word}-${wordIdx}`}>
            <span className="inline-block whitespace-nowrap">
              {Array.from(word).map((char, charIdx) => (
                <motion.span
                  key={`${wordIdx}-${charIdx}`}
                  variants={charVariants}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </span>
            {wordIdx < words.length - 1 ? " " : ""}
          </React.Fragment>
        ))}
      </span>
    </MotionTag>
  );
}
