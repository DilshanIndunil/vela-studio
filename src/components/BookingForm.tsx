"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";

const SERVICE_OPTIONS = [
  "Hair",
  "Nails",
  "Laser Hair Removal",
  "Skin",
  "Body",
  "Beauty",
  "Bridal Consultation",
];

export function BookingForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Hair");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex min-h-[430px] flex-col items-center justify-center bg-[#f8f3ef] p-8 text-center text-[#331f1f] sm:p-10">
        <CheckCircle2 className="h-10 w-10 text-[#331f1f]" strokeWidth={1.5} />
        <h3 className="font-display mt-5 text-[24px] uppercase tracking-[0.04em]">
          Request Received
        </h3>
        <p className="mt-3 max-w-[340px] text-[14px] leading-relaxed text-[#6e5c57]">
          Thank you, {name || "guest"}. Our Soho studio concierge will confirm
          your <span className="font-medium text-[#331f1f]">{service}</span>{" "}
          appointment within one working day.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setPhone("");
            setMessage("");
          }}
          className="btn-outline-dark mt-7"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#f8f3ef] p-6 text-[#331f1f] sm:p-8"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="booking-name"
            className="block text-[11px] font-medium uppercase tracking-[0.1em] text-[#6e5c57]"
          >
            NAME
          </label>
          <input
            id="booking-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full border border-[#e6dad2] bg-white px-3.5 py-2.5 text-[14px] text-[#331f1f] placeholder:text-[#6e5c57]/60 focus:border-[#331f1f] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="booking-email"
            className="block text-[11px] font-medium uppercase tracking-[0.1em] text-[#6e5c57]"
          >
            EMAIL
          </label>
          <input
            id="booking-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1.5 w-full border border-[#e6dad2] bg-white px-3.5 py-2.5 text-[14px] text-[#331f1f] placeholder:text-[#6e5c57]/60 focus:border-[#331f1f] focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="booking-phone"
          className="block text-[11px] font-medium uppercase tracking-[0.1em] text-[#6e5c57]"
        >
          PHONE
        </label>
        <input
          id="booking-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Your phone number"
          className="mt-1.5 w-full border border-[#e6dad2] bg-white px-3.5 py-2.5 text-[14px] text-[#331f1f] placeholder:text-[#6e5c57]/60 focus:border-[#331f1f] focus:outline-none"
        />
      </div>

      <div className="mt-4">
        <label
          htmlFor="booking-service"
          className="block text-[11px] font-medium uppercase tracking-[0.1em] text-[#6e5c57]"
        >
          SERVICE
        </label>
        <select
          id="booking-service"
          name="service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="mt-1.5 w-full border border-[#e6dad2] bg-white px-3.5 py-2.5 text-[14px] text-[#331f1f] focus:border-[#331f1f] focus:outline-none"
        >
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4">
        <label
          htmlFor="booking-message"
          className="block text-[11px] font-medium uppercase tracking-[0.1em] text-[#6e5c57]"
        >
          MESSAGE
        </label>
        <textarea
          id="booking-message"
          name="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your hair or beauty goals"
          className="mt-1.5 w-full resize-none border border-[#e6dad2] bg-white px-3.5 py-2.5 text-[14px] text-[#331f1f] placeholder:text-[#6e5c57]/60 focus:border-[#331f1f] focus:outline-none"
        />
      </div>

      <button type="submit" className="btn-primary-dark mt-5 w-full">
        Request appointment
      </button>
    </form>
  );
}
