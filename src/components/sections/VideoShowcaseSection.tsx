"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight, Film } from "lucide-react";
import type { VideoRecord, SiteSectionRecord } from "@/lib/db";
import { VideoCard } from "@/components/videos/VideoCard";
import { VideoPlayerModal } from "@/components/videos/VideoPlayerModal";

interface VideoShowcaseSectionProps {
  videos: VideoRecord[];
  section?: SiteSectionRecord | null;
}

export function VideoShowcaseSection({
  videos,
  section,
}: VideoShowcaseSectionProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeVideo, setActiveVideo] = useState<VideoRecord | null>(null);

  if (section && !section.is_visible) return null;

  const eyebrow = section?.eyebrow || "PRODUCT WALKTHROUGH";
  const heading = section?.heading || "See Saral Digital";
  const headingHighlight = section?.heading_highlight || "in action";
  const description =
    section?.description ||
    "Explore how businesses can manage their digital presence with one connected platform.";

  function scrollByCards(direction: "prev" | "next") {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.75, 300);
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  }

  return (
    <section
      id="walkthrough"
      aria-labelledby="video-showcase-heading"
      className="border-t border-slate-200/70 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-600">
              {eyebrow}
            </p>
            <h2
              id="video-showcase-heading"
              className="font-editorial mt-2.5 text-3xl font-bold tracking-tight text-[#0b1426] sm:text-4xl"
            >
              {heading}{" "}
              <span className="text-orange-500">{headingHighlight}</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {description}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {videos.length > 0 && (
              <div className="hidden items-center gap-2 sm:flex">
                <button
                  type="button"
                  onClick={() => scrollByCards("prev")}
                  aria-label="Scroll videos left"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors hover:border-orange-300 hover:text-orange-600"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByCards("next")}
                  aria-label="Scroll videos right"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors hover:border-orange-300 hover:text-orange-600"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            )}

            <Link
              href="/videos"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-[#0b1426] transition-colors hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700"
            >
              <span>All Videos</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {videos.length > 0 ? (
          <div
            ref={scrollerRef}
            className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:thin]"
          >
            {videos.map((video) => (
              <VideoCard
                key={video.id}
                video={video}
                onPlay={setActiveVideo}
                className="w-[82vw] shrink-0 snap-start sm:w-[calc(50%-8px)] md:w-[calc(33.333%-11px)] lg:w-[calc(25%-12px)]"
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-12 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
              <Film className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="font-editorial mt-4 text-xl font-bold text-[#0b1426]">
              Video showcase ready for your walkthroughs
            </h3>
            <p className="mt-2 max-w-md text-sm text-slate-600">
              Publish YouTube or Instagram videos from the{" "}
              <Link
                href="/admin"
                className="font-semibold text-orange-600 underline hover:text-orange-700"
              >
                Admin Panel
              </Link>{" "}
              and they will appear here automatically, or book a live walkthrough
              with our team.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
            >
              <span>Book a Live Walkthrough</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>

      <VideoPlayerModal
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
      />
    </section>
  );
}
