"use client";

import { useState } from "react";
import {
  Play,
  ArrowRight,
  ArrowUpRight,
  Clock,
  Film,
} from "lucide-react";
import type { VideoRecord, SiteSectionRecord } from "@/lib/db";
import { walkthroughContent } from "@/config/content";
import { VideoCard } from "@/components/videos/VideoCard";
import { VideoPlayerModal } from "@/components/videos/VideoPlayerModal";
import { LinkButton } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

interface VideoShowcaseSectionProps {
  videos: VideoRecord[];
  section?: SiteSectionRecord | null;
}

export function VideoShowcaseSection({
  videos,
  section,
}: VideoShowcaseSectionProps) {
  const [inlinePlayingId, setInlinePlayingId] = useState<string | null>(null);
  const [modalVideo, setModalVideo] = useState<VideoRecord | null>(null);

  if (section && !section.is_visible) return null;

  const heading = section?.heading || "See Saral Digital";
  const headingHighlight = section?.heading_highlight || "in action";
  const description =
    section?.description || walkthroughContent.description;

  const primaryVideo =
    videos.find((v) => v.is_featured && v.platform === "youtube") ??
    videos.find((v) => v.platform === "youtube") ??
    videos[0] ??
    null;

  const secondaryVideos = primaryVideo
    ? videos.filter((v) => v.id !== primaryVideo.id)
    : [];

  const isInlinePlaying =
    primaryVideo !== null &&
    inlinePlayingId === primaryVideo.id &&
    primaryVideo.platform === "youtube" &&
    Boolean(primaryVideo.embed_url);

  function handlePrimaryPlay() {
    if (!primaryVideo) return;
    if (primaryVideo.platform === "youtube" && primaryVideo.embed_url) {
      setInlinePlayingId(primaryVideo.id);
    } else {
      setModalVideo(primaryVideo);
    }
  }

  return (
    <section
      id="walkthrough"
      aria-labelledby="video-showcase-heading"
      className="bg-white py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {primaryVideo ? (
          <>
            {/* Real Product Walkthrough Split Showcase */}
            <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-12">
              <div className="min-w-0 lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#7D8796]">
                  {section?.eyebrow || "PRODUCT WALKTHROUGH"}
                </p>
                <h2
                  id="video-showcase-heading"
                  className="font-heading mt-2 text-2xl font-bold tracking-tight text-[#0A1F4D] sm:text-3xl"
                >
                  {heading}{" "}
                  <span className="text-[#102C68]">{headingHighlight}</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-base">
                  {description}
                </p>

                <div className="mt-5 border-l-2 border-[#D7E0EE] pl-4">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[#0A1F4D]">
                    <span className="rounded-[6px] bg-[#EEF2FA] px-2 py-0.5 uppercase tracking-wider">
                      {primaryVideo.category}
                    </span>
                    {primaryVideo.duration && (
                      <span className="inline-flex items-center gap-1 text-[#4B5563]">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {primaryVideo.duration}
                      </span>
                    )}
                  </div>
                  <p className="font-heading mt-2 text-sm font-bold text-[#111827]">
                    {primaryVideo.title}
                  </p>
                  {primaryVideo.description && (
                    <p className="mt-1 line-clamp-2 text-xs text-[#4B5563]">
                      {primaryVideo.description}
                    </p>
                  )}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <LinkButton href={siteConfig.demoBookingUrl} external variant="primary" size="md">
                    <span>Book a Trial</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </LinkButton>
                  <LinkButton href="/videos" variant="secondary" size="md">
                    <span>All Videos</span>
                  </LinkButton>
                </div>
              </div>

              <div className="min-w-0 lg:col-span-7">
                <div className="overflow-hidden rounded-[20px] bg-[#0A1F4D] shadow-[0_24px_60px_-24px_rgba(10,31,77,0.35)]">
                  <div className="relative aspect-video w-full overflow-hidden">
                    {isInlinePlaying && primaryVideo.embed_url ? (
                      <iframe
                        src={primaryVideo.embed_url}
                        title={primaryVideo.title}
                        className="h-full w-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={handlePrimaryPlay}
                        aria-label={`Play video: ${primaryVideo.title}`}
                        className="group relative flex h-full w-full items-center justify-center text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        {primaryVideo.thumbnail_url ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={primaryVideo.thumbnail_url}
                            alt={primaryVideo.title}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0A1F4D] via-[#102C68] to-[#1E3A8A] p-6 text-center">
                            <p className="font-heading max-w-md text-lg font-bold text-white sm:text-xl">
                              {primaryVideo.title}
                            </p>
                          </div>
                        )}

                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#0A1F4D]/75 via-[#0A1F4D]/20 to-transparent"
                        />

                        <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#0A1F4D] shadow-[0_16px_36px_rgba(0,0,0,0.3)] ring-4 ring-white/30 transition-transform duration-300 group-hover:scale-110">
                          <Play
                            className="ml-0.5 h-7 w-7 fill-current"
                            aria-hidden="true"
                          />
                        </span>
                      </button>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 px-1 pt-3 text-[11px] text-[#4B5563]">
                    <span className="truncate font-medium text-[#111827]">
                      {primaryVideo.title}
                    </span>
                    <a
                      href={primaryVideo.video_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#0A1F4D] hover:text-[#102C68]"
                    >
                      <span>
                        Open on{" "}
                        {primaryVideo.platform === "instagram"
                          ? "Instagram"
                          : "YouTube"}
                      </span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {secondaryVideos.length > 0 && (
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {secondaryVideos.slice(0, 3).map((video) => (
                  <VideoCard
                    key={video.id}
                    video={video}
                    onPlay={setModalVideo}
                  />
                ))}
              </div>
            )}
          </>
        ) : (
          /* Compact Designed Fallback (No Video Published Yet — no fake player) */
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#7D8796]">
              <Film className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{section?.eyebrow || "PRODUCT WALKTHROUGH"}</span>
            </div>

            <h2
              id="video-showcase-heading"
              className="font-heading mt-3 text-2xl font-bold tracking-tight text-[#0A1F4D] sm:text-3xl"
            >
              {heading}{" "}
              <span className="text-[#102C68]">{headingHighlight}</span>
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
              {description} Book a trial for a live guided walkthrough of your
              business channels, content workflow, and dashboard setup.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <LinkButton href={siteConfig.demoBookingUrl} external variant="primary" size="md">
                <span>Book a Trial</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton href="/videos" variant="secondary" size="md">
                <span>Video Showcase</span>
              </LinkButton>
            </div>
          </div>
        )}
      </div>

      <VideoPlayerModal
        video={modalVideo}
        onClose={() => setModalVideo(null)}
      />
    </section>
  );
}
