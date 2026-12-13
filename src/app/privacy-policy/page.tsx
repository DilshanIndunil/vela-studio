import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { BRAND } from "@/data/studio";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${BRAND.name} collects, uses, and protects client booking and enquiry information.`,
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-[#f8f3ef] pb-24 pt-[148px]">
      <div className="container-studio max-w-[780px]">
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#6e5c57]">
          ◆ LEGAL
        </p>
        <h1 className="font-display mt-4 text-[clamp(2.1rem,4vw,3.2rem)] leading-[1.1] text-[#331f1f] uppercase">
          PRIVACY POLICY
        </h1>
        <p className="mt-4 text-[14px] text-[#6e5c57]">
          Last updated: December 2026
        </p>

        <div className="mt-10 space-y-8 border-t border-[#e6dad2] pt-8 text-[15px] leading-relaxed text-[#6e5c57]">
          <div>
            <h2 className="font-display text-[20px] text-[#331f1f] uppercase">
              1. Information We Collect
            </h2>
            <p className="mt-3">
              When you request an appointment or contact {BRAND.name}, we
              collect only the contact and service details you provide — such as
              your name, email address, phone number, preferred treatment, and
              consultation notes.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[20px] text-[#331f1f] uppercase">
              2. How We Use Your Information
            </h2>
            <p className="mt-3">
              Your details are used solely to schedule appointments, prepare
              colour or skincare patch tests, and communicate studio updates
              regarding your booking. We never sell or rent your personal
              information to third parties.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[20px] text-[#331f1f] uppercase">
              3. Contact &amp; Data Requests
            </h2>
            <p className="mt-3">
              To request access to or deletion of your studio records, please
              email{" "}
              <a
                href={`mailto:${BRAND.email}`}
                className="text-[#331f1f] underline underline-offset-4"
              >
                {BRAND.email}
              </a>
              .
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
