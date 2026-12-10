import fs from "node:fs";
import path from "node:path";
import Image from "next/image";

export interface CredibilityLogoItem {
  id: string;
  name: string;
  assetPath: string;
  width: number;
  height: number;
}

export const supportedByLogos: CredibilityLogoItem[] = [
  {
    id: "startup-india",
    name: "Startup India",
    assetPath: "/brand/credibility/startup-india.webp",
    width: 160,
    height: 44,
  },
  {
    id: "meity-startup-hub",
    name: "MeitY Startup Hub",
    assetPath: "/brand/credibility/meity-startup-hub.webp",
    width: 160,
    height: 44,
  },
  {
    id: "lnct",
    name: "LNCT",
    assetPath: "/brand/credibility/lnct.webp",
    width: 120,
    height: 44,
  },
  {
    id: "anupam",
    name: "Anupam",
    assetPath: "/brand/credibility/anupam.webp",
    width: 130,
    height: 44,
  },
  {
    id: "mp-startup",
    name: "Madhya Pradesh Startup",
    assetPath: "/brand/credibility/mp-startup.webp",
    width: 160,
    height: 44,
  },
];

export const founderFeaturedByLogos: CredibilityLogoItem[] = [
  {
    id: "dainik-bhaskar",
    name: "Dainik Bhaskar",
    assetPath: "/brand/credibility/dainik-bhaskar.webp",
    width: 150,
    height: 44,
  },
  {
    id: "patrika",
    name: "Patrika",
    assetPath: "/brand/credibility/patrika.webp",
    width: 130,
    height: 44,
  },
  {
    id: "news18-india",
    name: "News18 India",
    assetPath: "/brand/credibility/news18-india.webp",
    width: 140,
    height: 44,
  },
  {
    id: "naidunia",
    name: "NaiDunia",
    assetPath: "/brand/credibility/naidunia.webp",
    width: 140,
    height: 44,
  },
];

function hasAssetFile(assetPath: string): boolean {
  const fullPath = path.join(/*turbopackIgnore: true*/ process.cwd(), "public", assetPath);
  return fs.existsSync(/*turbopackIgnore: true*/ fullPath);
}

function OrganizationLogo({ item }: { item: CredibilityLogoItem }) {
  const available = hasAssetFile(item.assetPath);

  if (!available) {
    return (
      <div
        title={`Official ${item.name} logo asset pending (${item.assetPath})`}
        className="flex h-11 min-w-[120px] items-center justify-center rounded-[8px] border border-dashed border-[#E8ECF3] bg-[#F7F9FC] px-3.5 text-center"
      >
        <span className="text-[11px] font-medium text-[#7D8796]">
          {item.name}
        </span>
      </div>
    );
  }

  return (
    <div className="flex h-11 items-center justify-center px-2">
      <Image
        src={item.assetPath}
        alt={`${item.name} official logo`}
        width={item.width}
        height={item.height}
        className="h-8 w-auto max-w-[150px] object-contain opacity-75 grayscale sm:h-9"
      />
    </div>
  );
}

function PublicationLogo({ item }: { item: CredibilityLogoItem }) {
  const available = hasAssetFile(item.assetPath);

  if (!available) {
    return (
      <div
        title={`Official ${item.name} logo asset pending (${item.assetPath})`}
        className="flex h-11 min-w-[120px] items-center justify-center rounded-[8px] border border-dashed border-[#E8ECF3] bg-[#F7F9FC] px-3.5 text-center"
      >
        <span className="text-[11px] font-medium text-[#7D8796]">
          {item.name}
        </span>
      </div>
    );
  }

  return (
    <div className="flex h-11 items-center justify-center px-2">
      <Image
        src={item.assetPath}
        alt={`${item.name} official logo`}
        width={item.width}
        height={item.height}
        className="h-8 w-auto max-w-[150px] object-contain sm:h-9"
      />
    </div>
  );
}

function SupportedBy() {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-6 sm:px-8 md:py-4">
      <h2 className="font-heading text-center text-xs font-semibold uppercase tracking-[3px] text-[#7D8796]">
        SUPPORTED BY
      </h2>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-5 sm:gap-x-9">
        {supportedByLogos.map((item) => (
          <OrganizationLogo key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

function FounderFeaturedBy() {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-6 sm:px-8 md:py-4">
      <h2 className="font-heading text-center text-xs font-semibold uppercase tracking-[3px] text-[#7D8796]">
        FOUNDER FEATURED BY
      </h2>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-5 sm:gap-x-9">
        {founderFeaturedByLogos.map((item) => (
          <PublicationLogo key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

export function BrandCredibility() {
  return (
    <section
      aria-label="Supporting organizations and media features"
      className="border-t border-[#E8ECF3] bg-[#FFFFFF] py-12 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-6 md:min-h-[210px] md:grid-cols-[1fr_1px_1fr] md:gap-0">
          <SupportedBy />

          {/* Subtle divider: horizontal on mobile, 1px vertical on tablet/desktop */}
          <div
            aria-hidden="true"
            className="mx-auto h-px w-3/4 bg-[#E8ECF3] md:h-40 md:w-px"
          />

          <FounderFeaturedBy />
        </div>
      </div>
    </section>
  );
}
