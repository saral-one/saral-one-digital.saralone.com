"use client";

import { useEffect, useRef, useState } from "react";

export interface CardDealItem {
  id: string;
  content: React.ReactNode;
  ariaLabel?: string;
}

export interface CardDealProps {
  items: CardDealItem[];
  header?: React.ReactNode;
  tint?: string;
  tintInk?: string;
  columns?: {
    desktop?: number;
    tablet?: number;
    mobile?: number;
  };
  aspect?: string;
  /** Scroll runway in pixels after sticky lock before releasing */
  length?: number;
  radius?: number;
  /** Sticky top offset in pixels (accounts for fixed/sticky site header) */
  headroom?: number;
  className?: string;
}

const START = 0.06; // Phase 1 buffer after sticky lock before Card 1 moves
const END = 0.90;   // Phase 3 completion threshold; final 10% holds settled grid
const FLIGHT = 0.28; // Each card's flight duration within [0, 1] animation window

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

/** Smooth 3-point quadratic Bezier interpolation (from -> via -> to = 0) */
function quadArc(from: number, via: number, to: number, t: number) {
  const inv = 1 - t;
  return inv * inv * from + 2 * inv * t * via + t * t * to;
}

export function CardDeal({
  items,
  header,
  tint = "#0A1F4D",
  tintInk = "#FFFFFF",
  columns = { desktop: 4, tablet: 2, mobile: 1 },
  aspect = "auto",
  length = 1400,
  radius = 20,
  headroom = 68,
  className = "",
}: CardDealProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const paneRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Desktop sticky progress [0, 1]
  const [stickyProgress, setStickyProgress] = useState(0);
  // Tablet / Mobile per-card progress [0, 1] (prevents multi-row tall grids from clipping in sticky pane)
  const [rowProgress, setRowProgress] = useState<number[]>(() =>
    items.map(() => 0)
  );
  const [paneHeight, setPaneHeight] = useState(640);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [viewportMode, setViewportMode] = useState<"desktop" | "tablet" | "mobile">(
    "desktop"
  );
  const [pointer, setPointer] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 40,
    active: false,
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(mq.matches);
    updateMotion();
    mq.addEventListener("change", updateMotion);

    const layout = () => {
      const w = window.innerWidth;
      if (w < 640) {
        setViewportMode("mobile");
      } else if (w < 1024) {
        setViewportMode("tablet");
      } else {
        setViewportMode("desktop");
      }
      if (paneRef.current) {
        setPaneHeight(paneRef.current.clientHeight);
      }
    };
    layout();

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && paneRef.current) {
      resizeObserver = new ResizeObserver(() => {
        layout();
      });
      resizeObserver.observe(paneRef.current);
    }

    window.addEventListener("resize", layout, { passive: true });
    return () => {
      mq.removeEventListener("change", updateMotion);
      window.removeEventListener("resize", layout);
      resizeObserver?.disconnect();
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const pane = paneRef.current;
    if (!section || !pane) return;

    if (reducedMotion) {
      const id = requestAnimationFrame(() => {
        setStickyProgress(1);
        setRowProgress(items.map(() => 1));
      });
      return () => cancelAnimationFrame(id);
    }

    let rafId = 0;
    let inView = false;

    const compute = () => {
      rafId = 0;
      const w = window.innerWidth;
      const vh = window.innerHeight;

      // On Tablet (< 1024px, 2 cols x 4 rows) and Mobile (< 640px, 1 col x 8 rows),
      // rows stack taller than 100vh, so each card deals sequentially as its own row
      // enters the visible viewport (after the section header is visible).
      if (w < 1024) {
        const sectionRect = section.getBoundingClientRect();
        if (sectionRect.top > vh * 0.72) {
          setRowProgress(items.map(() => 0));
          return;
        }
        const next = items.map((_, idx) => {
          const el = cardRefs.current[idx];
          if (!el) return 0;
          const r = el.getBoundingClientRect();
          const startY = vh * 0.90;
          const endY = vh * 0.52;
          return clamp((startY - r.top) / Math.max(startY - endY, 1), 0, 1);
        });
        setRowProgress(next);
        return;
      }

      // Desktop (>= 1024px, 4 cols x 2 rows) 3-Phase Sticky Synchronization:
      // Phase 1 (Entry): rect.top > headroom -> P = 0 (no premature animation)
      // Phase 2 & 3 (Sticky Travel): rect.top <= headroom -> P = (headroom - rect.top) / stickyTravel
      const rect = section.getBoundingClientRect();
      const currentPaneHeight = pane.clientHeight || paneHeight;
      const stickyTravel = Math.max(rect.height - currentPaneHeight - headroom, 1);
      const scrolledInSticky = headroom - rect.top;
      const rawP = clamp(scrolledInSticky / stickyTravel, 0, 1);
      setStickyProgress(rawP);
    };

    const scheduleCompute = () => {
      if (!inView || rafId !== 0) return;
      rafId = requestAnimationFrame(compute);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          inView = entry.isIntersecting;
          if (inView) {
            scheduleCompute();
          }
        }
      },
      { rootMargin: "100px 0px 100px 0px" }
    );

    observer.observe(section);
    window.addEventListener("scroll", scheduleCompute, { passive: true });
    window.addEventListener("resize", scheduleCompute, { passive: true });

    const initialRect = section.getBoundingClientRect();
    inView = initialRect.top < window.innerHeight && initialRect.bottom > 0;
    if (inView) {
      scheduleCompute();
    }

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleCompute);
      window.removeEventListener("resize", scheduleCompute);
      if (rafId !== 0) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, items, paneHeight, headroom, length]);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reducedMotion || viewportMode !== "desktop" || !paneRef.current) return;
    const rect = paneRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
    const y = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100;
    setPointer({ x, y, active: true });
  }

  const gridColsClass =
    columns.desktop === 4
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      : columns.desktop === 3
        ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        : "grid-cols-1 sm:grid-cols-2";

  const count = Math.max(items.length, 1);
  const step = count > 1 ? (1 - FLIGHT) / (count - 1) : 0;
  const animP = clamp((stickyProgress - START) / Math.max(END - START, 0.01), 0, 1);

  const isDesktopSticky = viewportMode === "desktop" && !reducedMotion;
  const sectionMinHeight = isDesktopSticky
    ? `${paneHeight + headroom + length}px`
    : undefined;

  return (
    <div
      ref={sectionRef}
      style={sectionMinHeight ? { minHeight: sectionMinHeight } : undefined}
      className={`relative ${className}`}
    >
      <div
        ref={paneRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setPointer((p) => ({ ...p, active: false }))}
        style={{
          top: `${headroom}px`,
          perspective: "1200px",
        }}
        className="relative flex flex-col justify-center overflow-x-clip rounded-[24px] py-4 lg:sticky lg:min-h-[calc(100dvh-76px)]"
      >
        {/* Pointer-following Midnight Navy / indigo ambient light */}
        <div
          aria-hidden="true"
          style={{
            background: pointer.active
              ? `radial-gradient(560px circle at ${pointer.x}% ${pointer.y}%, rgba(10, 31, 77, 0.07), rgba(99, 102, 241, 0.03) 45%, transparent 72%)`
              : "radial-gradient(560px circle at 50% 35%, rgba(10, 31, 77, 0.04), transparent 70%)",
          }}
          className="pointer-events-none absolute inset-0 rounded-[24px] transition-opacity duration-300"
        />

        {header && <div className="relative z-10 mb-6">{header}</div>}

        <div className={`relative z-10 grid gap-4 sm:gap-5 ${gridColsClass}`}>
          {items.map((item, index) => {
            let eased = 1;
            if (!reducedMotion) {
              if (viewportMode !== "desktop") {
                eased = easeOutCubic(rowProgress[index] ?? 0);
              } else {
                const cardStart = index * step;
                const localT = clamp((animP - cardStart) / FLIGHT, 0, 1);
                eased = easeOutCubic(localT);
              }
            }

            // Upward 3D dealing arc: from -> via -> to (0, 0, 0)
            // Cards rise upward into their grid slot and never overshoot below the viewport
            const side = index % 2 === 0 ? -1 : 1;
            const translateX = quadArc(
              side * (viewportMode === "mobile" ? 36 : 96),
              side * 18,
              0,
              eased
            );
            const translateY = quadArc(
              viewportMode === "mobile" ? 56 : 72,
              -12,
              0,
              eased
            );
            const rotateX = (1 - eased) * 22;
            const rotateY = (1 - eased) * side * -14;
            const rotateZ = (1 - eased) * side * 6;
            const scale = quadArc(0.9, 1.02, 1, eased);
            const opacity = reducedMotion ? 1 : clamp(eased * 2.4, 0.12, 1);
            const tintOpacity = reducedMotion ? 0 : Math.max(0, (1 - eased) * 0.9);

            return (
              <div
                key={item.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                aria-label={item.ariaLabel}
                style={{
                  borderRadius: `${radius}px`,
                  aspectRatio: aspect === "auto" ? undefined : aspect,
                  opacity,
                  transform: reducedMotion
                    ? "none"
                    : `translate3d(${translateX}px, ${translateY}px, 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) scale(${scale})`,
                  transformStyle: "preserve-3d",
                  willChange: eased < 1 ? "transform, opacity" : "auto",
                }}
                className="relative h-full transition-shadow duration-300"
              >
                <div className="relative h-full">{item.content}</div>

                {tintOpacity > 0.01 && (
                  <div
                    aria-hidden="true"
                    style={{
                      borderRadius: `${radius}px`,
                      backgroundColor: tint,
                      color: tintInk,
                      opacity: tintOpacity,
                    }}
                    className="pointer-events-none absolute inset-0 flex items-end justify-between p-5 shadow-lg"
                  >
                    <span className="font-heading text-xs font-semibold uppercase tracking-widest opacity-80">
                      Saral Digital
                    </span>
                    <span className="h-2 w-2 rounded-full bg-white/70" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
