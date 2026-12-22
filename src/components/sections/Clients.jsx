import Image from "next/image";
import { clients } from "@/data/clients";

export default function Clients() {
  return (
    <section id="clients" className="bg-navy py-20 text-white md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        {/* Section heading */}
        <div className="mb-14 text-center">
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-accent">
            <span className="h-0.5 w-8 bg-accent" />
            Trusted by
            <span className="h-0.5 w-8 bg-accent" />
          </p>

          <h2 className="text-3xl font-extrabold md:text-4xl">
            Organizations that trust us
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-300">
            We are proud to work with organizations across different industries.
          </p>
        </div>

        {/* Client logos */}
        <ul className="grid grid-cols-2 items-center gap-5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
          {clients.map((client) => (
            <li
              key={client.name}
              className="group flex h-40 items-center justify-center rounded-2xl bg-white px-6 py-5 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <Image
                src={client.logo}
                alt={`${client.name} logo`}
                width={client.width}
                height={client.height}
                className="h-28 w-full object-contain transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 180px"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
