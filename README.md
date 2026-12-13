# VELA STUDIO

A calm, light-filled editorial hair & beauty salon website built for **VELA STUDIO** in Soho, London. Crafted with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS v4** in a **Warm Cream Alabaster (`#f8f3ef`), Soft Sand (`#efe5dc`) & Deep Chocolate Espresso (`#331f1f`)** aesthetic.

---

## About VELA STUDIO

**VELA STUDIO** (*"Soft, considered beauty for every day."*) is a boutique London sanctuary for precision cuts, lived-in colour, gel manicures, clinical laser hair removal, restorative facials, and bridal styling — founded by Camille Laurent.

- **Location:** 18 Berwick Street, Soho, London W1F 0PU, United Kingdom
- **Hours:** Tue – Sat, 9am – 7pm · Sun, 10am – 4pm
- **Phone:** `+44 20 7946 0821`
- **Email:** `studio@velastudio.co.uk`

---

## Screenshots

### Desktop — Editorial Hero
![VELA STUDIO Soho Desktop Hero](docs/screenshots/desktop-hero.png)

### Desktop — Transparent Pricing Menu
![VELA STUDIO Pricing Accordion](docs/screenshots/desktop-pricing.png)

### Mobile — Portrait Hero (`390×844`)
<p align="center">
  <img src="docs/screenshots/mobile-hero.png" alt="VELA STUDIO Mobile View" width="340" />
</p>

---

## Key Highlights

- **Editorial Landing & Legal Routes:** Full-bleed hero with announcement marquee bar, 6-category Services Overview, expandable 6-category Transparent Pricing Menu accordion, draggable Selected Work gallery, Founder & 4-stylist Skilled Team showcase, side-by-side Before & After Real Transformations, 2-row mixed quote/photo Kind Words editorial grid, 2-column FAQ accordion, Dark Espresso Booking Form + Soho London Google Map, plus `/privacy-policy`, `/terms-and-conditions`, and custom `404` page.
- **Typography & Design System:** Zero-CLS `next/font/google` pairing of **Faculty Glyphic** and **Jost**, sharp-cornered architectural CTAs, and pure-CSS scroll-aware sticky navbar (`hero` → `solid`).
- **Mobile-First Art Direction:** Single-download `<picture>` serving bespoke `16:9` desktop and `3:4` portrait mobile hero photography, Retina-optimized JPEGs, and clean `375px` / `390px` / `768px` / `1440px` responsiveness.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4 + Custom CSS Design Tokens
- **Icons:** Lucide React
- **Fonts:** Faculty Glyphic & Jost (`next/font/google`)
- **Package Manager:** Bun

---

## Running Locally

### 1. Install dependencies
```bash
bun install
```

### 2. Start the development server
```bash
bun run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production build & preview
```bash
bun run build
bun run start
```
