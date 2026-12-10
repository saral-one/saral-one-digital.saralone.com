"use client";

import { Play, Clock } from "lucide-react";
import type { VideoRecord } from "@/lib/db";

interface VideoCardProps {
  video: VideoRecord;
  onPlay: (video: VideoRecord) => void;
  className?: string;
}

export function VideoCard({ video, onPlay, className = "" }: VideoCardProps) {
  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg ${className}`}
    >
      <button
        type="button"
        onClick={() => onPlay(video)}
        aria-label={`Play video: ${video.title}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#0b1426] text-left"
      >
        {video.thumbnail_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={video.thumbnail_url}
            alt={video.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0b1426] via-[#13203b] to-orange-950 p-4 text-center">
            <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-orange-200">
              {video.platform === "instagram" ? "Instagram Reel" : "Video"}
            </span>
            <p className="mt-2 line-clamp-2 text-xs font-medium text-slate-200">
              {video.title}
            </p>
          </div>
        )}

        {/* Bottom gradient overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent"
        />

        {/* Platform & Duration badges */}
        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          <span className="rounded-full bg-slate-950/75 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
            {video.platform}
          </span>
          {video.is_featured && (
            <span className="rounded-full bg-orange-500 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
              Featured
            </span>
          )}
        </div>

        {video.duration && (
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-md bg-slate-950/80 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
            <Clock className="h-3 w-3" aria-hidden="true" />
            {video.duration}
          </span>
        )}

        {/* Animated Play Button */}
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-500 text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:bg-orange-600">
            <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
          </span>
        </span>
      </button>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-orange-600">
            {video.category}
          </p>
          <h3 className="font-editorial mt-1 line-clamp-2 text-base font-bold leading-snug text-[#0b1426]">
            {video.title}
          </h3>
          {video.description && (
            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
              {video.description}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
