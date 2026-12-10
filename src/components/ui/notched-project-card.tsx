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
    <article className={cn("group flex h-full flex-col", className)}>
      {/* 4:3 Image Cover with Rounded 28px Corners & Concave Bottom-Right Notch */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-[#E8ECF3] bg-white shadow-[0_8px_30px_rgba(15,23,42,0.05)]">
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

        {/* Concave Bottom-Right Notch Cutout */}
        <div
          aria-hidden="true"
          style={{ backgroundColor: surfaceColor }}
          className="absolute bottom-0 right-0 h-[82px] w-[82px] rounded-tl-[28px]"
        >
          {/* Top concave fillet */}
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className="pointer-events-none absolute -top-6 right-0"
          >
            <path d="M24 24H0C13.2548 24 24 13.2548 24 0V24Z" fill={surfaceColor} />
          </svg>
          {/* Left concave fillet */}
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className="pointer-events-none absolute -left-6 bottom-0"
          >
            <path d="M24 24H0C13.2548 24 24 13.2548 24 0V24Z" fill={surfaceColor} />
          </svg>
        </div>

        {/* 64px Circular Arrow Disc inside the Notch */}
        <div
          aria-hidden="true"
          className="absolute bottom-1 right-1 flex h-16 w-16 items-center justify-center rounded-full border border-[#E8ECF3] bg-white text-[#0A1F4D] shadow-[0_8px_30px_rgba(15,23,42,0.06)] transition-all duration-300 group-hover:border-[#0A1F4D] group-hover:bg-[#0A1F4D] group-hover:text-white"
        >
          <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>
      </div>

      {/* Content Below Image */}
      <div className="mt-4 flex flex-1 flex-col px-1">
        {tags && tags.length > 0 && (
          <div className="mb-2 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-[8px] border border-[#E8ECF3] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#0A1F4D]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <h3 className="font-heading text-lg font-bold leading-snug text-[#111827] transition-colors group-hover:text-[#0A1F4D]">
          {title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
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
        className="block h-full rounded-[28px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A1F4D]"
      >
        {cardBody}
      </Link>
    );
  }

  return cardBody;
}
