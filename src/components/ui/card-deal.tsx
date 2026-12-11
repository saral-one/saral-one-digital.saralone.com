"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export interface CardDealItem {
  id: string;
  content: React.ReactNode;
  ariaLabel?: string;
}

export interface CardDealProps {
  items: CardDealItem[];
  header?: React.ReactNode;
  columns?: {
    desktop?: number;
    tablet?: number;
    mobile?: number;
  };
  className?: string;
}

const ease = [0.22, 1, 0.36, 1] as const;

export function CardDeal({
  items,
  header,
  columns = { desktop: 4, tablet: 2, mobile: 1 },
  className = "",
}: CardDealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);
  const [pointer, setPointer] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 40,
    active: false,
  });

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion || isMobile || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
    const y = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100;
    setPointer({ x, y, active: true });
  }

  const gridColsClass =
    columns.desktop === 4
      ? "grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6"
      : columns.desktop === 3
        ? "grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-6"
        : "grid-cols-2 gap-3 sm:gap-5";

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setPointer((p) => ({ ...p, active: false }))}
      style={{ perspective: isMobile || prefersReducedMotion ? undefined : "1100px" }}
      className={`relative rounded-[24px] py-2 ${className}`}
    >
      {/* Subtle pointer-following Midnight Navy radial ambient light */}
      <div
        aria-hidden="true"
        style={{
          background: pointer.active
            ? `radial-gradient(580px circle at ${pointer.x}% ${pointer.y}%, rgba(10, 31, 77, 0.05), transparent 70%)`
            : "radial-gradient(580px circle at 50% 30%, rgba(10, 31, 77, 0.03), transparent 70%)",
        }}
        className="pointer-events-none absolute -inset-4 rounded-[28px] transition-opacity duration-300"
      />

      {header && <div className="relative z-10 mb-6 sm:mb-10">{header}</div>}

      <div className={`relative z-10 grid ${gridColsClass}`}>
        {items.map((item, index) => {
          const initialState = prefersReducedMotion
            ? false
            : isMobile
              ? { opacity: 0, y: 16 }
              : {
                  opacity: 0,
                  y: 22,
                  rotateX: 6,
                  scale: 0.97,
                };

          const targetState = isMobile
            ? { opacity: 1, y: 0 }
            : {
                opacity: 1,
                y: 0,
                rotateX: 0,
                scale: 1,
              };

          return (
            <motion.div
              key={item.id}
              aria-label={item.ariaLabel}
              initial={initialState}
              whileInView={targetState}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.48,
                delay: prefersReducedMotion ? 0 : (index % 4) * 0.06,
                ease,
              }}
              className="h-full"
            >
              {item.content}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
