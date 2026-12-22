import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-[#172B40] text-sm text-slate-400">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-6 md:grid-cols-3 lg:px-10">
        {/* Company */}
        <div>
          <a
            href="#home"
            className="text-xl font-extrabold tracking-wide text-white transition-colors hover:text-[#F47736]"
          >
            MICBRIA LTD
          </a>

          <div className="mt-2 h-1 w-9 rounded-full bg-[#F47736]" />

          <p className="mt-3 max-w-xs leading-6">{site.tagline}</p>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="mb-4 font-bold text-white">Quick links</h3>

          <ul className="grid grid-cols-2 gap-x-5 gap-y-2">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="transition-colors hover:text-[#F47736]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-4 font-bold text-white">Contact us</h3>

          <div className="space-y-2">
            {site.phones.map((phone) => (
              <a
                key={phone.href}
                href={`tel:${phone.href}`}
                className="block transition-colors hover:text-[#F47736]"
              >
                {phone.label}
              </a>
            ))}

            <a
              href={`mailto:${site.email}`}
              className="block transition-colors hover:text-[#F47736]"
            >
              {site.email}
            </a>

            <p>
              {site.address.street}, {site.address.city}
            </p>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10 px-5 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
