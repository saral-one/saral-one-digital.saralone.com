import { faqItems } from "@/config/content";
import { FaqAccordion } from "@/components/ui/FaqAccordion";

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-[#E8ECF3] bg-[#F7F9FC] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#7D8796]">
            Frequently Asked Questions
          </p>
          <h2
            id="faq-heading"
            className="font-heading mt-2 text-2xl font-bold tracking-tight text-[#0A1F4D] sm:text-3xl"
          >
            Common questions about Saral Digital
          </h2>
        </div>

        <div className="mt-10">
          <FaqAccordion items={faqItems} />
        </div>
      </div>
    </section>
  );
}
