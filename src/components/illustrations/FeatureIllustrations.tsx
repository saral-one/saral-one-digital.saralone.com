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
  blue: "from-[#EEF2FA] via-[#E0E7FF] to-[#DBEAFE]",
  orange: "from-[#EEF2FA] via-[#E0E7FF] to-[#EDE9FE]",
  purple: "from-[#F3F0FF] via-[#EDE9FE] to-[#E0E7FF]",
  pink: "from-[#EEF2FF] via-[#F3E8FF] to-[#E0E7FF]",
  teal: "from-[#EFF6FF] via-[#E0F2FE] to-[#EEF2FF]",
  indigo: "from-[#E0E7FF] via-[#EEF2FA] to-[#F3F0FF]",
};

interface FeatureIllustrationProps {
  illustrationKey: string;
  accentTheme?: string;
  title: string;
  size?: "default" | "compact";
}

export function FeatureIllustration({
  illustrationKey,
  accentTheme = "blue",
  title,
  size = "default",
}: FeatureIllustrationProps) {
  const isCompact = size === "compact";
  const circleSizeClass = isCompact
    ? "h-20 w-20 p-2 sm:h-28 sm:w-28 sm:p-2.5"
    : "h-44 w-44 p-4";
  const innerScaleClass = isCompact ? "scale-[0.58] sm:scale-[0.78]" : "";

  if (illustrationKey.startsWith("/") || illustrationKey.startsWith("http")) {
    return (
      <div
        className={`relative mx-auto flex ${circleSizeClass} items-center justify-center overflow-hidden rounded-full bg-[#F7F9FC] shadow-inner`}
      >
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
      className={`relative mx-auto flex ${circleSizeClass} items-center justify-center rounded-full bg-gradient-to-br ${gradient} shadow-inner transition-transform duration-500 group-hover:scale-[1.03]`}
      aria-hidden="true"
    >
      <div className={`flex items-center justify-center ${innerScaleClass}`}>
      {/* Subtle decorative particles */}
      <span className="absolute left-5 top-6 h-2 w-2 rounded-full bg-white/90 shadow-sm" />
      <span className="absolute bottom-6 right-5 h-2.5 w-2.5 rounded-full bg-[#0A1F4D]/20" />
      <span className="absolute right-7 top-4 h-1.5 w-1.5 rounded-full bg-[#102C68]/25" />

      {illustrationKey === "gbp" && (
        <div className="relative flex w-32 flex-col gap-1.5 rounded-[16px] border border-[#E8ECF3] bg-white p-2.5 shadow-[0_8px_30px_rgba(15,23,42,0.06)] transition-transform duration-500 group-hover:-translate-y-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0A1F4D] text-white">
                <MapPin className="h-3 w-3" />
              </span>
              <span className="h-2 w-14 rounded-full bg-[#111827]/75" />
            </div>
            <span className="rounded-[6px] bg-[#EEF2FA] px-1 py-0.5 text-[8px] font-bold text-[#0A1F4D]">
              LIVE
            </span>
          </div>
          <div className="flex items-center gap-0.5 text-[#0A1F4D]">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="h-2.5 w-2.5 fill-current" />
            ))}
          </div>
          <div className="space-y-1 pt-0.5">
            <div className="h-1.5 w-full rounded-full bg-[#E8ECF3]">
              <div className="h-1.5 w-4/5 rounded-full bg-[#0A1F4D]" />
            </div>
            <div className="h-1.5 w-full rounded-full bg-[#E8ECF3]">
              <div className="h-1.5 w-3/5 rounded-full bg-indigo-500" />
            </div>
          </div>
        </div>
      )}

      {illustrationKey === "facebook" && (
        <div className="relative flex w-32 flex-col gap-2 rounded-[16px] border border-[#E8ECF3] bg-white p-2.5 shadow-[0_8px_30px_rgba(15,23,42,0.06)] transition-transform duration-500 group-hover:-translate-y-1">
          <div className="flex items-center gap-1.5">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0A1F4D] text-[9px] font-bold text-white">
              f
            </span>
            <div className="space-y-1">
              <div className="h-1.5 w-14 rounded-full bg-[#111827]/75" />
              <div className="h-1 w-9 rounded-full bg-[#7D8796]/50" />
            </div>
          </div>
          <div className="h-10 rounded-[10px] bg-gradient-to-r from-[#EEF2FA] to-indigo-100 p-1.5">
            <div className="h-1.5 w-16 rounded-full bg-[#0A1F4D]/30" />
            <div className="mt-1 h-1.5 w-10 rounded-full bg-[#0A1F4D]/20" />
          </div>
          <div className="flex items-center justify-between text-[#0A1F4D]">
            <span className="inline-flex items-center gap-1 rounded-[6px] bg-[#F7F9FC] px-1.5 py-0.5 text-[8px] font-bold">
              <ThumbsUp className="h-2.5 w-2.5" /> Auto-post
            </span>
            <MessageCircle className="h-3 w-3 text-[#7D8796]" />
          </div>
        </div>
      )}

      {illustrationKey === "instagram" && (
        <div className="relative flex h-32 w-24 flex-col justify-between rounded-[18px] border-2 border-[#0A1F4D] bg-white p-2 shadow-[0_8px_30px_rgba(15,23,42,0.06)] transition-transform duration-500 group-hover:-translate-y-1">
          <div className="mx-auto h-1 w-8 rounded-full bg-[#E8ECF3]" />
          <div className="h-16 rounded-[12px] bg-gradient-to-tr from-[#0A1F4D] via-indigo-600 to-purple-500 p-2 text-white shadow-inner">
            <div className="flex h-full items-end justify-between">
              <span className="rounded-[6px] bg-black/30 px-1 py-0.5 text-[7px] font-semibold">
                REEL
              </span>
              <Heart className="h-3 w-3 fill-white" />
            </div>
          </div>
          <div className="flex items-center justify-between px-0.5">
            <div className="h-1.5 w-10 rounded-full bg-[#E8ECF3]" />
            <MessageCircle className="h-2.5 w-2.5 text-[#0A1F4D]" />
          </div>
        </div>
      )}

      {illustrationKey === "website" && (
        <div className="relative flex w-32 flex-col overflow-hidden rounded-[14px] border border-[#E8ECF3] bg-white shadow-[0_8px_30px_rgba(15,23,42,0.06)] transition-transform duration-500 group-hover:-translate-y-1">
          <div className="flex items-center gap-1 border-b border-[#E8ECF3] bg-[#F7F9FC] px-2 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7D8796]/50" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#7D8796]/50" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#0A1F4D]/70" />
            <span className="ml-1 flex items-center gap-0.5 rounded bg-white px-1 py-0.5 font-mono text-[7px] text-[#4B5563]">
              <Globe className="h-2 w-2 text-[#0A1F4D]" /> yoursite.com
            </span>
          </div>
          <div className="space-y-1.5 p-2.5">
            <div className="h-6 rounded-[8px] bg-gradient-to-r from-[#EEF2FA] to-indigo-100" />
            <div className="grid grid-cols-2 gap-1">
              <div className="h-5 rounded-[6px] bg-[#F7F9FC]" />
              <div className="h-5 rounded-[6px] bg-[#EEF2FA]" />
            </div>
          </div>
        </div>
      )}

      {illustrationKey === "local-seo" && (
        <div className="relative flex w-32 flex-col gap-2 rounded-[16px] border border-[#E8ECF3] bg-white p-2.5 shadow-[0_8px_30px_rgba(15,23,42,0.06)] transition-transform duration-500 group-hover:-translate-y-1">
          <div className="flex items-center gap-1.5 rounded-[10px] border border-[#E8ECF3] bg-[#F7F9FC] px-2 py-1">
            <Search className="h-2.5 w-2.5 text-[#0A1F4D]" />
            <div className="h-1.5 w-14 rounded-full bg-[#7D8796]/40" />
          </div>
          <div className="flex items-end justify-between gap-1 px-1 pt-1">
            <div className="h-5 w-4 rounded-t bg-[#E8ECF3]" />
            <div className="h-8 w-4 rounded-t bg-indigo-200" />
            <div className="h-6 w-4 rounded-t bg-blue-200" />
            <div className="h-11 w-4 rounded-t bg-[#0A1F4D]" />
          </div>
        </div>
      )}

      {illustrationKey === "ai-content" && (
        <div className="relative flex w-32 flex-col gap-2 rounded-[16px] border border-[#E8ECF3] bg-white p-2.5 shadow-[0_8px_30px_rgba(15,23,42,0.06)] transition-transform duration-500 group-hover:-translate-y-1">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 rounded-[6px] bg-[#EEF2FA] px-1.5 py-0.5 text-[8px] font-bold text-[#0A1F4D]">
              <Sparkles className="h-2.5 w-2.5" /> AI Draft
            </span>
            <span className="h-2 w-2 rounded-full bg-indigo-500" />
          </div>
          <div className="space-y-1.5 rounded-[10px] bg-[#F7F9FC] p-2">
            <div className="h-1.5 w-full rounded-full bg-[#0A1F4D]/30" />
            <div className="h-1.5 w-5/6 rounded-full bg-indigo-300/70" />
            <div className="h-1.5 w-2/3 rounded-full bg-[#7D8796]/40" />
          </div>
        </div>
      )}

      {illustrationKey === "reviews" && (
        <div className="relative flex w-32 flex-col gap-2 rounded-[16px] border border-[#E8ECF3] bg-white p-2.5 shadow-[0_8px_30px_rgba(15,23,42,0.06)] transition-transform duration-500 group-hover:-translate-y-1">
          <div className="flex items-center justify-between">
            <div className="flex gap-0.5 text-[#0A1F4D]">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="h-2.5 w-2.5 fill-current" />
              ))}
            </div>
            <QrCode className="h-4 w-4 text-[#0A1F4D]" />
          </div>
          <div className="rounded-[10px] border border-[#E8ECF3] bg-[#F7F9FC] p-1.5">
            <div className="h-1.5 w-16 rounded-full bg-[#111827]/65" />
            <div className="mt-1 h-1.5 w-12 rounded-full bg-[#7D8796]/40" />
          </div>
        </div>
      )}

      {illustrationKey === "ai-automation" && (
        <div className="relative flex w-32 flex-col gap-2 rounded-[16px] border border-[#E8ECF3] bg-white p-2.5 shadow-[0_8px_30px_rgba(15,23,42,0.06)] transition-transform duration-500 group-hover:-translate-y-1">
          <div className="flex items-center justify-between rounded-[8px] bg-[#F7F9FC] px-2 py-1">
            <span className="text-[8px] font-bold text-[#0A1F4D]">Schedule</span>
            <Zap className="h-3 w-3 text-[#0A1F4D]" />
          </div>
          <div className="mx-auto h-3 w-0.5 bg-[#E8ECF3]" />
          <div className="flex items-center justify-between rounded-[8px] bg-[#0A1F4D] px-2 py-1 text-white">
            <span className="text-[8px] font-semibold">Auto-Publish</span>
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-300" />
          </div>
        </div>
      )}

      {illustrationKey === "appointments" && (
        <div className="flex h-24 w-24 items-center justify-center rounded-[20px] bg-white shadow-[0_8px_30px_rgba(15,23,42,0.06)]">
          <Calendar className="h-10 w-10 text-[#0A1F4D]" />
        </div>
      )}
      {illustrationKey === "digital-card" && (
        <div className="flex h-24 w-24 items-center justify-center rounded-[20px] bg-white shadow-[0_8px_30px_rgba(15,23,42,0.06)]">
          <UserCheck className="h-10 w-10 text-[#0A1F4D]" />
        </div>
      )}
      {illustrationKey === "links-page" && (
        <div className="flex h-24 w-24 items-center justify-center rounded-[20px] bg-white shadow-[0_8px_30px_rgba(15,23,42,0.06)]">
          <Link2 className="h-10 w-10 text-[#0A1F4D]" />
        </div>
      )}
      {illustrationKey === "digital-menu" && (
        <div className="flex h-24 w-24 items-center justify-center rounded-[20px] bg-white shadow-[0_8px_30px_rgba(15,23,42,0.06)]">
          <Utensils className="h-10 w-10 text-[#0A1F4D]" />
        </div>
      )}
      </div>
    </div>
  );
}
