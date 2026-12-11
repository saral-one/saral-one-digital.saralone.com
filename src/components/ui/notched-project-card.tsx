import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface NotchedProjectCardProps {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  href?: string;
  tags?: string[];
  surfaceColor?: string;
  monochrome?: boolean;
  className?: string;
}

export function NotchedProjectCard({
  title,
  description,
  imageSrc,
  imageAlt,
  href,
  tags,
  surfaceColor = "#F7F9FC",
  monochrome = false,
  className,
}: NotchedProjectCardProps) {
  const cardBody = (
    <article className={cn("group flex h-full min-w-0 flex-col", className)}>
      {/* 4:3 Image Cover with Rounded Corners & Concave Bottom-Right Notch */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] border border-[#E8ECF3] bg-white shadow-[0_8px_30px_rgba(15,23,42,0.05)] sm:rounded-[28px]">
        <Image
          src={imageSrc}
          alt={imageAlt}
          width={800}
          height={600}
          className={cn(
            "h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105",
            monochrome && "grayscale"
          )}
        />

        {/* Concave Bottom-Right Notch Cutout (scaled for mobile 2-col & desktop 4-col) */}
        <div
          aria-hidden="true"
          style={{ backgroundColor: surfaceColor }}
          className="absolute bottom-0 right-0 h-[48px] w-[48px] rounded-tl-[18px] sm:h-[82px] sm:w-[82px] sm:rounded-tl-[28px]"
        >
          {/* Top concave fillet */}
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className="pointer-events-none absolute -top-4 right-0 h-4 w-4 sm:-top-6 sm:h-6 sm:w-6"
          >
            <path d="M24 24H0C13.2548 24 24 13.2548 24 0V24Z" fill={surfaceColor} />
          </svg>
          {/* Left concave fillet */}
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className="pointer-events-none absolute -left-4 bottom-0 h-4 w-4 sm:-left-6 sm:h-6 sm:w-6"
          >
            <path d="M24 24H0C13.2548 24 24 13.2548 24 0V24Z" fill={surfaceColor} />
          </svg>
        </div>

        {/* Circular Arrow Disc inside the Notch */}
        <div
          aria-hidden="true"
          className="absolute bottom-0.5 right-0.5 flex h-9 w-9 items-center justify-center rounded-full border border-[#E8ECF3] bg-white text-[#0A1F4D] shadow-[0_8px_30px_rgba(15,23,42,0.06)] transition-all duration-300 group-hover:border-[#0A1F4D] group-hover:bg-[#0A1F4D] group-hover:text-white sm:bottom-1 sm:right-1 sm:h-16 sm:w-16"
        >
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-5 sm:w-5" />
        </div>
      </div>

      {/* Content Below Image */}
      <div className="mt-2.5 flex min-w-0 flex-1 flex-col px-0.5 sm:mt-4 sm:px-1">
        {tags && tags.length > 0 && (
          <div className="mb-1.5 flex flex-wrap gap-1 sm:mb-2 sm:gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-[6px] border border-[#E8ECF3] bg-white px-1.5 py-0.5 text-[9px] font-semibold text-[#0A1F4D] sm:rounded-[8px] sm:px-2.5 sm:text-[11px]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <h3 className="font-heading text-[15px] font-bold leading-snug text-[#111827] transition-colors group-hover:text-[#0A1F4D] sm:text-lg">
          {title}
        </h3>
        <p className="mt-1 line-clamp-3 text-[12px] leading-[1.45] text-[#4B5563] sm:mt-1.5 sm:line-clamp-none sm:text-sm sm:leading-relaxed">
          {description}
        </p>
      </div>
    </article>
  );

  if (href) {
    return (
      <Link
        href={href}
        aria-label={`${title} — ${description}`}
        className="block h-full min-w-0 rounded-[18px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A1F4D] sm:rounded-[28px]"
      >
        {cardBody}
      </Link>
    );
  }

  return cardBody;
}
