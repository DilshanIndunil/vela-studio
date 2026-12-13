import React from "react";
import Link from "next/link";
import { MapPin } from "lucide-react";
import {
  BRAND,
  FOUNDER,
  RESULTS_TRANSFORMATIONS,
} from "@/data/studio";
import { Reveal } from "@/components/Reveal";
import { SplitBlurHeading } from "@/components/SplitBlurHeading";
import { ServicesCarousel } from "@/components/ServicesCarousel";
import { PricingAccordion } from "@/components/PricingAccordion";
import { WorkGallery } from "@/components/WorkGallery";
import { TeamCarousel } from "@/components/TeamCarousel";
import { ReviewsMarquee } from "@/components/ReviewsMarquee";
import { FaqAccordion } from "@/components/FaqAccordion";
import { BookingForm } from "@/components/BookingForm";

function SectionEyebrow({
  label,
  light = false,
  centered = false,
}: {
  label: string;
  light?: boolean;
  centered?: boolean;
}) {
  return (
    <p
      className={`inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] ${
        light ? "text-[#f8f3ef]/80" : "text-[#331f1f]"
      } ${centered ? "justify-center" : ""}`}
    >
      <span className="text-[9px]" aria-hidden="true">
        ◆
      </span>
      <span>{label}</span>
    </p>
  );
}

export default function HomePage() {
  return (
    <>
      {/* HERO SECTION — Exact Salonpro 4-stage staggered mount sequence (100ms / onMount chars / 300ms / 450ms) */}
      <section className="relative flex min-h-[700px] w-full items-end overflow-hidden bg-[#331f1f] pb-16 pt-[176px] sm:min-h-[740px] sm:pb-20 sm:pt-[180px] lg:min-h-[780px]">
        <picture className="pointer-events-none absolute inset-0 h-full w-full">
          <source
            media="(max-width: 767px)"
            srcSet="/images/hero-mobile.jpg"
          />
          <img
            src="/images/hero-desktop.jpg"
            alt="Sunlit minimalist hair and beauty studio in Soho, London"
            fetchPriority="high"
            className="h-full w-full object-cover object-center"
          />
        </picture>

        {/* Exact Salonpro Overlay Scrim */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(51, 31, 31, 0.65) 0%, rgba(51, 31, 31, 0.25) 55%, rgba(51, 31, 31, 0) 100%)",
          }}
          aria-hidden="true"
        />

        <div className="container-studio relative z-10 text-white">
          <div className="max-w-[720px]">
            <Reveal trigger="mount" delayMs={100}>
              <p className="inline-flex items-center gap-2 text-[14px] font-normal tracking-[0.02em] text-[#f8f3ef]/95">
                <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>{BRAND.locationShort}</span>
              </p>
            </Reveal>

            <SplitBlurHeading
              as="h1"
              trigger="mount"
              startDelayMs={50}
              staggerMs={50}
              lines={["SOFT, CONSIDERED", "BEAUTY FOR", "EVERY DAY."]}
              className="font-display mt-5 text-[clamp(2rem,5.1vw,4.25rem)] leading-[1.06] tracking-[0.02em] text-[#f8f3ef] uppercase"
            />

            <Reveal trigger="mount" delayMs={300}>
              <p className="mt-6 max-w-[440px] text-[15px] leading-relaxed text-[#f8f3ef]/90 sm:text-[16px]">
                A calm, light-filled studio for precision cuts, lived-in colour
                and restorative hair care — tailored to you, never rushed.
              </p>
            </Reveal>

            <Reveal trigger="mount" delayMs={450}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link href="/#contact" className="btn-primary-light w-full sm:w-auto">
                  Book appointment
                </Link>
                <Link href="/#services" className="btn-outline-light w-full sm:w-auto">
                  View services
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW — FULL-BLEED 4-UP INFINITE SPRING CAROUSEL (#f8f3ef) */}
      <section id="services" className="scroll-mt-24 bg-[#f8f3ef] pt-24 pb-0 sm:pt-32">
        <div className="container-studio">
          <div className="mx-auto max-w-[750px] text-center">
            <Reveal>
              <SectionEyebrow label="SERVICES" centered />
            </Reveal>
            <SplitBlurHeading
              lines={["CARE THAT BEGINS", "WITH LISTENING."]}
              className="font-display mt-4 text-[clamp(2rem,3.35vw,3rem)] leading-[1.16] tracking-[0.02em] text-[#331f1f] uppercase"
            />
            <Reveal>
              <p className="mx-auto mt-4 max-w-[500px] text-[15px] leading-relaxed text-[#6e5c57]">
                Every appointment starts with a consultation, so the result suits
                your hair, your routine and your style.
              </p>
            </Reveal>
          </div>
        </div>

        <ServicesCarousel />
      </section>

      {/* MENU / PRICING (#ffffff) */}
      <section id="pricing" className="scroll-mt-24 bg-white py-24 sm:py-32">
        <div className="container-studio max-w-[1200px]">
          <div>
            <Reveal>
              <SectionEyebrow label="MENU" />
            </Reveal>
            <SplitBlurHeading
              lines={["ONE MENU. HONEST PRICES."]}
              className="font-display mt-4 text-[clamp(2rem,3.35vw,3rem)] leading-[1.16] tracking-[0.02em] text-[#331f1f] uppercase"
            />
            <Reveal>
              <p className="mt-4 max-w-[520px] text-[15px] leading-relaxed text-[#6e5c57]">
                Every price starts from the time the service takes. Your stylist
                confirms the final price during your consultation, before we
                begin.
              </p>
            </Reveal>
          </div>

          <PricingAccordion />

          <Reveal className="mt-10">
            <Link href="/#contact" className="btn-primary-dark">
              Book a service
            </Link>
          </Reveal>
        </div>
      </section>

      {/* SELECTED WORK — 3D CONCAVE INSIDE-CYLINDER CAROUSEL (#f8f3ef) */}
      <section id="work" className="scroll-mt-24 bg-[#f8f3ef] pt-24 pb-8 sm:pt-32">
        <div className="container-studio text-center">
          <div className="mx-auto max-w-[720px]">
            <Reveal>
              <SectionEyebrow label="SELECTED WORK" centered />
            </Reveal>
            <SplitBlurHeading
              lines={["A LOOK AT RECENT", "TRANSFORMATIONS."]}
              className="font-display mt-4 text-[clamp(2rem,3.35vw,3rem)] leading-[1.16] tracking-[0.02em] text-[#331f1f] uppercase"
            />
          </div>
        </div>

        <WorkGallery />
      </section>

      {/* FOUNDER + SKILLED TEAM (#f8f3ef) */}
      <section id="team" className="scroll-mt-24 bg-[#f8f3ef] pt-24 pb-24 sm:pt-32 sm:pb-32">
        <div className="container-studio">
          {/* Founder 2-Column Split — Exact Ja/Ya scale(0.9) y(-16px) photo drop-in */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal
              variant="scale-drop"
              threshold={0.35}
              className="lg:col-span-6"
            >
              <div className="relative h-[420px] w-full overflow-hidden bg-[#efe5dc] lg:h-[560px]">
                <img
                  src={FOUNDER.image}
                  alt={`${FOUNDER.name}, founder of ${BRAND.name}`}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </Reveal>

            <Reveal className="lg:col-span-6">
              <SectionEyebrow label={FOUNDER.eyebrow} />
              <SplitBlurHeading
                lines={[FOUNDER.name]}
                className="font-display mt-4 text-[clamp(2rem,3.35vw,3rem)] leading-[1.16] tracking-[0.02em] text-[#331f1f] uppercase"
              />
              <p className="mt-5 text-[15px] leading-relaxed text-[#6e5c57]">
                {FOUNDER.bio1}
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-[#6e5c57]">
                {FOUNDER.bio2}
              </p>
              <div className="mt-8">
                <Link href="/#contact" className="btn-outline-dark">
                  {FOUNDER.ctaLabel}
                </Link>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Skilled Team — Exact Salonpro SplitBlurHeading + Infinite Draggable 4-up Carousel */}
        <div className="mt-20 sm:mt-24">
          <div className="container-studio text-center">
            <SplitBlurHeading
              as="h3"
              lines={["SKILLED TEAM, WARM HEARTS."]}
              className="font-display text-[32px] leading-[40px] tracking-[0.02em] text-[#331f1f] uppercase"
            />
          </div>
          <TeamCarousel />
        </div>
      </section>

      {/* RESULTS — BEFORE & AFTER WITH PER-IMAGE SCALE-DROP REVEALS (#efe5dc) */}
      <section id="results" className="scroll-mt-24 bg-[#efe5dc] py-24 sm:py-32">
        <div className="container-studio">
          <div className="max-w-[720px]">
            <Reveal>
              <SectionEyebrow label="RESULTS" />
            </Reveal>
            <SplitBlurHeading
              lines={["REAL TRANSFORMATIONS."]}
              className="font-display mt-4 text-[clamp(1.85rem,3.6vw,3rem)] leading-[1.1] tracking-[0.02em] text-[#331f1f] uppercase"
            />
            <Reveal>
              <p className="mt-4 max-w-[480px] text-[15px] leading-relaxed text-[#6e5c57]">
                Every look is created in-studio — no filters, just thoughtful
                technique and good light.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 space-y-16">
            {RESULTS_TRANSFORMATIONS.map((item) => (
              <article key={item.title}>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-0">
                  <Reveal variant="scale-drop" threshold={0.35}>
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#e6dad2]">
                      <img
                        src={item.beforeImage}
                        alt={item.beforeAlt}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <p className="mt-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#6e5c57]">
                      BEFORE
                    </p>
                  </Reveal>

                  <Reveal variant="scale-drop" delayMs={100} threshold={0.35}>
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#e6dad2]">
                      <img
                        src={item.afterImage}
                        alt={item.afterAlt}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <p className="mt-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#6e5c57]">
                      AFTER
                    </p>
                  </Reveal>
                </div>

                <Reveal className="mt-5">
                  <h3 className="font-display text-[19px] tracking-[0.03em] text-[#331f1f] uppercase sm:text-[21px]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[13px] text-[#6e5c57]">
                    {item.meta}
                  </p>
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* KIND WORDS — DUAL OPPOSITE-DIRECTION DRAGGABLE TICKERS (#f8f3ef) */}
      <section className="overflow-hidden bg-[#f8f3ef] py-24 sm:py-32">
        <div className="container-studio text-center">
          <Reveal>
            <SectionEyebrow label="KIND WORDS" centered />
          </Reveal>
          <SplitBlurHeading
            lines={["LOVED BY OUR CLIENTS."]}
            className="font-display mt-4 text-[clamp(2rem,3.8vw,3rem)] leading-[1.1] tracking-[0.02em] text-[#331f1f] uppercase"
          />
        </div>

        <ReviewsMarquee />
      </section>

      {/* FAQ (#ffffff) */}
      <section id="faq" className="scroll-mt-24 bg-white py-24 sm:py-32">
        <div className="container-studio grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionEyebrow label="FAQ" />
            </Reveal>
            <SplitBlurHeading
              lines={["QUESTIONS,", "ANSWERED."]}
              className="font-display mt-4 text-[clamp(2rem,3.8vw,3rem)] leading-[1.1] tracking-[0.02em] text-[#331f1f] uppercase"
            />
            <Reveal>
              <p className="mt-4 max-w-[340px] text-[15px] leading-relaxed text-[#6e5c57]">
                Can’t find what you’re looking for? Reach out and we’ll gladly
                help.
              </p>
              <div className="mt-7">
                <Link href="/#contact" className="btn-outline-dark">
                  Contact us
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-7">
            <FaqAccordion />
          </Reveal>
        </div>
      </section>

      {/* CONTACT & MAP (#331f1f) */}
      <section id="contact" className="scroll-mt-24 bg-[#331f1f] py-24 text-[#f8f3ef] sm:py-32">
        <div className="container-studio">
          <div className="max-w-[500px]">
            <Reveal>
              <SectionEyebrow label="CONTACT" light />
            </Reveal>
            <SplitBlurHeading
              lines={["BOOK YOUR VISIT."]}
              className="font-display mt-4 text-[clamp(2rem,3.8vw,3rem)] leading-[1.1] tracking-[0.02em] text-[#f8f3ef] uppercase"
            />
            <Reveal>
              <p className="mt-4 text-[15px] leading-relaxed text-[#e6dad2]">
                Tell us a little about what you’re after and we’ll reply within
                one working day.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <BookingForm />
            </Reveal>

            <Reveal delayMs={80} className="min-h-[360px] overflow-hidden bg-[#efe5dc] lg:col-span-5 lg:min-h-full">
              <iframe
                title="Vela Studio Soho London Map"
                src={BRAND.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[360px] w-full border-0"
              />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
