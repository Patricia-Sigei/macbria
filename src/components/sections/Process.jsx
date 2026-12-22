import SectionHeading from "@/components/ui/SectionHeading";
import { steps } from "@/data/services";

export default function Process() {
  return (
    <section id="process" className="scroll-mt-24 bg-[#F3F5F7] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="mx-auto mb-14 max-w-2xl">
          <SectionHeading
            kicker="How we work"
            title="A clear path from idea to handover"
            intro="We follow a structured approach to keep every project organized, transparent and focused on quality."
            center
          />
        </div>

        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li
              key={step.t}
              className="group relative rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#246FA8]/40 hover:shadow-lg"
            >
              {/* Step number */}
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#246FA8]/10 text-lg font-bold text-[#246FA8] transition-colors duration-300 group-hover:bg-[#F47736] group-hover:text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="text-sm font-semibold tracking-widest text-slate-300">
                  STEP {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Step content */}
              <h3 className="mt-7 text-lg font-bold text-[#172B40]">
                {step.t}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">{step.d}</p>

              {/* Decorative accent */}
              <div className="mt-7 h-1 w-10 rounded-full bg-[#F47736] transition-all duration-300 group-hover:w-16" />
            </li>
          ))}
        </ol>

        <div className="mt-12 text-center">
          <p className="text-sm font-medium text-slate-500">
            A structured process. Dependable execution. Quality results.
          </p>
        </div>
      </div>
    </section>
  );
}
