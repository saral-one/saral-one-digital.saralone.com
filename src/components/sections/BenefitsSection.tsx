import { CheckCircle2 } from "lucide-react";
import { benefitsContent } from "@/config/content";

export function BenefitsSection() {
  return (
    <section
      id="benefits"
      aria-labelledby="benefits-heading"
      className="border-t border-[#E8ECF3] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#7D8796]">
              {benefitsContent.eyebrow}
            </p>
            <h2
              id="benefits-heading"
              className="font-heading mt-2 text-2xl font-bold tracking-tight text-[#0A1F4D] sm:text-3xl"
            >
              {benefitsContent.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
              {benefitsContent.description}
            </p>
          </div>

          <div className="lg:col-span-7">
            <ul className="grid gap-4 sm:grid-cols-2">
              {benefitsContent.items.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-3 rounded-[20px] border border-[#E8ECF3] bg-[#F7F9FC] p-5 shadow-[0_8px_30px_rgba(15,23,42,0.04)]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0A1F4D]"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-semibold leading-snug text-[#111827]">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
