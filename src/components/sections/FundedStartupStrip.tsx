import Image from "next/image";

export function FundedStartupStrip() {
  return (
    <div className="bg-[#F7F9FC] pt-3 pb-1 sm:pt-4">
      <div className="mx-auto flex max-w-7xl justify-center px-4 sm:px-6 lg:px-8">
        <div
          aria-label="Funded by Ministry of Electronics and Information Technology and MeitY Startup Hub"
          className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-[18px] border border-[#1E3A8A]/40 bg-gradient-to-r from-[#061436] via-[#0A1F4D] to-[#102C68] px-3.5 py-2 text-white shadow-[0_10px_28px_-8px_rgba(10,31,77,0.35)] sm:rounded-full sm:px-5 sm:py-2"
        >
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-wide text-white sm:text-xs">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 ring-4 ring-emerald-400/20"
            />
            <span>Funded By</span>
          </span>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center rounded-full bg-white px-2.5 py-1 shadow-xs">
              <Image
                src="/brand/credibility/meity-emblem.png"
                alt="Ministry of Electronics and Information Technology official logo"
                width={392}
                height={220}
                priority
                className="h-6 w-auto shrink-0 object-contain sm:h-7"
              />
            </span>
            <span className="inline-flex items-center rounded-full bg-white px-2.5 py-1 shadow-xs">
              <Image
                src="/brand/credibility/meity-startup-hub.png"
                alt="MeitY Startup Hub official logo"
                width={600}
                height={244}
                priority
                className="h-6 w-auto shrink-0 object-contain sm:h-7"
              />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
