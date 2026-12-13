import type { Metadata } from "next";
import React from "react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for could not be found at Vela Studio.",
};

export default function NotFound() {
  return (
    <section className="flex min-h-[72vh] items-center bg-[#f8f3ef] pb-24 pt-[150px]">
      <div className="container-studio max-w-[600px] text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#6e5c57]">
          ◆ 404
        </p>
        <h1 className="font-display mt-4 text-[clamp(2.4rem,5vw,3.8rem)] leading-[1.08] text-[#331f1f] uppercase">
          PAGE NOT FOUND.
        </h1>
        <p className="mx-auto mt-4 max-w-[420px] text-[15px] leading-relaxed text-[#6e5c57]">
          The page you’re looking for may have moved or no longer exists. Return
          to the studio homepage to explore services or book your visit.
        </p>
        <div className="mt-8">
          <Link href="/" className="btn-primary-dark">
            Return to Vela Studio
          </Link>
        </div>
      </div>
    </section>
  );
}
