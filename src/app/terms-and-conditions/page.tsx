import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { BRAND } from "@/data/studio";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Booking, cancellation, and studio service terms for ${BRAND.name} in Soho, London.`,
};

export default function TermsPage() {
  return (
    <section className="bg-[#f8f3ef] pb-24 pt-[148px]">
      <div className="container-studio max-w-[780px]">
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#6e5c57]">
          ◆ LEGAL
        </p>
        <h1 className="font-display mt-4 text-[clamp(2.1rem,4vw,3.2rem)] leading-[1.1] text-[#331f1f] uppercase">
          TERMS &amp; CONDITIONS
        </h1>
        <p className="mt-4 text-[14px] text-[#6e5c57]">
          Last updated: December 2026
        </p>

        <div className="mt-10 space-y-8 border-t border-[#e6dad2] pt-8 text-[15px] leading-relaxed text-[#6e5c57]">
          <div>
            <h2 className="font-display text-[20px] text-[#331f1f] uppercase">
              1. Appointments &amp; Consultations
            </h2>
            <p className="mt-3">
              All listed prices at {BRAND.name} are starting rates based on
              standard appointment times. Your stylist will confirm the exact
              service plan and pricing during your initial consultation before
              any treatment begins.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[20px] text-[#331f1f] uppercase">
              2. Cancellations &amp; Rescheduling
            </h2>
            <p className="mt-3">
              We kindly ask for at least 24 hours’ notice for cancellations or
              rescheduling. Appointments cancelled within 24 hours may be
              subject to a 50% studio fee.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[20px] text-[#331f1f] uppercase">
              3. Patch Testing
            </h2>
            <p className="mt-3">
              New colour, brow tint, and lash lift clients require a
              complimentary patch test at least 48 hours prior to their
              scheduled appointment.
            </p>
          </div>
        </div>

        <div className="mt-12">
          <Link href="/" className="btn-outline-dark">
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
