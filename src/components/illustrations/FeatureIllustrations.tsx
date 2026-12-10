import {
  MapPin,
  Star,
  ThumbsUp,
  Heart,
  MessageCircle,
  Globe,
  Search,
  Sparkles,
  QrCode,
  Zap,
  Calendar,
  UserCheck,
  Link2,
  Utensils,
} from "lucide-react";

const themeGradients: Record<string, string> = {
  blue: "from-blue-100 via-sky-50 to-indigo-100",
  orange: "from-orange-100 via-amber-50 to-rose-100",
  purple: "from-purple-100 via-fuchsia-50 to-indigo-100",
  pink: "from-pink-100 via-rose-50 to-orange-100",
  teal: "from-teal-100 via-emerald-50 to-sky-100",
  indigo: "from-indigo-100 via-blue-50 to-purple-100",
};

interface FeatureIllustrationProps {
  illustrationKey: string;
  accentTheme?: string;
  title: string;
}

export function FeatureIllustration({
  illustrationKey,
  accentTheme = "blue",
  title,
}: FeatureIllustrationProps) {
  // Support custom uploaded image URLs if set via Admin Panel
  if (illustrationKey.startsWith("/") || illustrationKey.startsWith("http")) {
    return (
      <div className="relative mx-auto flex h-44 w-44 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-slate-100 to-slate-200 p-3 shadow-inner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={illustrationKey}
          alt={`${title} illustration`}
          className="h-full w-full rounded-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  const gradient = themeGradients[accentTheme] || themeGradients.blue;

  return (
    <div
      className={`relative mx-auto flex h-44 w-44 items-center justify-center rounded-full bg-gradient-to-br ${gradient} p-4 shadow-inner transition-transform duration-500 group-hover:scale-[1.03]`}
      aria-hidden="true"
    >
      {/* Decorative subtle particles */}
      <span className="absolute left-5 top-6 h-2 w-2 rounded-full bg-white/80 shadow-sm" />
      <span className="absolute bottom-6 right-5 h-2.5 w-2.5 rounded-full bg-orange-400/50" />
      <span className="absolute right-7 top-4 h-1.5 w-1.5 rounded-full bg-slate-900/20" />

      {illustrationKey === "gbp" && (
        <div className="relative flex w-32 flex-col gap-1.5 rounded-2xl border border-white/80 bg-white/95 p-2.5 shadow-lg transition-transform duration-500 group-hover:-translate-y-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-white">
                <MapPin className="h-3 w-3" />
              </span>
              <span className="h-2 w-14 rounded-full bg-slate-800/80" />
            </div>
            <span className="rounded bg-emerald-50 px-1 py-0.5 text-[8px] font-bold text-emerald-700">
              LIVE
            </span>
          </div>
          <div className="flex items-center gap-0.5 text-amber-400">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="h-2.5 w-2.5 fill-current" />
            ))}
          </div>
          <div className="space-y-1 pt-0.5">
            <div className="h-1.5 w-full rounded-full bg-blue-100">
              <div className="h-1.5 w-4/5 rounded-full bg-blue-600" />
            </div>
            <div className="h-1.5 w-full rounded-full bg-orange-100">
              <div className="h-1.5 w-3/5 rounded-full bg-orange-500" />
            </div>
          </div>
        </div>
      )}

      {illustrationKey === "facebook" && (
        <div className="relative flex w-32 flex-col gap-2 rounded-2xl border border-white/80 bg-white/95 p-2.5 shadow-lg transition-transform duration-500 group-hover:-translate-y-1">
          <div className="flex items-center gap-1.5">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-[9px] font-bold text-white">
              f
            </span>
            <div className="space-y-1">
              <div className="h-1.5 w-14 rounded-full bg-slate-800/80" />
              <div className="h-1 w-9 rounded-full bg-slate-300" />
            </div>
          </div>
          <div className="h-10 rounded-lg bg-gradient-to-r from-indigo-500/15 to-blue-500/20 p-1.5">
            <div className="h-1.5 w-16 rounded-full bg-indigo-900/30" />
            <div className="mt-1 h-1.5 w-10 rounded-full bg-indigo-900/20" />
          </div>
          <div className="flex items-center justify-between text-indigo-600">
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-1.5 py-0.5 text-[8px] font-bold">
              <ThumbsUp className="h-2.5 w-2.5" /> Auto-post
            </span>
            <MessageCircle className="h-3 w-3 text-slate-400" />
          </div>
        </div>
      )}

      {illustrationKey === "instagram" && (
        <div className="relative flex h-32 w-24 flex-col justify-between rounded-2xl border-2 border-slate-800 bg-white p-2 shadow-lg transition-transform duration-500 group-hover:-translate-y-1">
          <div className="mx-auto h-1 w-8 rounded-full bg-slate-200" />
          <div className="h-16 rounded-xl bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600 p-2 text-white shadow-inner">
            <div className="flex h-full items-end justify-between">
              <span className="rounded bg-black/30 px-1 py-0.5 text-[7px] font-semibold">
                REEL
              </span>
              <Heart className="h-3 w-3 fill-white" />
            </div>
          </div>
          <div className="flex items-center justify-between px-0.5">
            <div className="h-1.5 w-10 rounded-full bg-slate-200" />
            <MessageCircle className="h-2.5 w-2.5 text-pink-500" />
          </div>
        </div>
      )}

      {illustrationKey === "website" && (
        <div className="relative flex w-32 flex-col overflow-hidden rounded-xl border border-white/90 bg-white shadow-lg transition-transform duration-500 group-hover:-translate-y-1">
          <div className="flex items-center gap-1 border-b border-slate-100 bg-slate-50 px-2 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="ml-1 flex items-center gap-0.5 rounded bg-white px-1 py-0.5 text-[7px] font-mono text-slate-500">
              <Globe className="h-2 w-2 text-teal-600" /> yoursite.com
            </span>
          </div>
          <div className="space-y-1.5 p-2.5">
            <div className="h-6 rounded-md bg-gradient-to-r from-teal-500/20 to-blue-500/20" />
            <div className="grid grid-cols-2 gap-1">
              <div className="h-5 rounded bg-slate-100" />
              <div className="h-5 rounded bg-orange-50" />
            </div>
          </div>
        </div>
      )}

      {illustrationKey === "local-seo" && (
        <div className="relative flex w-32 flex-col gap-2 rounded-2xl border border-white/80 bg-white/95 p-2.5 shadow-lg transition-transform duration-500 group-hover:-translate-y-1">
          <div className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2 py-1">
            <Search className="h-2.5 w-2.5 text-orange-500" />
            <div className="h-1.5 w-14 rounded-full bg-slate-300" />
          </div>
          <div className="flex items-end justify-between gap-1 px-1 pt-1">
            <div className="h-5 w-4 rounded-t bg-orange-200" />
            <div className="h-8 w-4 rounded-t bg-orange-300" />
            <div className="h-6 w-4 rounded-t bg-blue-200" />
            <div className="h-11 w-4 rounded-t bg-orange-500" />
          </div>
        </div>
      )}

      {illustrationKey === "ai-content" && (
        <div className="relative flex w-32 flex-col gap-2 rounded-2xl border border-white/80 bg-white/95 p-2.5 shadow-lg transition-transform duration-500 group-hover:-translate-y-1">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-full bg-purple-100 px-1.5 py-0.5 text-[8px] font-bold text-purple-700">
              <Sparkles className="h-2.5 w-2.5" /> AI Draft
            </span>
            <span className="h-2 w-2 rounded-full bg-purple-500" />
          </div>
          <div className="space-y-1.5 rounded-lg bg-purple-50/70 p-2">
            <div className="h-1.5 w-full rounded-full bg-purple-300/80" />
            <div className="h-1.5 w-5/6 rounded-full bg-purple-200" />
            <div className="h-1.5 w-2/3 rounded-full bg-orange-300/80" />
          </div>
        </div>
      )}

      {illustrationKey === "reviews" && (
        <div className="relative flex w-32 flex-col gap-2 rounded-2xl border border-white/80 bg-white/95 p-2.5 shadow-lg transition-transform duration-500 group-hover:-translate-y-1">
          <div className="flex items-center justify-between">
            <div className="flex gap-0.5 text-amber-400">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="h-2.5 w-2.5 fill-current" />
              ))}
            </div>
            <QrCode className="h-4 w-4 text-slate-700" />
          </div>
          <div className="rounded-lg border border-slate-100 bg-slate-50 p-1.5">
            <div className="h-1.5 w-16 rounded-full bg-slate-700/70" />
            <div className="mt-1 h-1.5 w-12 rounded-full bg-slate-300" />
          </div>
        </div>
      )}

      {illustrationKey === "ai-automation" && (
        <div className="relative flex w-32 flex-col gap-2 rounded-2xl border border-white/80 bg-white/95 p-2.5 shadow-lg transition-transform duration-500 group-hover:-translate-y-1">
          <div className="flex items-center justify-between rounded-lg bg-blue-50 px-2 py-1">
            <span className="text-[8px] font-bold text-blue-800">Schedule</span>
            <Zap className="h-3 w-3 text-orange-500" />
          </div>
          <div className="mx-auto h-3 w-0.5 bg-slate-200" />
          <div className="flex items-center justify-between rounded-lg bg-slate-900 px-2 py-1 text-white">
            <span className="text-[8px] font-semibold">Auto-Publish</span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </div>
        </div>
      )}

      {illustrationKey === "appointments" && (
        <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-white shadow-lg">
          <Calendar className="h-10 w-10 text-teal-600" />
        </div>
      )}
      {illustrationKey === "digital-card" && (
        <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-white shadow-lg">
          <UserCheck className="h-10 w-10 text-indigo-600" />
        </div>
      )}
      {illustrationKey === "links-page" && (
        <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-white shadow-lg">
          <Link2 className="h-10 w-10 text-pink-600" />
        </div>
      )}
      {illustrationKey === "digital-menu" && (
        <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-white shadow-lg">
          <Utensils className="h-10 w-10 text-orange-600" />
        </div>
      )}
    </div>
  );
}
