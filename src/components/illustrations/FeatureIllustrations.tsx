import Image from "next/image";

const suppliedArtworkByKey: Record<string, { src: string; isSvg?: boolean }> = {
  gbp: { src: "/images/gui/google-profile-growth.webp" },
  facebook: { src: "/images/gui/facebook-automation.webp" },
  instagram: { src: "/images/gui/instagram-automation.webp" },
  website: { src: "/images/gui/card.svg", isSvg: true },
  "local-seo": { src: "/images/gui/aeo-geo.webp" },
  "ai-content": { src: "/images/gui/social-planner.webp" },
  reviews: { src: "/images/gui/review-booster.webp" },
  "ai-automation": { src: "/images/gui/ai-agent-autopilot.webp" },
  appointments: { src: "/images/gui/appointment-scheduling.webp" },
  "digital-card": { src: "/images/gui/nfc-smart-card.webp" },
  "links-page": { src: "/images/gui/bio-link.webp" },
  "digital-menu": { src: "/images/gui/smart-menu.webp" },
};

interface FeatureIllustrationProps {
  illustrationKey: string;
  accentTheme?: string;
  title: string;
  size?: "default" | "compact";
}

export function FeatureIllustration({
  illustrationKey,
  title,
  size = "default",
}: FeatureIllustrationProps) {
  const isCompact = size === "compact";
  const boxSizeClass = isCompact
    ? "h-28 w-28 sm:h-32 sm:w-32"
    : "h-44 w-44 sm:h-52 sm:w-52";

  if (illustrationKey.startsWith("/") || illustrationKey.startsWith("http")) {
    return (
      <div
        className={`relative mx-auto flex ${boxSizeClass} items-center justify-center overflow-hidden rounded-[18px] bg-[#F7F9FC]`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={illustrationKey}
          alt={`${title} illustration`}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  const asset =
    suppliedArtworkByKey[illustrationKey] ?? suppliedArtworkByKey.gbp;

  if (asset.isSvg) {
    return (
      <div
        className={`relative mx-auto flex ${boxSizeClass} items-center justify-center`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset.src}
          alt={`${title} illustration`}
          width={480}
          height={480}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative mx-auto flex ${boxSizeClass} items-center justify-center`}
    >
      <Image
        src={asset.src}
        alt={`${title} illustration`}
        width={480}
        height={480}
        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
      />
    </div>
  );
}
