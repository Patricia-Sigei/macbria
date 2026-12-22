import Image from "next/image";
import { clients } from "@/data/clients";

export default function Clients() {
  return (
    <section id="clients" className="scroll-mt-24 bg-[#F3F5F7] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        {/* Section heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#F47736]">
            <span className="h-px w-9 bg-[#F47736]" />
            Our Partners
            <span className="h-px w-9 bg-[#F47736]" />
          </p>

          <h2 className="text-3xl font-extrabold tracking-tight text-[#172B40] sm:text-4xl md:text-5xl">
            Trusted by organizations
            <span className="block text-[#246FA8]">
              across different sectors
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">
            We are proud to have worked with organizations that trust our
            expertise, commitment to quality and engineering solutions.
          </p>
        </div>

        {/* Client logo cards */}
        <ul className="grid grid-cols-2 items-stretch gap-5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
          {clients.map((client) => (
            <li
              key={client.name}
              className="group flex min-h-48 items-center justify-center rounded-2xl border border-slate-200/80 bg-white px-5 py-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#246FA8]/30 hover:shadow-xl"
            >
              <div className="relative flex h-32 w-full items-center justify-center">
                <Image
                  src={client.logo}
                  alt={`${client.name} logo`}
                  width={client.width}
                  height={client.height}
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 40vw, (max-width: 1024px) 28vw, 180px"
                />
              </div>
            </li>
          ))}
        </ul>

        {/* Closing statement */}
        <div className="mt-12 flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-[#246FA8]/30" />
          <p className="text-center text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">
            Building relationships through quality and trust
          </p>
          <span className="h-px w-10 bg-[#246FA8]/30" />
        </div>
      </div>
    </section>
  );
}
