import Image from "next/image";
import { site } from "@/data/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-6 px-5 sm:px-6 lg:px-10">
        {/* Logo and company name */}
        <a
          href="#top"
          aria-label="Micbiria Ltd home"
          className="flex shrink-0 items-center gap-3"
        >
          <Image
            src="/images/logo.png"
            alt="Micbiria Ltd logo"
            width={76}
            height={60}
            priority
            className="h-12 w-auto object-contain"
          />

          <span className="hidden text-sm font-extrabold tracking-[0.12em] text-[#172B40] sm:block">
            MICBRIA
            <span className="block text-[10px] font-semibold tracking-[0.22em] text-[#246FA8]">
              LIMITED
            </span>
          </span>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {site.nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="group relative py-2 text-sm font-semibold text-slate-600 transition-colors duration-200 hover:text-[#246FA8]"
            >
              {n.label}

              <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#F47736] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-3">
          {/* Desktop contact button */}
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-lg bg-[#F47736] px-5 py-3 text-sm font-bold text-white shadow-md shadow-orange-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#DF6428] hover:shadow-lg sm:inline-flex"
          >
            Contact Us
            <span aria-hidden="true" className="text-lg leading-none">
              →
            </span>
          </a>

          {/* Mobile menu */}
          <details className="group relative lg:hidden">
            <summary
              aria-label="Open navigation menu"
              className="grid h-10 w-10 cursor-pointer list-none place-items-center rounded-xl border border-slate-200 bg-white text-[#172B40] transition hover:border-[#F47736] hover:text-[#F47736] [&::-webkit-details-marker]:hidden"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </summary>

            <nav
              aria-label="Mobile navigation"
              className="absolute right-0 top-full mt-4 w-64 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl"
            >
              <div className="mb-2 border-b border-slate-100 px-3 py-3">
                <p className="text-xs font-bold uppercase tracking-widest text-[#246FA8]">
                  Navigation
                </p>
              </div>

              {site.nav.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-[#246FA8]"
                >
                  {n.label}
                  <span className="text-[#F47736]">→</span>
                </a>
              ))}

              <div className="mt-3 border-t border-slate-100 pt-3">
                <a
                  href="#contact"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#F47736] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#DF6428]"
                >
                  Contact Us
                  <span aria-hidden="true" className="text-lg leading-none">
                    →
                  </span>
                </a>
              </div>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
