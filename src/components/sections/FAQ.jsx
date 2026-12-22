import SectionHeading from "@/components/ui/SectionHeading";
import { faqs } from "@/data/faqs";

export default function FAQ() {
  return (
    <section id="faq" className="scroll-mt-24 bg-[#F3F5F7] py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl">
          <SectionHeading
            kicker="FAQs"
            title="Frequently asked questions"
            intro="Find answers to common questions about our services, projects and approach to working with clients."
            center
          />
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={faq.q}
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:border-[#246FA8]/40 hover:shadow-md open:border-[#246FA8]/40 open:shadow-md sm:p-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 [&::-webkit-details-marker]:hidden">
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 text-sm font-bold text-[#F47736]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3 className="text-base font-semibold leading-7 text-[#172B40] transition-colors group-hover:text-[#246FA8] sm:text-lg">
                    {faq.q}
                  </h3>
                </div>

                <span
                  aria-hidden="true"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#246FA8]/10 text-xl font-medium text-[#246FA8] transition-all duration-300 group-open:rotate-45 group-open:bg-[#F47736] group-open:text-white"
                >
                  +
                </span>
              </summary>

              <div className="ml-8 mt-4 border-t border-slate-100 pt-4 sm:ml-9">
                <p className="text-sm leading-7 text-slate-600 sm:text-base">
                  {faq.a}
                </p>
              </div>
            </details>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-slate-500">
            Still have questions?{" "}
            <a
              href="#contact"
              className="font-semibold text-[#246FA8] transition-colors hover:text-[#F47736]"
            >
              Get in touch with our team.
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
