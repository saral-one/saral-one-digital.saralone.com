import Image from "next/image";

export interface CredibilityLogoItem {
  id: string;
  name: string;
  alt: string;
  src: string;
  width: number;
  height: number;
}

export const supportedByLogos: CredibilityLogoItem[] = [
  {
    id: "startup-india",
    name: "Startup India",
    alt: "Startup India official logo",
    src: "/brand/credibility/startup-india-logo.png",
    width: 1080,
    height: 264,
  },
  {
    id: "meity-startup-hub",
    name: "MeitY Startup Hub",
    alt: "MeitY Startup Hub official logo",
    src: "/brand/credibility/meity-startup-hub.png",
    width: 600,
    height: 244,
  },
  {
    id: "lnct-anupam",
    name: "LNCT Kalchuri & Anupam Incubation Center",
    alt: "LNCT Kalchuri Group Incubation Center and Anupam Incubation Center logos",
    src: "/brand/credibility/lnct-anupam-incubation.jpg",
    width: 200,
    height: 56,
  },
  {
    id: "mp-startup",
    name: "Madhya Pradesh Startup",
    alt: "Madhya Pradesh Startup official logo",
    src: "/brand/credibility/mp-startup-centre.png",
    width: 726,
    height: 398,
  },
];

export const founderFeaturedByLogos: CredibilityLogoItem[] = [
  {
    id: "founder-media-publications",
    name: "Dainik Bhaskar, Patrika, News18 India, NaiDunia, Doordarshan",
    alt: "Founder featured by Dainik Bhaskar, Patrika, News18 India, NaiDunia, and Doordarshan",
    src: "/brand/credibility/featured.png",
    width: 692,
    height: 85,
  },
];

function OrganizationLogo({ item }: { item: CredibilityLogoItem }) {
  return (
    <div
      tabIndex={0}
      aria-label={item.alt}
      className="group flex h-11 cursor-pointer items-center justify-center rounded-[8px] px-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A1F4D] sm:h-12"
    >
      <Image
        src={item.src}
        alt={item.alt}
        width={item.width}
        height={item.height}
        className="h-9 w-auto max-w-[175px] object-contain opacity-80 grayscale transition-[filter,opacity] duration-300 ease-out group-focus-visible:opacity-100 group-focus-visible:grayscale-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-hover:grayscale-0 motion-reduce:transition-none sm:h-10 sm:max-w-[195px]"
      />
    </div>
  );
}

function PublicationLogo({ item }: { item: CredibilityLogoItem }) {
  return (
    <div className="flex items-center justify-center">
      <Image
        src={item.src}
        alt={item.alt}
        width={item.width}
        height={item.height}
        className="h-auto w-full max-w-[540px] object-contain"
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
      <div className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-5 sm:gap-x-10">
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
      <div className="mt-7 flex w-full items-center justify-center">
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
        <div className="grid grid-cols-1 items-center gap-6 md:min-h-[220px] md:grid-cols-[1fr_1px_1fr] md:gap-0">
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
