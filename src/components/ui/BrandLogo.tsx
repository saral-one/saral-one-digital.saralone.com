import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

interface BrandLogoProps {
  variant?: "light" | "dark";
  linkToParent?: boolean;
  showProductLabel?: boolean;
}

export function BrandLogo({
  variant = "light",
  linkToParent = false,
  showProductLabel = true,
}: BrandLogoProps) {
  const isDark = variant === "dark";

  const logoContent = (
    <span className="inline-flex items-center gap-3">
      <span
        className={`inline-flex items-center rounded-[10px] ${
          isDark ? "bg-white px-2.5 py-1.5" : ""
        }`}
      >
        <Image
          src="/brand/saral-one-logo.webp"
          alt="Saral One official logo"
          width={427}
          height={114}
          priority
          className="h-7 w-auto object-contain sm:h-8"
        />
      </span>
      {showProductLabel && (
        <span
          className={`hidden rounded-[8px] border px-2.5 py-1 text-xs font-semibold tracking-tight min-[360px]:inline-flex ${
            isDark
              ? "border-white/20 bg-white/10 text-white"
              : "border-[#E8ECF3] bg-[#F7F9FC] text-[#0A1F4D]"
          }`}
        >
          Saral Digital
        </span>
      )}
    </span>
  );

  if (linkToParent) {
    return (
      <a
        href={siteConfig.parentUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Saral One Home"
        className="inline-flex items-center rounded-[12px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A1F4D]"
      >
        {logoContent}
      </a>
    );
  }

  return (
    <Link
      href="/"
      aria-label="Saral Digital by Saral One Home"
      className="inline-flex items-center rounded-[12px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A1F4D]"
    >
      {logoContent}
    </Link>
  );
}
