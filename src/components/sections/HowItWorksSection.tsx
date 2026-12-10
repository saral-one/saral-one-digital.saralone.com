import { howItWorksSteps } from "@/config/content";

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="border-t border-slate-100 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
            How It Works
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            Four steps to organise your digital presence
          </h2>
        </div>

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorksSteps.map((step) => (
            <li
              key={step.stepNumber}
              className="relative flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_3px_0_rgba(15,23,42,0.06)]"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 font-mono text-sm font-bold text-white">
                {step.stepNumber}
              </span>
              <h3 className="mt-5 text-lg font-bold text-slate-900">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
