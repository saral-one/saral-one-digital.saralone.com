"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ArrowRight, Film } from "lucide-react";
import type { VideoRecord, SiteSectionRecord } from "@/lib/db";
import { VideoCard } from "@/components/videos/VideoCard";
import { VideoPlayerModal } from "@/components/videos/VideoPlayerModal";
import { LinkButton } from "@/components/ui/Button";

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
      className="border-t border-[#E8ECF3] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#7D8796]">
              {eyebrow}
            </p>
            <h2
              id="video-showcase-heading"
              className="font-heading mt-2.5 text-3xl font-bold tracking-tight text-[#0A1F4D] sm:text-4xl"
            >
              {heading}{" "}
              <span className="text-[#102C68]">{headingHighlight}</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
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
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] border border-[#E8ECF3] bg-white text-[#0A1F4D] shadow-[0_8px_30px_rgba(15,23,42,0.05)] transition-colors hover:bg-[#F7F9FC]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByCards("next")}
                  aria-label="Scroll videos right"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] border border-[#E8ECF3] bg-white text-[#0A1F4D] shadow-[0_8px_30px_rgba(15,23,42,0.05)] transition-colors hover:bg-[#F7F9FC]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            )}

            <LinkButton href="/videos" variant="secondary" size="sm">
              <span>All Videos</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </LinkButton>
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
          <div className="mt-10 flex flex-col items-center justify-center rounded-[24px] border border-dashed border-[#E8ECF3] bg-[#F7F9FC] px-6 py-12 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-[12px] bg-[#EEF2FA] text-[#0A1F4D]">
              <Film className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="font-heading mt-4 text-xl font-bold text-[#111827]">
              Video showcase ready for your walkthroughs
            </h3>
            <p className="mt-2 max-w-md text-sm text-[#4B5563]">
              Publish YouTube or Instagram videos from the Admin Panel and they
              will appear here automatically, or book a live walkthrough with
              our team.
            </p>
            <div className="mt-5">
              <LinkButton href="/contact" variant="primary" size="md">
                <span>Book a Live Walkthrough</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
            </div>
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
