"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import type { VideoRecord } from "@/lib/db";

export function ShortsShowcaseSection({ videos }: { videos: VideoRecord[] }) {
  const rail = useRef<HTMLDivElement>(null);

  function scroll(direction: -1 | 1) {
    rail.current?.scrollBy({ left: direction * 300, behavior: "smooth" });
  }

  return (
    <section aria-labelledby="shorts-heading" className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-5">
          <div className="max-w-3xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F26A21]">
              SARAL DIGITAL SHORTS
            </p>
            <h2 id="shorts-heading" className="font-heading mt-2 text-2xl font-bold tracking-tight text-[#0A1F4D] sm:text-3xl lg:text-4xl">
              Saral One in action
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#647188] sm:text-base">
              Short tips and product moments from Saral Digital.
            </p>
          </div>
          <div className="hidden shrink-0 gap-2 sm:flex">
            <button type="button" onClick={() => scroll(-1)} aria-label="Previous shorts" className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E2E8F1] text-[#0A1F4D] transition hover:bg-[#F5F7FB]">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => scroll(1)} aria-label="Next shorts" className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E2E8F1] text-[#0A1F4D] transition hover:bg-[#F5F7FB]">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {videos.length > 0 ? (
          <div ref={rail} className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 scrollbar-none">
            {videos.map((video) => (
            <a
              key={video.id}
              href={video.video_url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Watch short: ${video.title}`}
              className="group w-[min(72vw,240px)] shrink-0 snap-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A1F4D] sm:w-[220px] lg:w-[230px]"
            >
              <span className="relative block aspect-[9/16] overflow-hidden rounded-[22px] bg-[#0A1F4D] shadow-[0_12px_30px_rgba(10,31,77,0.12)]">
                {video.thumbnail_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={video.thumbnail_url} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                ) : (
                  <span className="flex h-full items-center justify-center bg-gradient-to-br from-[#102C68] via-[#1B3C7D] to-[#7264D8] px-5 text-center text-sm font-semibold text-white">
                    {video.title}
                  </span>
                )}
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#071638]/85 via-transparent to-transparent" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F36B21] text-white shadow-lg transition-transform group-hover:scale-110">
                    <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                  </span>
                </span>
              </span>
              <span className="mt-3 block line-clamp-2 text-sm font-semibold leading-snug text-[#0A1F4D] transition-colors group-hover:text-[#3359A2]">
                {video.title}
              </span>
            </a>
            ))}
          </div>
        ) : (
          <p className="mt-8 rounded-2xl bg-[#F7F9FC] px-5 py-6 text-sm text-[#647188]">
            Short videos will appear here soon.
          </p>
        )}
      </div>
    </section>
  );
}
