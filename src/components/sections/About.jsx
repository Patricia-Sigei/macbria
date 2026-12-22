import SectionHeading from "@/components/ui/SectionHeading";
import { values } from "@/data/services";
import { site } from "@/data/site";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:gap-20 lg:px-10">
        {/* Left: About content */}
        <div>
          <SectionHeading
            kicker="About Micbiria"
            title="A partner you can build with."
          />

          {/* Orange accent line */}
          <div className="-mt-3 mb-7 h-1 w-16 rounded-full bg-[#F47736]" />

          <p className="text-base leading-8 text-slate-600 sm:text-lg">
            <strong className="font-bold text-[#172B40]">{site.name}</strong> is
            a Nairobi-based construction and engineering company led by Director{" "}
            {site.director}. We combine hands-on site delivery with sound
            engineering judgement, so clients get projects that are safe,
            durable and well finished.
          </p>

          <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
            Our promise is simple:{" "}
            <strong className="font-bold text-[#246FA8]">
              building excellence and quality assurance
            </strong>{" "}
            on every job, large or small.
          </p>

          {/* Brand statement */}
          <div className="mt-9 flex items-center gap-4 rounded-2xl border border-[#246FA8]/10 bg-[#F3F5F7] p-5 sm:p-6">
            <div className="h-12 w-1 shrink-0 rounded-full bg-[#F47736]" />
            <p className="text-sm font-semibold leading-7 text-[#172B40] sm:text-base">
              Committed to quality, dependable delivery and lasting engineering
              solutions.
            </p>
          </div>
        </div>

        {/* Right: Company values */}
        <div>
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F47736]">
              What guides us
            </p>
            <h3 className="mt-2 text-2xl font-extrabold text-[#172B40] sm:text-3xl">
              Our values
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-500">
              The principles behind the way we work and deliver our projects.
            </p>
          </div>

          <ul className="grid gap-4">
            {values.map((v, i) => (
              <li
                key={v.title}
                className="group flex gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#246FA8]/30 hover:shadow-lg sm:p-6"
              >
                {/* Numbered accent */}
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#246FA8]/10 text-sm font-extrabold text-[#246FA8] transition-colors duration-300 group-hover:bg-[#F47736] group-hover:text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="min-w-0">
                  <h3 className="text-base font-bold text-[#172B40] sm:text-lg">
                    {v.title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {v.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
