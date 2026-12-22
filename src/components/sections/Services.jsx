import SectionHeading from "@/components/ui/SectionHeading";
import { services } from "@/data/services";

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        {/* Section heading */}
        <div className="mb-14 max-w-2xl">
          <SectionHeading
            kicker="What we do"
            title="Engineering and construction, done right."
            intro="From infrastructure development to building construction, we deliver dependable engineering solutions backed by quality workmanship."
          />
          <div className="mt-5 h-1 w-16 rounded-full bg-[#F47736]" />
        </div>

        {/* Services grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#246FA8]/30 hover:shadow-xl sm:p-8"
            >
              {/* Top accent */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#246FA8] to-[#F47736] opacity-80 transition-opacity group-hover:opacity-100"
              />

              {/* Number */}
              <span className="grid h-14 w-14 place-items-center rounded-xl bg-[#246FA8]/10 text-lg font-extrabold text-[#246FA8] transition-all duration-300 group-hover:bg-[#F47736] group-hover:text-white">
                {String(index + 1).padStart(2, "0")}
              </span>

              {/* Service content */}
              <h3 className="mt-7 text-xl font-bold leading-snug text-[#172B40]">
                {service.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {service.text}
              </p>

              {/* Decorative bottom accent */}
              <div className="mt-7 h-0.5 w-10 rounded-full bg-[#F47736] transition-all duration-300 group-hover:w-16" />
            </article>
          ))}

          {/* Call to action card */}
          <a
            href="#contact"
            className="group relative flex min-h-64 flex-col justify-between overflow-hidden rounded-2xl bg-[#172B40] p-8 text-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-9"
          >
            {/* Decorative background shapes */}
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-16 h-48 w-48 rounded-full border border-white/10"
            />
            <div
              aria-hidden="true"
              className="absolute -right-8 -top-8 h-32 w-32 rounded-full border border-white/10"
            />

            <div className="relative">
              <span className="inline-block rounded-full bg-[#F47736]/15 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-[#F9A16F]">
                Let's work together
              </span>

              <h3 className="mt-6 max-w-xs text-2xl font-extrabold leading-tight sm:text-3xl">
                Have a project in mind?
              </h3>

              <p className="mt-3 max-w-xs text-sm leading-7 text-slate-300">
                Let's discuss your requirements and find the right engineering
                solution.
              </p>
            </div>

            <div className="relative mt-8 flex items-center gap-3 text-sm font-bold text-white">
              <span>Talk to our team</span>

              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#F47736] text-lg transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
