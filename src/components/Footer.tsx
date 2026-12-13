import React from "react";
import Link from "next/link";
import { Instagram, Mail, Phone } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/data/studio";

export function Footer() {
  return (
    <footer className="bg-[#331f1f] text-[#f8f3ef]">
      {/* Studio Info Strip */}
      <div className="border-t border-white/15">
        <div className="container-studio grid grid-cols-1 divide-y divide-white/15 md:grid-cols-3 md:divide-x md:divide-y-0">
          <div className="py-8 md:pr-8">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#f8f3ef]/60">
              STUDIO
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-[#f8f3ef]">
              {BRAND.addressLine1}
              <br />
              {BRAND.addressLine2}
            </p>
          </div>
          <div className="py-8 md:px-8">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#f8f3ef]/60">
              HOURS
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-[#f8f3ef]">
              {BRAND.hoursLine1}
              <br />
              {BRAND.hoursLine2}
            </p>
          </div>
          <div className="py-8 md:pl-8">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#f8f3ef]/60">
              GET IN TOUCH
            </p>
            <div className="mt-3 space-y-1.5 text-[15px] leading-relaxed text-[#f8f3ef]">
              <a
                href={`mailto:${BRAND.email}`}
                className="salon-footer-link inline-flex items-center gap-2.5"
              >
                <Mail className="h-4 w-4 opacity-70" strokeWidth={1.5} />
                <span>{BRAND.email}</span>
              </a>
              <br />
              <a
                href={BRAND.phoneHref}
                className="salon-footer-link inline-flex items-center gap-2.5"
              >
                <Phone className="h-4 w-4 opacity-70" strokeWidth={1.5} />
                <span>{BRAND.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Navigation Columns */}
      <div className="border-t border-white/15">
        <div className="container-studio grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-[12px] uppercase tracking-[0.12em] text-[#f8f3ef]/55">
              about
            </p>
            <p className="mt-4 max-w-[270px] text-[14px] leading-relaxed text-[#f8f3ef]/80">
              {BRAND.aboutShort}
            </p>
          </div>

          <div>
            <p className="text-[12px] uppercase tracking-[0.12em] text-[#f8f3ef]/55">
              quick links
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px] lowercase">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="salon-footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[12px] uppercase tracking-[0.12em] text-[#f8f3ef]/55">
              pages
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px] lowercase">
              <li>
                <Link href="/privacy-policy" className="salon-footer-link">
                  privacy policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="salon-footer-link">
                  terms &amp; conditions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[12px] uppercase tracking-[0.12em] text-[#f8f3ef]/55">
              follow
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px] lowercase">
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="salon-footer-link inline-flex items-center gap-2"
                >
                  <Instagram className="h-3.5 w-3.5 opacity-75" strokeWidth={1.6} />
                  <span>instagram</span>
                </a>
              </li>
              <li>
                <a
                  href="https://pinterest.com"
                  target="_blank"
                  rel="noreferrer"
                  className="salon-footer-link inline-flex items-center gap-2"
                >
                  <span className="inline-flex h-3.5 w-3.5 items-center justify-center text-[11px] opacity-75">
                    P
                  </span>
                  <span>pinterest</span>
                </a>
              </li>
              <li>
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noreferrer"
                  className="salon-footer-link inline-flex items-center gap-2"
                >
                  <span className="inline-flex h-3.5 w-3.5 items-center justify-center text-[11px] opacity-75">
                    ♪
                  </span>
                  <span>tiktok</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Oversized Brand Wordmark & Copyright */}
      <div className="container-studio pb-10 pt-2">
        <div
          className="font-display select-none whitespace-nowrap text-center text-[clamp(2rem,9.1vw,8.5rem)] leading-[0.9] tracking-[0.04em] text-[#f8f3ef]/95 uppercase"
          aria-hidden="true"
        >
          {BRAND.name}
        </div>
        <div className="mt-8 border-t border-white/15 pt-6 text-center text-[11px] uppercase tracking-[0.14em] text-[#f8f3ef]/60">
          <p>{BRAND.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
