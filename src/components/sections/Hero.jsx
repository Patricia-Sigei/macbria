import Image from "next/image";
import Button from "@/components/ui/Button";
import { waLink } from "@/lib/whatsapp";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-66px)] items-center overflow-hidden bg-[#172B40] text-white">
      {/* Background image */}
      <Image
        src="/images/hero/hero.png"
        alt="Construction and engineering project"
        fill
        priority
        sizes="100vw"
        className="z-0 object-cover object-center"
      />

      {/* Dark overlay for readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-r from-[#10243A]/90 via-[#172B40]/70 to-[#172B40]/35"
      />

      {/* Bottom gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-t from-[#10243A]/50 via-transparent to-transparent"
      />

      {/* Decorative orange accent */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 z-10 h-1 w-32 bg-[#F47736] sm:w-48"
      />

      {/* Hero content */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-6 py-24 sm:py-28 lg:px-10 lg:py-32">
        <div className="max-w-4xl">
          {/* Company descriptor */}
          <p className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#F47736]" />
            Construction &amp; Engineering
            <span className="text-white/40">|</span>
            Nairobi, Kenya
          </p>

          {/* Main heading */}
          <h1 className="mt-8 max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
            Building excellence
            <span className="mt-2 block text-[#F47736]">
              &amp; quality assurance.
            </span>
          </h1>

          {/* Supporting text */}
          <p className="mt-7 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
            Roads, buildings, water works and earth works, backed by dependable
            engineering consultancy. We deliver practical, quality-driven
            solutions for projects that matter.
          </p>

          {/* Call to action */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button
              variant="wa"
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Let's Chat
            </Button>

            <Button variant="ghost" href="#services">
              Explore our services
            </Button>
          </div>

          {/* Small brand statement */}
          <div className="mt-14 flex items-center gap-4">
            <span className="h-px w-12 bg-[#F47736]" />
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              Engineering with purpose. Building with excellence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
