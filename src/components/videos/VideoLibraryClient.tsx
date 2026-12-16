"use client";

import { useMemo, useState } from "react";
import { Search, Film, Sparkles } from "lucide-react";
import type { VideoRecord } from "@/lib/db";
import { VideoCard } from "@/components/videos/VideoCard";
import { VideoPlayerModal } from "@/components/videos/VideoPlayerModal";
import { LinkButton } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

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
      <div className="rounded-[24px] border border-dashed border-[#E8ECF3] bg-[#F7F9FC] p-12 text-center">
        <Film className="mx-auto h-10 w-10 text-[#0A1F4D]" aria-hidden="true" />
        <h2 className="font-heading mt-4 text-2xl font-bold text-[#111827]">
          No published videos yet
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#4B5563]">
          Videos added and published in the Saral Digital Admin Panel will
          automatically appear in this library.
        </p>
        <div className="mt-6">
          <LinkButton href={siteConfig.demoBookingUrl} external variant="primary" size="md">
            Book a Trial
          </LinkButton>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {featuredVideos.length > 0 && selectedCategory === "All" && !query && (
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#7D8796]">
            <Sparkles className="h-4 w-4 text-[#0A1F4D]" aria-hidden="true" />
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

      <div className="flex flex-col gap-4 rounded-[20px] border border-[#E8ECF3] bg-white p-4 shadow-[0_8px_30px_rgba(15,23,42,0.05)] sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-[8px] px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                selectedCategory === category
                  ? "bg-[#0A1F4D] text-white"
                  : "bg-[#F7F9FC] text-[#4B5563] hover:bg-[#E8ECF3]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7D8796]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search videos..."
            aria-label="Search videos"
            className="w-full rounded-[14px] border border-[#E8ECF3] bg-[#F7F9FC] py-2 pl-9 pr-3 text-sm text-[#111827] placeholder:text-[#7D8796] focus:border-[#0A1F4D] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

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
        <p className="rounded-[20px] border border-[#E8ECF3] bg-[#F7F9FC] p-8 text-center text-sm text-[#4B5563]">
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
