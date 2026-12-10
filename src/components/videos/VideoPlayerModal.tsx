"use client";

import { useEffect } from "react";
import { X, ArrowUpRight, PlayCircle } from "lucide-react";
import type { VideoRecord } from "@/lib/db";

interface VideoPlayerModalProps {
  video: VideoRecord | null;
  onClose: () => void;
}

export function VideoPlayerModal({ video, onClose }: VideoPlayerModalProps) {
  useEffect(() => {
    if (!video) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-slate-700/80 bg-[#0b1426] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 px-5 py-4 sm:px-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-400">
              <span>{video.category}</span>
              <span>•</span>
              <span className="capitalize">{video.platform}</span>
              {video.duration && (
                <>
                  <span>•</span>
                  <span>{video.duration}</span>
                </>
              )}
            </div>
            <h2
              id="video-modal-title"
              className="font-editorial mt-1 text-lg font-bold text-white sm:text-xl"
            >
              {video.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close video player"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-700 bg-slate-800 text-slate-300 transition-colors hover:bg-slate-700 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Player Body */}
        <div className="bg-black">
          {video.embed_url ? (
            <div
              className={
                video.platform === "instagram"
                  ? "mx-auto aspect-[9/12] max-h-[70vh] w-full max-w-md"
                  : "aspect-video w-full"
              }
            >
              <iframe
                src={video.embed_url}
                title={video.title}
                className="h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="flex aspect-video flex-col items-center justify-center p-8 text-center">
              <PlayCircle className="h-12 w-12 text-orange-400" aria-hidden="true" />
              <p className="mt-3 text-sm text-slate-300">
                Embedded playback is unavailable for this link. Watch directly on{" "}
                <span className="capitalize">{video.platform}</span>.
              </p>
              <a
                href={video.video_url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
              >
                <span>Open Original Post</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>

        {/* Footer with description & external fallback */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-slate-800 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
          {video.description ? (
            <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
              {video.description}
            </p>
          ) : (
            <span className="text-xs text-slate-400">Saral Digital Video Showcase</span>
          )}

          <a
            href={video.video_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:bg-slate-700"
          >
            <span>
              Watch on{" "}
              {video.platform === "instagram" ? "Instagram" : "YouTube"}
            </span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
