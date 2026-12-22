"use client";

import { useState } from "react";
import { waLink } from "@/lib/whatsapp";

export default function ContactForm({ services }) {
  const [s, setS] = useState({
    name: "",
    phone: "",
    service: services[0] || "",
    message: "",
  });

  const onChange = (e) => {
    setS((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const submit = (e) => {
    e.preventDefault();

    const message = `Hello Micbiria Ltd,

Name: ${s.name}
Phone: ${s.phone || "-"}
Service: ${s.service}
Message: ${s.message}`;

    window.open(waLink(message), "_blank", "noopener,noreferrer");
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#172B40] placeholder:text-slate-400 outline-none transition-all duration-200 focus:border-[#246FA8] focus:bg-white focus:ring-2 focus:ring-[#246FA8]/15";

  return (
    <form onSubmit={submit} className="grid gap-5">
      <label className="grid gap-2 text-sm font-semibold text-[#172B40]">
        Your name
        <input
          name="name"
          type="text"
          value={s.name}
          onChange={onChange}
          placeholder="Enter your full name"
          required
          autoComplete="name"
          className={inputClass}
        />
      </label>

      <label className="grid gap-2 text-sm font-semibold text-[#172B40]">
        Phone number
        <input
          name="phone"
          type="tel"
          value={s.phone}
          onChange={onChange}
          placeholder="e.g. 07XX XXX XXX"
          autoComplete="tel"
          className={inputClass}
        />
      </label>

      <label className="grid gap-2 text-sm font-semibold text-[#172B40]">
        Service you're interested in
        <select
          name="service"
          value={s.service}
          onChange={onChange}
          className={`${inputClass} cursor-pointer`}
        >
          {services.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
      </label>

      <label className="grid gap-2 text-sm font-semibold text-[#172B40]">
        Tell us about your project
        <textarea
          name="message"
          rows={5}
          value={s.message}
          onChange={onChange}
          placeholder="Briefly describe your project or inquiry..."
          required
          className={`${inputClass} resize-y`}
        />
      </label>

      <button
        type="submit"
        className="mt-2 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#F47736] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#F47736]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E86627] hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F47736]/30 sm:w-auto"
      >
        Send Inquiry
        <span aria-hidden="true" className="text-lg">
          ↗
        </span>
      </button>
    </form>
  );
}
