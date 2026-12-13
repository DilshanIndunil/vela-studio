export const BRAND = {
  name: "VELA STUDIO",
  shortName: "VELA",
  tagline: "Soft, considered beauty for every day.",
  locationShort: "Soho, London",
  addressLine1: "18 Berwick Street",
  addressLine2: "Soho, London W1F 0PU",
  hoursLine1: "Tue – Sat, 9am – 7pm",
  hoursLine2: "Sun, 10am – 4pm",
  email: "studio@velastudio.co.uk",
  phone: "+44 20 7946 0821",
  phoneHref: "tel:+442079460821",
  mapEmbedUrl:
    "https://www.google.com/maps?q=18+Berwick+Street+Soho+London+W1F+0PU&z=15&output=embed",
  aboutShort:
    "Vela Studio is a calm, light-filled sanctuary for hair, skin and beauty — thoughtfully crafted, never rushed.",
  copyright: "© 2026 Vela Studio Hair & Beauty",
} as const;

export const ANNOUNCEMENTS = [
  "New: signature botanical gloss treatment",
  "Free consultation with every colour booking",
  "10% off your first visit when you book online",
  "Digital & linen-wrapped gift cards now available",
] as const;

export const NAV_LINKS = [
  { label: "services", href: "/#services" },
  { label: "pricing", href: "/#pricing" },
  { label: "work", href: "/#work" },
  { label: "team", href: "/#team" },
  { label: "results", href: "/#results" },
  { label: "faq", href: "/#faq" },
] as const;

export const SERVICES_OVERVIEW = [
  {
    num: "01",
    title: "Hair",
    description:
      "Cuts, colour and styling tailored to your texture and the way you wear it.",
    price: "From £75",
    categoryId: "hair",
  },
  {
    num: "02",
    title: "Nails",
    description:
      "Manicures, pedicures and gel finishes with a flawless, lasting shine.",
    price: "From £38",
    categoryId: "nails",
  },
  {
    num: "03",
    title: "Laser Hair Removal",
    description:
      "Smooth, long-lasting results with clinical-grade gentle lasers.",
    price: "From £55",
    categoryId: "laser",
  },
  {
    num: "04",
    title: "Skin",
    description:
      "Facials and restorative treatments for a clear, calm, healthy glow.",
    price: "From £85",
    categoryId: "skin",
  },
  {
    num: "05",
    title: "Body",
    description:
      "Massage and botanical body rituals to relax, restore and renew.",
    price: "From £80",
    categoryId: "body",
  },
  {
    num: "06",
    title: "Beauty",
    description:
      "Makeup, brows and lashes for every day and every occasion.",
    price: "From £45",
    categoryId: "beauty",
  },
] as const;

export interface MenuItem {
  name: string;
  description: string;
  price: string;
  duration: string;
}

export interface MenuCategory {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  items: MenuItem[];
}

export const PRICING_MENU: MenuCategory[] = [
  {
    id: "hair",
    num: "01",
    title: "HAIR",
    subtitle: "Cuts, colour and care, shaped to your texture and the way you wear it.",
    items: [
      {
        name: "Signature cut",
        description: "Consultation, wash, precision cut and finish.",
        price: "from £75",
        duration: "60 min",
      },
      {
        name: "Colour & balayage",
        description: "Soft, dimensional colour with a natural grow-out.",
        price: "from £155",
        duration: "150 min",
      },
      {
        name: "Gloss & tone",
        description: "A luminous shine and tone refresh.",
        price: "from £68",
        duration: "45 min",
      },
      {
        name: "Treatment ritual",
        description: "Deep bond repair for stronger, calmer hair.",
        price: "from £65",
        duration: "45 min",
      },
    ],
  },
  {
    id: "nails",
    num: "02",
    title: "NAILS",
    subtitle: "Manicures and pedicures with a flawless, lasting finish.",
    items: [
      {
        name: "Classic manicure",
        description: "Shape, detailed cuticle care and breathable polish.",
        price: "from £38",
        duration: "40 min",
      },
      {
        name: "Gel manicure",
        description: "Long-wear builder gel colour with a mirror shine.",
        price: "from £52",
        duration: "50 min",
      },
      {
        name: "Spa pedicure",
        description: "Botanical soak, scrub, massage and polish.",
        price: "from £62",
        duration: "60 min",
      },
      {
        name: "Nail art",
        description: "Minimalist or French hand-painted accents, priced per set.",
        price: "from £18",
        duration: "30 min",
      },
    ],
  },
  {
    id: "laser",
    num: "03",
    title: "LASER HAIR REMOVAL",
    subtitle: "Clinical-grade laser sessions calibrated for comfort and lasting smoothness.",
    items: [
      {
        name: "Underarms",
        description: "A quick, gentle and effective session.",
        price: "from £55",
        duration: "15 min",
      },
      {
        name: "Bikini line",
        description: "Precise and comfortable cooling-tip treatment.",
        price: "from £85",
        duration: "20 min",
      },
      {
        name: "Full legs",
        description: "Complete coverage with soothing post-care balm.",
        price: "from £195",
        duration: "45 min",
      },
      {
        name: "Upper lip & chin",
        description: "Targeted, ultra-gentle facial laser session.",
        price: "from £45",
        duration: "15 min",
      },
    ],
  },
  {
    id: "skin",
    num: "04",
    title: "SKIN",
    subtitle: "Restorative facials designed around calm barrier health.",
    items: [
      {
        name: "Signature facial",
        description: "Cleanse, gentle enzyme exfoliation, mask and lymphatic massage.",
        price: "from £85",
        duration: "60 min",
      },
      {
        name: "Hydrating facial",
        description: "Deep moisture infusion for dry, travel-tired skin.",
        price: "from £105",
        duration: "75 min",
      },
      {
        name: "Peel & renew",
        description: "A gentle botanical resurfacing treatment.",
        price: "from £125",
        duration: "60 min",
      },
      {
        name: "LED light therapy",
        description: "Calming and brightening clinical light add-on.",
        price: "from £40",
        duration: "25 min",
      },
    ],
  },
  {
    id: "body",
    num: "05",
    title: "BODY",
    subtitle: "Unhurried touch and warm aromatic oils to release everyday tension.",
    items: [
      {
        name: "Relaxing massage",
        description: "Slow, flowing full-body aromatherapy massage.",
        price: "from £85",
        duration: "60 min",
      },
      {
        name: "Deep tissue massage",
        description: "Focused work on stubborn tension and shoulder knots.",
        price: "from £95",
        duration: "60 min",
      },
      {
        name: "Body scrub",
        description: "Mineral exfoliation and a warm nourishing oil finish.",
        price: "from £80",
        duration: "50 min",
      },
      {
        name: "Back & shoulder ritual",
        description: "Targeted tension relief for desk-bound days.",
        price: "from £60",
        duration: "40 min",
      },
    ],
  },
  {
    id: "beauty",
    num: "06",
    title: "BEAUTY",
    subtitle: "Understated polish for everyday wear and milestone moments.",
    items: [
      {
        name: "Makeup application",
        description: "Luminous, skin-first polish for any occasion.",
        price: "from £85",
        duration: "60 min",
      },
      {
        name: "Brow shape & tint",
        description: "Defined, natural-looking feathered brows.",
        price: "from £45",
        duration: "30 min",
      },
      {
        name: "Lash lift & tint",
        description: "Lifted, darker natural lashes with zero extensions.",
        price: "from £65",
        duration: "50 min",
      },
      {
        name: "Bridal makeup",
        description: "Includes a full studio trial and wedding-day finish.",
        price: "from £175",
        duration: "90 min",
      },
    ],
  },
];

export const SELECTED_WORK = [
  {
    src: "/images/work-1.jpg",
    alt: "Dimensional honey-espresso balayage waves styled at Vela Studio",
    caption: "Lived-in Balayage",
  },
  {
    src: "/images/work-2.jpg",
    alt: "Glossy French precision bob haircut at Vela Studio Soho",
    caption: "Precision Bob",
  },
  {
    src: "/images/work-3.jpg",
    alt: "Deep burgundy French almond gel manicure at Vela Studio",
    caption: "Burgundy French",
  },
  {
    src: "/images/work-4.jpg",
    alt: "Luminous hydrated glass-skin facial result at Vela Studio",
    caption: "Botanical Facial",
  },
  {
    src: "/images/result-hair-after.jpg",
    alt: "Rich chestnut brunette colour and voluminous blowout",
    caption: "Gloss & Blowout",
  },
  {
    src: "/images/hero-mobile.jpg",
    alt: "Warm sunlit styling suite finish at Vela Studio Soho",
    caption: "Studio Finish",
  },
] as const;

export const FOUNDER = {
  eyebrow: "MEET THE FOUNDER",
  name: "CAMILLE LAURENT",
  bio1: "With over sixteen years behind the chair, Camille founded Vela Studio on a simple belief: great hair and beauty care should feel calm, personal and beautifully unhurried.",
  bio2: "Trained in Paris and Milan, she leads a small Soho team that treats every appointment as a considered, one-to-one experience.",
  ctaLabel: "Book with Camille",
  image: "/images/founder.jpg",
} as const;

export const TEAM_MEMBERS = [
  {
    name: "Freya Lindholm",
    role: "Senior stylist",
    image: "/images/team-1.jpg",
  },
  {
    name: "Amara Okafor",
    role: "Colour specialist",
    image: "/images/team-2.jpg",
  },
  {
    name: "Sora Takahashi",
    role: "Texture specialist",
    image: "/images/team-3.jpg",
  },
  {
    name: "Chiara Bellini",
    role: "Bridal & styling",
    image: "/images/team-4.jpg",
  },
] as const;

export const RESULTS_TRANSFORMATIONS = [
  {
    title: "BURGUNDY FRENCH ALMOND NAILS",
    meta: "Gel extensions + hand-painted tips · 2 hrs",
    beforeImage: "/images/result-nails-before.jpg",
    beforeAlt: "Natural bare nails before manicure at Vela Studio",
    afterImage: "/images/result-nails-after.jpg",
    afterAlt: "Glossy burgundy French almond gel nails after manicure",
  },
  {
    title: "RICH BRUNETTE COLOUR & STYLE",
    meta: "Colour, blowout styling + care treatment · 3 hrs",
    beforeImage: "/images/result-hair-before.jpg",
    beforeAlt: "Grown-out light brown hair before colour and gloss treatment",
    afterImage: "/images/result-hair-after.jpg",
    afterAlt: "Glossy rich chestnut brunette colour and blowout waves",
  },
] as const;

export type KindWordTile =
  | {
      type: "quote";
      quote: string;
      author: string;
      service: string;
    }
  | {
      type: "photo";
      src: string;
      alt: string;
    };

export const KIND_WORDS_ROW_1: KindWordTile[] = [
  {
    type: "quote",
    quote:
      "“The calmest salon I’ve ever visited in London. Camille listened carefully, then gave me the best colour I’ve had in years.”",
    author: "Claire D.",
    service: "COLOUR & BALAYAGE",
  },
  {
    type: "photo",
    src: "/images/work-4.jpg",
    alt: "Restorative facial treatment at Vela Studio",
  },
  {
    type: "quote",
    quote:
      "“Precise, thoughtful and never rushed. My cut grows out effortlessly and I feel like myself again.”",
    author: "Priya N.",
    service: "CUT & STYLE",
  },
  {
    type: "quote",
    quote:
      "“They made my wedding morning completely effortless. My hair stayed luminous from the ceremony to the last dance.”",
    author: "Jessica M.",
    service: "BRIDAL STYLING",
  },
];

export const KIND_WORDS_ROW_2: KindWordTile[] = [
  {
    type: "photo",
    src: "/images/work-3.jpg",
    alt: "Burgundy French manicure detail at Vela Studio",
  },
  {
    type: "quote",
    quote:
      "“Walked in nervous about a big change and walked out feeling like myself. The team is warm and the result is exactly what I pictured.”",
    author: "Maya R.",
    service: "COLOUR & GLOSS",
  },
  {
    type: "quote",
    quote:
      "“My nails have never lasted this long. Spotless studio, lovely people and not a single rushed minute.”",
    author: "Sofia L.",
    service: "NAILS",
  },
  {
    type: "photo",
    src: "/images/work-1.jpg",
    alt: "Glossy dimensional balayage waves styled at Vela Studio",
  },
];

export const FAQS = [
  {
    question: "What should I expect at my first visit?",
    answer:
      "Every first appointment begins with a relaxed 10–15 minute consultation over herbal tea or espresso. Your stylist listens to your routine, assesses your hair or skin health, and confirms the exact plan and pricing before we begin.",
  },
  {
    question: "How far in advance should I book?",
    answer:
      "For weekday cuts, nails, or facials, one to two weeks is usually plenty. For Saturday appointments, balayage transformations, or bridal trials, we recommend reserving three to four weeks ahead.",
  },
  {
    question: "Do you offer patch tests for colour?",
    answer:
      "Yes — complimentary sensitivity patch tests are offered for all new colour, brow tint, and lash lift clients at least 48 hours prior to your appointment.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "Plans change, and we completely understand. You may reschedule or cancel free of charge up to 24 hours before your appointment. Cancellations within 24 hours incur a 50% studio fee.",
  },
  {
    question: "Which products do you use?",
    answer:
      "We work exclusively with clean, botanical-forward professional lines chosen for gentle chemistry, lasting shine, and scalp & barrier health — all vegan and cruelty-free.",
  },
] as const;
