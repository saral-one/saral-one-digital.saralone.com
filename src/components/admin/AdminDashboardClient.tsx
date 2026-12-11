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
  Database,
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
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";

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
  dbEngine: "mysql" | "sqlite";
  initialVideos: VideoRecord[];
  initialFeatures: FeatureRecord[];
  initialSections: SiteSectionRecord[];
  initialSeo: SeoSettingRecord[];
  initialMedia: MediaAssetRecord[];
  initialEnquiries: DemoEnquiryRecord[];
}

export function AdminDashboardClient({
  adminEmail,
  dbEngine,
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

  async function handleUploadImage(file: File, onUrl: (url: string) => void) {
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

  async function handleDeleteMedia(asset: MediaAssetRecord) {
    const res = await fetch(`/api/admin/upload?id=${encodeURIComponent(asset.id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setMedia((prev) => prev.filter((m) => m.id !== asset.id));
      setNotice({ type: "ok", text: `Deleted ${asset.filename}` });
    }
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
    <div className="flex min-h-[calc(100vh-4rem)] flex-col bg-white lg:flex-row">
      {/* Midnight Navy Sidebar */}
      <aside className="flex w-full shrink-0 flex-col justify-between bg-[#0A1F4D] p-5 text-white lg:w-64 lg:p-6">
        <div>
          <BrandLogo variant="dark" showProductLabel={false} />
          <p className="mt-2 text-[11px] font-semibold uppercase tracking-widest text-slate-300">
            Saral Digital CMS
          </p>

          <nav aria-label="Admin Navigation" className="mt-7 flex gap-1.5 overflow-x-auto lg:flex-col">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`inline-flex shrink-0 items-center gap-2.5 rounded-[12px] px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-white text-[#0A1F4D]"
                      : "text-slate-200 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-6 hidden border-t border-white/15 pt-5 lg:block">
          <div className="flex items-center gap-2 text-[11px] text-slate-300">
            <Database className="h-3.5 w-3.5" />
            <span>
              {dbEngine === "mysql" ? "Hostinger MySQL" : "Local SQLite Dev"}
            </span>
          </div>
          <p className="mt-1 truncate text-xs text-slate-400">{adminEmail}</p>
        </div>
      </aside>

      {/* Main White Content Area */}
      <div className="min-w-0 flex-1 bg-white p-4 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E8ECF3] pb-5 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-heading text-2xl font-bold text-[#111827]">
              {navItems.find((n) => n.id === activeTab)?.label}
            </h1>
            <p className="mt-0.5 text-xs text-[#7D8796]">
              Manage Saral Digital content for digital.saralone.com
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-[12px] border border-[#E8ECF3] bg-[#F7F9FC] px-3.5 py-2 text-xs font-semibold text-[#111827] hover:bg-[#E8ECF3]"
            >
              <span>View Public Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <Button type="button" variant="secondary" size="sm" onClick={handleLogout}>
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </Button>
          </div>
        </div>

        {notice && (
          <div
            role="status"
            className={`mt-5 flex items-center gap-2 rounded-[14px] border px-4 py-3 text-sm font-medium ${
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
                  className="rounded-[20px] border border-[#E8ECF3] bg-[#F7F9FC] p-6 shadow-[0_8px_30px_rgba(15,23,42,0.04)]"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#7D8796]">
                    {stat.label}
                  </p>
                  <p className="font-heading mt-2 text-4xl font-bold text-[#0A1F4D]">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          )}

          {activeTab === "videos" && (
            <div className="grid gap-8 lg:grid-cols-12">
              <form
                onSubmit={handleSaveVideo}
                className="space-y-4 rounded-[20px] border border-[#E8ECF3] bg-[#F7F9FC] p-6 shadow-[0_8px_30px_rgba(15,23,42,0.04)] lg:col-span-5"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-heading text-lg font-bold text-[#111827]">
                    {editingVideoId ? "Edit Video" : "Add New Video"}
                  </h2>
                  {editingVideoId && (
                    <button
                      type="button"
                      onClick={resetVideoForm}
                      className="text-xs font-semibold text-[#7D8796] hover:text-[#111827]"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#111827]">
                    Video URL (YouTube or Instagram) *
                  </label>
                  <input
                    type="url"
                    required
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    placeholder="https://youtube.com/watch?v=... or https://instagram.com/reel/..."
                    className="mt-1 w-full rounded-[14px] border border-[#E8ECF3] bg-white px-3 py-2 text-sm focus:border-[#0A1F4D] focus:outline-none"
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
                  <label className="block text-xs font-semibold text-[#111827]">
                    Video Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={videoTitle}
                    onChange={(e) => setVideoTitle(e.target.value)}
                    className="mt-1 w-full rounded-[14px] border border-[#E8ECF3] bg-white px-3 py-2 text-sm focus:border-[#0A1F4D] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#111827]">
                    SEO Title (optional)
                  </label>
                  <input
                    type="text"
                    value={videoSeoTitle}
                    onChange={(e) => setVideoSeoTitle(e.target.value)}
                    className="mt-1 w-full rounded-[14px] border border-[#E8ECF3] bg-white px-3 py-2 text-sm focus:border-[#0A1F4D] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#111827]">
                    Description
                  </label>
                  <textarea
                    rows={2}
                    value={videoDesc}
                    onChange={(e) => setVideoDesc(e.target.value)}
                    className="mt-1 w-full rounded-[14px] border border-[#E8ECF3] bg-white px-3 py-2 text-sm focus:border-[#0A1F4D] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#111827]">
                      Category
                    </label>
                    <input
                      type="text"
                      value={videoCategory}
                      onChange={(e) => setVideoCategory(e.target.value)}
                      className="mt-1 w-full rounded-[14px] border border-[#E8ECF3] bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#111827]">
                      Duration (optional)
                    </label>
                    <input
                      type="text"
                      value={videoDuration}
                      onChange={(e) => setVideoDuration(e.target.value)}
                      placeholder="e.g., 2:15"
                      className="mt-1 w-full rounded-[14px] border border-[#E8ECF3] bg-white px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#111827]">
                    Thumbnail URL (auto-filled for YouTube or upload)
                  </label>
                  <div className="mt-1 flex gap-2">
                    <input
                      type="text"
                      value={videoThumb}
                      onChange={(e) => setVideoThumb(e.target.value)}
                      placeholder={
                        detectedUrl?.autoThumbnailUrl || "/api/media/..."
                      }
                      className="w-full rounded-[14px] border border-[#E8ECF3] bg-white px-3 py-2 text-sm"
                    />
                    <label className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-[12px] border border-[#E8ECF3] bg-white px-3 py-2 text-xs font-semibold text-[#0A1F4D] hover:bg-[#EEF2FA]">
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
                    <label className="block text-xs font-semibold text-[#111827]">
                      Display Order
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={videoOrder}
                      onChange={(e) => setVideoOrder(Number(e.target.value))}
                      className="mt-1 w-full rounded-[14px] border border-[#E8ECF3] bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#111827]">
                      Status
                    </label>
                    <select
                      value={videoStatus}
                      onChange={(e) =>
                        setVideoStatus(e.target.value as "published" | "draft")
                      }
                      className="mt-1 w-full rounded-[14px] border border-[#E8ECF3] bg-white px-3 py-2 text-sm"
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>
                </div>

                <label className="flex items-center gap-2 text-xs font-semibold text-[#111827]">
                  <input
                    type="checkbox"
                    checked={videoFeatured}
                    onChange={(e) => setVideoFeatured(e.target.checked)}
                    className="h-4 w-4 rounded border-[#E8ECF3]"
                  />
                  <span>Featured video</span>
                </label>

                {detectedUrl?.valid && detectedUrl.embedUrl && (
                  <div className="rounded-[14px] border border-[#E8ECF3] bg-white p-3">
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#7D8796]">
                      Embed Preview
                    </p>
                    <div className="aspect-video overflow-hidden rounded-[10px] bg-black">
                      <iframe
                        src={detectedUrl.embedUrl}
                        title="Embed preview"
                        className="h-full w-full border-0"
                      />
                    </div>
                  </div>
                )}

                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  loading={savingVideo}
                  className="w-full"
                >
                  <Plus className="h-4 w-4" />
                  <span>{editingVideoId ? "Update Video" : "Save Video"}</span>
                </Button>
              </form>

              <div className="space-y-4 lg:col-span-7">
                <div className="flex flex-col gap-3 rounded-[20px] border border-[#E8ECF3] bg-[#F7F9FC] p-4 sm:flex-row sm:items-center sm:justify-between">
                  <input
                    type="search"
                    placeholder="Search videos..."
                    value={videoSearch}
                    onChange={(e) => setVideoSearch(e.target.value)}
                    className="rounded-[14px] border border-[#E8ECF3] bg-white px-3 py-2 text-sm sm:w-64"
                  />
                  <select
                    value={videoFilterCat}
                    onChange={(e) => setVideoFilterCat(e.target.value)}
                    className="rounded-[14px] border border-[#E8ECF3] bg-white px-3 py-2 text-sm"
                  >
                    {videoCategories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                {filteredVideos.length === 0 ? (
                  <div className="rounded-[20px] border border-dashed border-[#E8ECF3] bg-[#F7F9FC] p-10 text-center text-sm text-[#7D8796]">
                    No videos found. Add a YouTube or Instagram video URL on the
                    left to publish it.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredVideos.map((v) => (
                      <div
                        key={v.id}
                        className="flex flex-col justify-between gap-4 rounded-[20px] border border-[#E8ECF3] bg-white p-4 shadow-[0_8px_30px_rgba(15,23,42,0.04)] sm:flex-row sm:items-center"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`rounded-[8px] px-2 py-0.5 text-[10px] font-bold uppercase ${
                                v.status === "published"
                                  ? "bg-emerald-50 text-emerald-700"
                                  : "bg-[#F7F9FC] text-[#7D8796]"
                              }`}
                            >
                              {v.status}
                            </span>
                            <span className="rounded-[8px] bg-[#EEF2FA] px-2 py-0.5 text-[10px] font-bold uppercase text-[#0A1F4D]">
                              {v.platform}
                            </span>
                            <span className="text-xs text-[#7D8796]">
                              Order: {v.display_order}
                            </span>
                          </div>
                          <p className="mt-1.5 truncate font-semibold text-[#111827]">
                            {v.title}
                          </p>
                          <p className="truncate text-xs text-[#7D8796]">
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
                            className="rounded-[12px] border border-[#E8ECF3] p-2 text-[#4B5563] hover:bg-[#F7F9FC]"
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
                            className="rounded-[12px] border border-[#E8ECF3] p-2 text-[#4B5563] hover:bg-[#F7F9FC]"
                          >
                            <Edit3 className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteVideo(v)}
                            title="Delete"
                            className="rounded-[12px] border border-red-200 p-2 text-red-600 hover:bg-red-50"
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
                    className="flex flex-col justify-between gap-3 rounded-[20px] border border-[#E8ECF3] bg-white p-4 shadow-[0_8px_30px_rgba(15,23,42,0.04)] sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-[8px] px-2 py-0.5 text-[10px] font-bold uppercase ${
                            f.status === "published"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-[#F7F9FC] text-[#7D8796]"
                          }`}
                        >
                          {f.status}
                        </span>
                        <span className="text-[11px] font-semibold uppercase text-[#7D8796]">
                          {f.category}
                        </span>
                        {!f.is_verified_capability && (
                          <span className="rounded-[8px] bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                            Requires Capability Confirmation
                          </span>
                        )}
                      </div>
                      <p className="mt-1 font-semibold text-[#111827]">
                        {f.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#4B5563]">
                        {f.description}
                      </p>
                    </div>

                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setEditingFeature(f)}
                    >
                      Edit Card
                    </Button>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-5">
                {editingFeature ? (
                  <form
                    onSubmit={handleSaveFeature}
                    className="space-y-4 rounded-[20px] border border-[#E8ECF3] bg-[#F7F9FC] p-6"
                  >
                    <h2 className="font-heading text-lg font-bold text-[#111827]">
                      Edit Feature: {editingFeature.slug}
                    </h2>

                    <div>
                      <label className="block text-xs font-semibold text-[#111827]">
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
                        className="mt-1 w-full rounded-[14px] border border-[#E8ECF3] bg-white px-3 py-2 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#111827]">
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
                        className="mt-1 w-full rounded-[14px] border border-[#E8ECF3] bg-white px-3 py-2 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#111827]">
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
                        className="mt-1 w-full rounded-[14px] border border-[#E8ECF3] bg-white px-3 py-2 text-sm"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-[#111827]">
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
                          className="mt-1 w-full rounded-[14px] border border-[#E8ECF3] bg-white px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#111827]">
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
                          className="mt-1 w-full rounded-[14px] border border-[#E8ECF3] bg-white px-3 py-2 text-sm"
                        >
                          <option value="published">Published</option>
                          <option value="draft">Draft</option>
                        </select>
                      </div>
                    </div>

                    <label className="flex items-start gap-2 rounded-[14px] border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
                      <input
                        type="checkbox"
                        checked={editingFeature.is_verified_capability}
                        onChange={(e) =>
                          setEditingFeature({
                            ...editingFeature,
                            is_verified_capability: e.target.checked,
                          })
                        }
                        className="mt-0.5 h-4 w-4 rounded border-[#E8ECF3]"
                      />
                      <span>
                        I confirm this capability is genuinely supported in
                        Saral Digital (required before publishing).
                      </span>
                    </label>

                    <div className="flex gap-2">
                      <Button type="submit" variant="primary" size="md" className="flex-1">
                        Save Feature
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="md"
                        onClick={() => setEditingFeature(null)}
                      >
                        Cancel
                      </Button>
                    </div>
                  </form>
                ) : (
                  <div className="rounded-[20px] border border-dashed border-[#E8ECF3] bg-[#F7F9FC] p-8 text-center text-sm text-[#7D8796]">
                    Select a feature card on the left to edit its copy, order,
                    or publish status.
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
                  className="space-y-3 rounded-[20px] border border-[#E8ECF3] bg-[#F7F9FC] p-6"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-heading text-lg font-bold capitalize text-[#111827]">
                      {section.key.replace("_", " ")}
                    </h2>
                    <label className="flex items-center gap-2 text-xs font-semibold text-[#111827]">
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
                    <label className="block text-xs font-semibold text-[#111827]">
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
                      className="mt-1 w-full rounded-[14px] border border-[#E8ECF3] bg-white px-3 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#111827]">
                      Highlighted Words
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
                      className="mt-1 w-full rounded-[14px] border border-[#E8ECF3] bg-white px-3 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#111827]">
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
                      className="mt-1 w-full rounded-[14px] border border-[#E8ECF3] bg-white px-3 py-2 text-sm"
                    />
                  </div>

                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    onClick={() => handleSaveSection(section)}
                  >
                    Save Section
                  </Button>
                </div>
              ))}
            </div>
          )}

          {activeTab === "media" && (
            <div className="space-y-6">
              <div className="rounded-[20px] border border-[#E8ECF3] bg-[#F7F9FC] p-6">
                <h2 className="font-heading text-lg font-bold text-[#111827]">
                  Upload Media Asset (Hostinger Storage)
                </h2>
                <p className="mt-1 text-xs text-[#4B5563]">
                  Supports JPG, PNG, WebP, and AVIF up to 2 MB. Stored outside
                  the build directory via <code className="font-mono">UPLOAD_DIR</code>.
                </p>
                <label className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-[12px] bg-[#0A1F4D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#102C68]">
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
                    className="overflow-hidden rounded-[20px] border border-[#E8ECF3] bg-white shadow-[0_8px_30px_rgba(15,23,42,0.04)]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={asset.url}
                      alt={asset.alt_text}
                      className="aspect-video w-full object-cover"
                    />
                    <div className="flex items-center justify-between gap-2 p-3">
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-[#111827]">
                          {asset.filename}
                        </p>
                        <p className="mt-0.5 truncate font-mono text-[11px] text-[#7D8796]">
                          {asset.url}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteMedia(asset)}
                        title="Delete media"
                        className="rounded-[8px] border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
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
                  className="space-y-3 rounded-[20px] border border-[#E8ECF3] bg-[#F7F9FC] p-6"
                >
                  <h2 className="font-heading text-lg font-bold uppercase text-[#111827]">
                    {item.page_key} Page
                  </h2>
                  <div>
                    <label className="block text-xs font-semibold text-[#111827]">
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
                      className="mt-1 w-full rounded-[14px] border border-[#E8ECF3] bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#111827]">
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
                      className="mt-1 w-full rounded-[14px] border border-[#E8ECF3] bg-white px-3 py-2 text-sm"
                    />
                  </div>
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    onClick={() => handleSaveSeo(item)}
                  >
                    Save SEO
                  </Button>
                </div>
              ))}
            </div>
          )}

          {activeTab === "enquiries" && (
            <div className="rounded-[20px] border border-[#E8ECF3] bg-[#F7F9FC] p-6">
              <h2 className="font-heading text-lg font-bold text-[#111827]">
                Demo Enquiries
              </h2>
              {initialEnquiries.length === 0 ? (
                <p className="mt-3 text-sm text-[#4B5563]">
                  No enquiries recorded in the database yet. Demo requests are
                  forwarded to <code className="font-mono">DEMO_WEBHOOK_URL</code>{" "}
                  when configured.
                </p>
              ) : (
                <div className="mt-4 overflow-x-auto rounded-[14px] border border-[#E8ECF3] bg-white p-3">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-[#E8ECF3] text-[#7D8796]">
                      <tr>
                        <th className="py-2 pr-4">Name</th>
                        <th className="py-2 pr-4">Contact</th>
                        <th className="py-2 pr-4">Business</th>
                        <th className="py-2 pr-4">Type</th>
                        <th className="py-2">Locations</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E8ECF3]">
                      {initialEnquiries.map((enq) => (
                        <tr key={enq.id}>
                          <td className="py-2.5 pr-4 font-semibold text-[#111827]">
                            {enq.name}
                          </td>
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
    </div>
  );
}
