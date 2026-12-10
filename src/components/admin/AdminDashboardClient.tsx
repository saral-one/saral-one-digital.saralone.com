"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Film,
  Layers,
  LayoutTemplate,
  Image as ImageIcon,
  Search as SearchIcon,
  Inbox,
  LogOut,
  Plus,
  Trash2,
  Edit3,
  Eye,
  EyeOff,
  Upload,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import type {
  DemoEnquiryRecord,
  FeatureRecord,
  MediaAssetRecord,
  SeoSettingRecord,
  SiteSectionRecord,
  VideoRecord,
} from "@/lib/db";
import { parseVideoUrl } from "@/lib/video-url";

type AdminTab =
  | "dashboard"
  | "videos"
  | "features"
  | "sections"
  | "media"
  | "seo"
  | "enquiries";

interface AdminDashboardClientProps {
  adminEmail: string;
  initialVideos: VideoRecord[];
  initialFeatures: FeatureRecord[];
  initialSections: SiteSectionRecord[];
  initialSeo: SeoSettingRecord[];
  initialMedia: MediaAssetRecord[];
  initialEnquiries: DemoEnquiryRecord[];
}

export function AdminDashboardClient({
  adminEmail,
  initialVideos,
  initialFeatures,
  initialSections,
  initialSeo,
  initialMedia,
  initialEnquiries,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const [videos, setVideos] = useState<VideoRecord[]>(initialVideos);
  const [features, setFeatures] = useState<FeatureRecord[]>(initialFeatures);
  const [sections, setSections] = useState<SiteSectionRecord[]>(initialSections);
  const [seoList, setSeoList] = useState<SeoSettingRecord[]>(initialSeo);
  const [media, setMedia] = useState<MediaAssetRecord[]>(initialMedia);
  const [notice, setNotice] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  // Video form state
  const [editingVideoId, setEditingVideoId] = useState<string | null>(null);
  const [videoTitle, setVideoTitle] = useState("");
  const [videoSeoTitle, setVideoSeoTitle] = useState("");
  const [videoDesc, setVideoDesc] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [videoCategory, setVideoCategory] = useState("Product Walkthrough");
  const [videoThumb, setVideoThumb] = useState("");
  const [videoDuration, setVideoDuration] = useState("");
  const [videoOrder, setVideoOrder] = useState(0);
  const [videoStatus, setVideoStatus] = useState<"published" | "draft">("published");
  const [videoFeatured, setVideoFeatured] = useState(false);
  const [videoSearch, setVideoSearch] = useState("");
  const [videoFilterCat, setVideoFilterCat] = useState("All");
  const [savingVideo, setSavingVideo] = useState(false);

  // Feature editing state
  const [editingFeature, setEditingFeature] = useState<FeatureRecord | null>(null);

  const detectedUrl = useMemo(() => {
    if (!videoUrl.trim()) return null;
    return parseVideoUrl(videoUrl);
  }, [videoUrl]);

  const videoCategories = useMemo(() => {
    const set = new Set<string>(["All"]);
    for (const v of videos) set.add(v.category);
    return Array.from(set);
  }, [videos]);

  const filteredVideos = useMemo(() => {
    const q = videoSearch.trim().toLowerCase();
    return videos.filter((v) => {
      const catOk = videoFilterCat === "All" || v.category === videoFilterCat;
      const qOk =
        !q ||
        v.title.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [videos, videoSearch, videoFilterCat]);

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  }

  function resetVideoForm() {
    setEditingVideoId(null);
    setVideoTitle("");
    setVideoSeoTitle("");
    setVideoDesc("");
    setVideoUrl("");
    setVideoCategory("Product Walkthrough");
    setVideoThumb("");
    setVideoDuration("");
    setVideoOrder(videos.length);
    setVideoStatus("published");
    setVideoFeatured(false);
  }

  function startEditVideo(v: VideoRecord) {
    setEditingVideoId(v.id);
    setVideoTitle(v.title);
    setVideoSeoTitle(v.seo_title || "");
    setVideoDesc(v.description);
    setVideoUrl(v.video_url);
    setVideoCategory(v.category);
    setVideoThumb(v.thumbnail_url || "");
    setVideoDuration(v.duration || "");
    setVideoOrder(v.display_order);
    setVideoStatus(v.status);
    setVideoFeatured(v.is_featured);
  }

  async function handleSaveVideo(e: React.FormEvent) {
    e.preventDefault();
    setNotice(null);
    setSavingVideo(true);

    try {
      const payload = {
        title: videoTitle,
        seo_title: videoSeoTitle || null,
        description: videoDesc,
        video_url: videoUrl,
        category: videoCategory,
        thumbnail_url: videoThumb || null,
        duration: videoDuration || null,
        display_order: Number(videoOrder) || 0,
        status: videoStatus,
        is_featured: videoFeatured,
      };

      const res = await fetch(
        editingVideoId
          ? `/api/admin/videos/${editingVideoId}`
          : "/api/admin/videos",
        {
          method: editingVideoId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const data = (await res.json()) as {
        ok?: boolean;
        video?: VideoRecord;
        error?: string;
      };

      if (!res.ok || !data.ok || !data.video) {
        setNotice({ type: "err", text: data.error || "Failed to save video." });
        return;
      }

      if (editingVideoId) {
        setVideos((prev) =>
          prev.map((v) => (v.id === data.video!.id ? data.video! : v))
        );
        setNotice({ type: "ok", text: "Video updated and public site revalidated." });
      } else {
        setVideos((prev) => [data.video!, ...prev]);
        setNotice({ type: "ok", text: "Video saved and public site revalidated." });
      }
      resetVideoForm();
    } finally {
      setSavingVideo(false);
    }
  }

  async function handleToggleVideoStatus(v: VideoRecord) {
    const nextStatus = v.status === "published" ? "draft" : "published";
    const res = await fetch(`/api/admin/videos/${v.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    const data = (await res.json()) as { ok?: boolean; video?: VideoRecord };
    if (res.ok && data.video) {
      setVideos((prev) => prev.map((x) => (x.id === v.id ? data.video! : x)));
      setNotice({
        type: "ok",
        text: `Video "${v.title}" is now ${nextStatus}.`,
      });
    }
  }

  async function handleDeleteVideo(v: VideoRecord) {
    const res = await fetch(`/api/admin/videos/${v.id}`, { method: "DELETE" });
    if (res.ok) {
      setVideos((prev) => prev.filter((x) => x.id !== v.id));
      setNotice({ type: "ok", text: `Deleted video "${v.title}".` });
    }
  }

  async function handleUploadImage(
    file: File,
    onUrl: (url: string) => void
  ) {
    setNotice(null);
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const data = (await res.json()) as {
      ok?: boolean;
      url?: string;
      asset?: MediaAssetRecord;
      error?: string;
    };
    if (!res.ok || !data.ok || !data.url) {
      setNotice({ type: "err", text: data.error || "Upload failed." });
      return;
    }
    onUrl(data.url);
    if (data.asset) {
      setMedia((prev) => [data.asset!, ...prev]);
    }
    setNotice({ type: "ok", text: `Uploaded ${file.name}` });
  }

  async function handleSaveFeature(e: React.FormEvent) {
    e.preventDefault();
    if (!editingFeature) return;
    setNotice(null);

    const res = await fetch(`/api/admin/features/${editingFeature.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        category: editingFeature.category,
        title: editingFeature.title,
        description: editingFeature.description,
        illustration_key: editingFeature.illustration_key,
        display_order: editingFeature.display_order,
        is_verified_capability: editingFeature.is_verified_capability,
        status: editingFeature.status,
      }),
    });

    const data = (await res.json()) as {
      ok?: boolean;
      feature?: FeatureRecord;
      error?: string;
    };
    if (!res.ok || !data.ok || !data.feature) {
      setNotice({ type: "err", text: data.error || "Could not update feature." });
      return;
    }

    setFeatures((prev) =>
      prev.map((f) => (f.id === data.feature!.id ? data.feature! : f))
    );
    setEditingFeature(null);
    setNotice({ type: "ok", text: "Feature updated and site revalidated." });
  }

  async function handleSaveSection(section: SiteSectionRecord) {
    setNotice(null);
    const res = await fetch("/api/admin/sections", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(section),
    });
    const data = (await res.json()) as {
      ok?: boolean;
      section?: SiteSectionRecord;
      error?: string;
    };
    if (!res.ok || !data.ok || !data.section) {
      setNotice({ type: "err", text: data.error || "Could not update section." });
      return;
    }
    setSections((prev) =>
      prev.map((s) => (s.key === data.section!.key ? data.section! : s))
    );
    setNotice({ type: "ok", text: `Section "${section.key}" saved.` });
  }

  async function handleSaveSeo(item: SeoSettingRecord) {
    setNotice(null);
    const res = await fetch("/api/admin/seo", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item),
    });
    const data = (await res.json()) as {
      ok?: boolean;
      seo?: SeoSettingRecord;
      error?: string;
    };
    if (!res.ok || !data.ok || !data.seo) {
      setNotice({ type: "err", text: data.error || "Could not update SEO." });
      return;
    }
    setSeoList((prev) =>
      prev.map((s) => (s.page_key === data.seo!.page_key ? data.seo! : s))
    );
    setNotice({ type: "ok", text: `SEO settings for "${item.page_key}" saved.` });
  }

  const navItems: { id: AdminTab; label: string; icon: typeof LayoutDashboard }[] =
    [
      { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
      { id: "videos", label: "Videos", icon: Film },
      { id: "features", label: "Features", icon: Layers },
      { id: "sections", label: "Website Sections", icon: LayoutTemplate },
      { id: "media", label: "Media Library", icon: ImageIcon },
      { id: "seo", label: "SEO Settings", icon: SearchIcon },
      { id: "enquiries", label: "Enquiries", icon: Inbox },
    ];

  const publishedVideosCount = videos.filter((v) => v.status === "published").length;
  const draftVideosCount = videos.filter((v) => v.status === "draft").length;
  const publishedFeaturesCount = features.filter(
    (f) => f.status === "published"
  ).length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Bar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-orange-600">
            Saral Digital CMS
          </p>
          <h1 className="font-editorial text-2xl font-bold text-[#0b1426]">
            Admin Management Console
          </h1>
          <p className="text-xs text-slate-500">Signed in as {adminEmail}</p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            <span>View Public Site</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0b1426] px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Status Notice */}
      {notice && (
        <div
          role="status"
          className={`mt-4 flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium ${
            notice.type === "ok"
              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
              : "border-red-200 bg-red-50 text-red-900"
          }`}
        >
          {notice.type === "ok" ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
          )}
          <span>{notice.text}</span>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors ${
                active
                  ? "bg-orange-500 text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === "dashboard" && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Published Videos", value: publishedVideosCount },
              { label: "Draft Videos", value: draftVideosCount },
              { label: "Total Feature Cards", value: features.length },
              { label: "Published Features", value: publishedFeaturesCount },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {stat.label}
                </p>
                <p className="font-editorial mt-2 text-4xl font-bold text-[#0b1426]">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        )}

        {activeTab === "videos" && (
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Add / Edit Video Form */}
            <form
              onSubmit={handleSaveVideo}
              className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-editorial text-lg font-bold text-[#0b1426]">
                  {editingVideoId ? "Edit Video" : "Add New Video"}
                </h2>
                {editingVideoId && (
                  <button
                    type="button"
                    onClick={resetVideoForm}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-800"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Video URL (YouTube or Instagram) *
                </label>
                <input
                  type="url"
                  required
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  placeholder="https://youtube.com/watch?v=... or https://instagram.com/reel/..."
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                />
                {detectedUrl && (
                  <p
                    className={`mt-1 text-xs font-medium ${
                      detectedUrl.valid ? "text-emerald-700" : "text-red-600"
                    }`}
                  >
                    {detectedUrl.valid
                      ? `Detected platform: ${detectedUrl.platform?.toUpperCase()}`
                      : detectedUrl.error}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Video Title *
                </label>
                <input
                  type="text"
                  required
                  value={videoTitle}
                  onChange={(e) => setVideoTitle(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  SEO Title (optional)
                </label>
                <input
                  type="text"
                  value={videoSeoTitle}
                  onChange={(e) => setVideoSeoTitle(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={videoDesc}
                  onChange={(e) => setVideoDesc(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Category
                  </label>
                  <input
                    type="text"
                    value={videoCategory}
                    onChange={(e) => setVideoCategory(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Duration (optional)
                  </label>
                  <input
                    type="text"
                    value={videoDuration}
                    onChange={(e) => setVideoDuration(e.target.value)}
                    placeholder="e.g., 2:15"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Thumbnail URL (auto-filled for YouTube or upload below)
                </label>
                <div className="mt-1 flex gap-2">
                  <input
                    type="text"
                    value={videoThumb}
                    onChange={(e) => setVideoThumb(e.target.value)}
                    placeholder={detectedUrl?.autoThumbnailUrl || "/uploads/..."}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                  <label className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100">
                    <Upload className="h-3.5 w-3.5" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) handleUploadImage(f, setVideoThumb);
                      }}
                    />
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={videoOrder}
                    onChange={(e) => setVideoOrder(Number(e.target.value))}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Status
                  </label>
                  <select
                    value={videoStatus}
                    onChange={(e) =>
                      setVideoStatus(e.target.value as "published" | "draft")
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
              </div>

              <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={videoFeatured}
                  onChange={(e) => setVideoFeatured(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-orange-500"
                />
                <span>Featured video</span>
              </label>

              {detectedUrl?.valid && detectedUrl.embedUrl && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Embed Preview
                  </p>
                  <div className="aspect-video overflow-hidden rounded-lg bg-black">
                    <iframe
                      src={detectedUrl.embedUrl}
                      title="Embed preview"
                      className="h-full w-full border-0"
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={savingVideo}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-600 disabled:opacity-60"
              >
                <Plus className="h-4 w-4" />
                <span>
                  {savingVideo
                    ? "Saving..."
                    : editingVideoId
                      ? "Update Video"
                      : "Save Video"}
                </span>
              </button>
            </form>

            {/* Video List */}
            <div className="space-y-4 lg:col-span-7">
              <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
                <input
                  type="search"
                  placeholder="Search videos..."
                  value={videoSearch}
                  onChange={(e) => setVideoSearch(e.target.value)}
                  className="rounded-xl border border-slate-200 px-3 py-2 text-sm sm:w-64"
                />
                <select
                  value={videoFilterCat}
                  onChange={(e) => setVideoFilterCat(e.target.value)}
                  className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                >
                  {videoCategories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              {filteredVideos.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
                  No videos found. Add a YouTube or Instagram video URL on the
                  left to publish it.
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredVideos.map((v) => (
                    <div
                      key={v.id}
                      className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                              v.status === "published"
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {v.status}
                          </span>
                          <span className="rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-bold uppercase text-orange-700">
                            {v.platform}
                          </span>
                          <span className="text-xs text-slate-500">
                            Order: {v.display_order}
                          </span>
                        </div>
                        <p className="mt-1.5 truncate font-semibold text-[#0b1426]">
                          {v.title}
                        </p>
                        <p className="truncate text-xs text-slate-500">
                          {v.video_url}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleToggleVideoStatus(v)}
                          title={
                            v.status === "published" ? "Unpublish" : "Publish"
                          }
                          className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50"
                        >
                          {v.status === "published" ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => startEditVideo(v)}
                          title="Edit"
                          className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteVideo(v)}
                          title="Delete"
                          className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "features" && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              {features.map((f) => (
                <div
                  key={f.id}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                          f.status === "published"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {f.status}
                      </span>
                      <span className="text-[11px] font-bold uppercase text-orange-600">
                        {f.category}
                      </span>
                      {!f.is_verified_capability && (
                        <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                          Requires Capability Confirmation
                        </span>
                      )}
                    </div>
                    <p className="mt-1 font-semibold text-[#0b1426]">
                      {f.title}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600">
                      {f.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setEditingFeature(f)}
                    className="shrink-0 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Edit Card
                  </button>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5">
              {editingFeature ? (
                <form
                  onSubmit={handleSaveFeature}
                  className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <h2 className="font-editorial text-lg font-bold text-[#0b1426]">
                    Edit Feature: {editingFeature.slug}
                  </h2>

                  <div>
                    <label className="block text-xs font-bold text-slate-700">
                      Category Label
                    </label>
                    <input
                      type="text"
                      value={editingFeature.category}
                      onChange={(e) =>
                        setEditingFeature({
                          ...editingFeature,
                          category: e.target.value,
                        })
                      }
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700">
                      Heading
                    </label>
                    <input
                      type="text"
                      value={editingFeature.title}
                      onChange={(e) =>
                        setEditingFeature({
                          ...editingFeature,
                          title: e.target.value,
                        })
                      }
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700">
                      Description
                    </label>
                    <textarea
                      rows={3}
                      value={editingFeature.description}
                      onChange={(e) =>
                        setEditingFeature({
                          ...editingFeature,
                          description: e.target.value,
                        })
                      }
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700">
                        Display Order
                      </label>
                      <input
                        type="number"
                        value={editingFeature.display_order}
                        onChange={(e) =>
                          setEditingFeature({
                            ...editingFeature,
                            display_order: Number(e.target.value),
                          })
                        }
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700">
                        Status
                      </label>
                      <select
                        value={editingFeature.status}
                        onChange={(e) =>
                          setEditingFeature({
                            ...editingFeature,
                            status: e.target.value as "published" | "draft",
                          })
                        }
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                      >
                        <option value="published">Published</option>
                        <option value="draft">Draft</option>
                      </select>
                    </div>
                  </div>

                  <label className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
                    <input
                      type="checkbox"
                      checked={editingFeature.is_verified_capability}
                      onChange={(e) =>
                        setEditingFeature({
                          ...editingFeature,
                          is_verified_capability: e.target.checked,
                        })
                      }
                      className="mt-0.5 h-4 w-4 rounded border-slate-300"
                    />
                    <span>
                      I confirm this capability is genuinely supported in Saral
                      Digital (required before publishing).
                    </span>
                  </label>

                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="flex-1 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
                    >
                      Save Feature
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingFeature(null)}
                      className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
                  Select a feature card on the left to edit its copy, order, or
                  publish status.
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "sections" && (
          <div className="grid gap-6 md:grid-cols-2">
            {sections.map((section) => (
              <div
                key={section.key}
                className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-editorial text-lg font-bold capitalize text-[#0b1426]">
                    {section.key.replace("_", " ")}
                  </h2>
                  <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <input
                      type="checkbox"
                      checked={section.is_visible}
                      onChange={(e) =>
                        setSections((prev) =>
                          prev.map((s) =>
                            s.key === section.key
                              ? { ...s, is_visible: e.target.checked }
                              : s
                          )
                        )
                      }
                    />
                    Visible
                  </label>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Heading
                  </label>
                  <input
                    type="text"
                    value={section.heading}
                    onChange={(e) =>
                      setSections((prev) =>
                        prev.map((s) =>
                          s.key === section.key
                            ? { ...s, heading: e.target.value }
                            : s
                        )
                      )
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Orange Highlight Words
                  </label>
                  <input
                    type="text"
                    value={section.heading_highlight}
                    onChange={(e) =>
                      setSections((prev) =>
                        prev.map((s) =>
                          s.key === section.key
                            ? { ...s, heading_highlight: e.target.value }
                            : s
                        )
                      )
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Description
                  </label>
                  <textarea
                    rows={2}
                    value={section.description}
                    onChange={(e) =>
                      setSections((prev) =>
                        prev.map((s) =>
                          s.key === section.key
                            ? { ...s, description: e.target.value }
                            : s
                        )
                      )
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => handleSaveSection(section)}
                  className="rounded-xl bg-[#0b1426] px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  Save Section
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === "media" && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="font-editorial text-lg font-bold text-[#0b1426]">
                Upload Media Asset
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Supports JPG, PNG, WebP, and AVIF up to 2 MB.
              </p>
              <label className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-xs font-semibold text-white hover:bg-orange-600">
                <Upload className="h-4 w-4" />
                <span>Choose Image</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/avif"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleUploadImage(f, () => {});
                  }}
                />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {media.map((asset) => (
                <div
                  key={asset.id}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset.url}
                    alt={asset.alt_text}
                    className="aspect-video w-full object-cover"
                  />
                  <div className="p-3">
                    <p className="truncate text-xs font-semibold text-slate-900">
                      {asset.filename}
                    </p>
                    <p className="mt-1 truncate font-mono text-[11px] text-slate-500">
                      {asset.url}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "seo" && (
          <div className="grid gap-6 md:grid-cols-3">
            {seoList.map((item) => (
              <div
                key={item.page_key}
                className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h2 className="font-editorial text-lg font-bold uppercase text-[#0b1426]">
                  {item.page_key} Page
                </h2>
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Meta Title
                  </label>
                  <input
                    type="text"
                    value={item.meta_title}
                    onChange={(e) =>
                      setSeoList((prev) =>
                        prev.map((s) =>
                          s.page_key === item.page_key
                            ? { ...s, meta_title: e.target.value }
                            : s
                        )
                      )
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Meta Description
                  </label>
                  <textarea
                    rows={3}
                    value={item.meta_description}
                    onChange={(e) =>
                      setSeoList((prev) =>
                        prev.map((s) =>
                          s.page_key === item.page_key
                            ? { ...s, meta_description: e.target.value }
                            : s
                        )
                      )
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => handleSaveSeo(item)}
                  className="rounded-xl bg-[#0b1426] px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  Save SEO
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === "enquiries" && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="font-editorial text-lg font-bold text-[#0b1426]">
              Demo Enquiries
            </h2>
            {initialEnquiries.length === 0 ? (
              <p className="mt-3 text-sm text-slate-500">
                No enquiries recorded in the local database yet. Demo requests
                are forwarded to{" "}
                <code className="font-mono">DEMO_WEBHOOK_URL</code> when
                configured.
              </p>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 text-slate-500">
                    <tr>
                      <th className="py-2 pr-4">Name</th>
                      <th className="py-2 pr-4">Contact</th>
                      <th className="py-2 pr-4">Business</th>
                      <th className="py-2 pr-4">Type</th>
                      <th className="py-2">Locations</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {initialEnquiries.map((enq) => (
                      <tr key={enq.id}>
                        <td className="py-2.5 pr-4 font-semibold">{enq.name}</td>
                        <td className="py-2.5 pr-4">{enq.contact}</td>
                        <td className="py-2.5 pr-4">{enq.business_name}</td>
                        <td className="py-2.5 pr-4">{enq.business_type}</td>
                        <td className="py-2.5">{enq.locations}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
