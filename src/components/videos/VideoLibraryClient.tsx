"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Film, Sparkles } from "lucide-react";
import type { VideoRecord } from "@/lib/db";
import { VideoCard } from "@/components/videos/VideoCard";
import { VideoPlayerModal } from "@/components/videos/VideoPlayerModal";

export function VideoLibraryClient({ videos }: { videos: VideoRecord[] }) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeVideo, setActiveVideo] = useState<VideoRecord | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>(["All"]);
    for (const v of videos) {
      if (v.category) set.add(v.category);
    }
    return Array.from(set);
  }, [videos]);

  const featuredVideos = useMemo(
    () => videos.filter((v) => v.is_featured),
    [videos]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return videos.filter((v) => {
      const matchesCat =
        selectedCategory === "All" || v.category === selectedCategory;
      const matchesQuery =
        !q ||
        v.title.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [videos, selectedCategory, query]);

  if (videos.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
        <Film className="mx-auto h-10 w-10 text-orange-500" aria-hidden="true" />
        <h2 className="font-editorial mt-4 text-2xl font-bold text-[#0b1426]">
          No published videos yet
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
          Videos added and published in the Saral Digital Admin Panel will
          automatically appear in this library.
        </p>
        <Link
          href="/contact"
          className="mt-6 inline-flex items-center rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
        >
          Book a Live Walkthrough
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {/* Featured Videos */}
      {featuredVideos.length > 0 && selectedCategory === "All" && !query && (
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-orange-600">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Featured Walkthroughs</span>
          </div>
          <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredVideos.map((video) => (
              <VideoCard
                key={video.id}
                video={video}
                onPlay={setActiveVideo}
              />
            ))}
          </div>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                selectedCategory === category
                  ? "bg-[#0b1426] text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search videos..."
            aria-label="Search videos"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Video Grid */}
      {filtered.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              onPlay={setActiveVideo}
            />
          ))}
        </div>
      ) : (
        <p className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-600">
          No videos matched your search or category filter.
        </p>
      )}

      <VideoPlayerModal
        video={activeVideo}
        onClose={() => setActiveVideo(null)}
      />
    </div>
  );
}
