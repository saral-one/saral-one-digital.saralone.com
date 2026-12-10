import { howItWorksSteps } from "@/config/content";

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="border-t border-[#E8ECF3] bg-[#F7F9FC] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#7D8796]">
            How It Works
          </p>
          <h2
            id="how-it-works-heading"
            className="font-heading mt-2 text-2xl font-bold tracking-tight text-[#0A1F4D] sm:text-3xl"
          >
            Four steps to organise your digital presence
          </h2>
        </div>

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorksSteps.map((step) => (
            <li
              key={step.stepNumber}
              className="relative flex flex-col rounded-[20px] border border-[#E8ECF3] bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.05)]"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#0A1F4D] font-mono text-sm font-bold text-white">
                {step.stepNumber}
              </span>
              <h3 className="font-heading mt-5 text-lg font-bold text-[#111827]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
