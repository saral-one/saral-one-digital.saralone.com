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
    id: "dpiit-startup-india",
    name: "DPIIT Startup India",
    alt: "DPIIT Startup India official logo",
    src: "/brand/credibility/dpiit.png",
    width: 1512,
    height: 655,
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
    id: "digital-india",
    name: "Digital India",
    alt: "Digital India official logo",
    src: "/brand/credibility/digital-india.png",
    width: 220,
    height: 220,
  },
  {
    id: "msme",
    name: "Ministry of MSME",
    alt: "Ministry of MSME, Government of India official logo",
    src: "/brand/credibility/msme.png",
    width: 474,
    height: 208,
  },
  {
    id: "mp-startup",
    name: "Madhya Pradesh Startup Centre",
    alt: "Madhya Pradesh Startup Centre official logo",
    src: "/brand/credibility/mp-startup-centre.png",
    width: 726,
    height: 398,
  },
  {
    id: "anupam-incubation",
    name: "Anupam Incubation & Innovation Center",
    alt: "Anupam Incubation and Innovation Center official logo",
    src: "/brand/credibility/anupam.png",
    width: 276,
    height: 219,
  },
];

function OrganizationLogo({ item }: { item: CredibilityLogoItem }) {
  return (
    <div className="group flex h-12 items-center justify-center px-2 sm:h-14 sm:px-3">
      <Image
        src={item.src}
        alt={item.alt}
        width={item.width}
        height={item.height}
        className="h-8 w-auto max-w-[130px] object-contain opacity-80 transition-opacity group-hover:opacity-100 motion-reduce:transition-none sm:h-9 sm:max-w-[155px]"
      />
    </div>
  );
}

export function BrandCredibility() {
  return (
    <section
      aria-label="Supporting organizations"
      className="border-t border-[#E8ECF3] bg-[#F7F9FC] py-10 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center">
          <h2 className="font-heading text-center text-xs font-semibold uppercase tracking-[3px] text-[#7D8796]">
            SUPPORTED BY
          </h2>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {supportedByLogos.map((item) => (
              <OrganizationLogo key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
