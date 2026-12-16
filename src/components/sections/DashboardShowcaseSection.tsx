import { DashboardMockup } from "@/components/ui/DashboardMockup";

export function DashboardShowcaseSection() {
  return (
    <section
      aria-labelledby="dashboard-showcase-heading"
      className="relative hidden overflow-hidden bg-white py-12 sm:py-16 lg:block lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E8ECF3] to-transparent"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7D8796]">
              ONE CLEAR VIEW
            </p>
            <h2
              id="dashboard-showcase-heading"
              className="font-heading mt-2 text-2xl font-bold tracking-tight text-[#0A1F4D] sm:text-3xl lg:text-4xl"
            >
              Your business, all in one place.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4B5563] sm:text-base">
            See your connected channels, planned content, reviews, and local
            visibility from one workspace.
          </p>
        </div>

        <div className="dashboard-showcase-perspective relative mx-auto max-w-[1120px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-8 -inset-y-6 rounded-[40px] bg-[#DCE7F8]/80 blur-3xl"
          />
          <div className="dashboard-showcase-panel group relative">
            <div aria-hidden="true" className="dashboard-showcase-depth" />
            <div className="dashboard-showcase-screen relative">
              <DashboardMockup />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
