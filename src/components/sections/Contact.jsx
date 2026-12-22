import ContactForm from "./ContactForm";
import { site } from "@/data/site";
import { services } from "@/data/services";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden bg-[#172B40] py-20 text-white md:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute -left-32 -top-20 h-96 w-96 rounded-full bg-[#246FA8]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-[#F47736]/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-start gap-14 px-5 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
        {/* Contact information */}
        <div>
          <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#F47736]">
            <span className="h-0.5 w-9 bg-[#F47736]" />
            Get in touch
          </p>

          <h2 className="mt-5 max-w-xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Let&apos;s talk about{" "}
            <span className="text-[#F47736]">your project.</span>
          </h2>

          <p className="mt-6 max-w-lg text-base leading-8 text-slate-300">
            Have a project in mind or need professional engineering and
            construction services? Reach out to our team. We&apos;ll be happy to
            discuss your requirements.
          </p>

          <address className="mt-10 space-y-8 not-italic">
            {/* Phone */}
            <div className="flex items-start gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#246FA8]/20 text-[#F47736]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-5 w-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 5.5A2.5 2.5 0 0 1 5.5 3H8l2 5-2.5 1.5a13 13 0 0 0 7 7L16 14l5 2v2.5a2.5 2.5 0 0 1-2.5 2.5A16.5 16.5 0 0 1 3 5.5Z"
                  />
                </svg>
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                  Phone
                </h3>
                <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                  {site.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={`tel:${phone.href}`}
                      className="text-slate-300 transition-colors hover:text-[#F47736]"
                    >
                      {phone.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#246FA8]/20 text-[#F47736]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-5 w-5"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m3 7 9 6 9-6"
                  />
                </svg>
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                  Email
                </h3>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-2 inline-block text-slate-300 transition-colors hover:text-[#F47736]"
                >
                  {site.email}
                </a>
              </div>
            </div>

            {/* Office */}
            <div className="flex items-start gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#246FA8]/20 text-[#F47736]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-5 w-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"
                  />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                  Office
                </h3>
                <p className="mt-2 leading-7 text-slate-300">
                  {site.address.street}
                  <br />
                  {site.address.po}, {site.address.city}, {site.address.country}
                </p>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("The Hub Tsavo St Nairobi")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#F47736] transition-colors hover:text-white"
                >
                  Get directions <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </address>
        </div>

        {/* Contact form */}
        <div className="rounded-2xl border border-white/10 bg-white p-6 shadow-2xl sm:p-8 lg:p-9">
          <div className="mb-7">
            <h3 className="text-2xl font-bold text-[#172B40]">
              Send us an inquiry
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Tell us a little about your project and our team will get back to
              you.
            </p>
          </div>

          <ContactForm services={services.map((service) => service.title)} />
        </div>
      </div>
    </section>
  );
}
