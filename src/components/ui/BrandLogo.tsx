import Link from "next/link";

interface BrandLogoProps {
  variant?: "light" | "dark";
}

export function BrandLogo({ variant = "light" }: BrandLogoProps) {
  const isDark = variant === "dark";

  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      aria-label="Saral Digital by Saral One Home"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white shadow-sm">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-white"
        >
          <rect
            x="3"
            y="3"
            width="8"
            height="8"
            rx="2"
            fill="currentColor"
            fillOpacity="0.95"
          />
          <rect
            x="13"
            y="3"
            width="8"
            height="8"
            rx="2"
            fill="currentColor"
            fillOpacity="0.55"
          />
          <rect
            x="3"
            y="13"
            width="8"
            height="8"
            rx="2"
            fill="currentColor"
            fillOpacity="0.55"
          />
          <rect
            x="13"
            y="13"
            width="8"
            height="8"
            rx="2"
            fill="currentColor"
            fillOpacity="0.95"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`text-base font-bold tracking-tight ${
            isDark ? "text-white" : "text-slate-900"
          }`}
        >
          Saral Digital
        </span>
        <span
          className={`mt-0.5 text-[11px] font-medium tracking-wide ${
            isDark ? "text-slate-400" : "text-slate-500"
          }`}
        >
          by Saral One
        </span>
      </span>
    </Link>
  );
}
