/**
 * consts.ts — THE ONLY FILE EDITED PER SITE (MH Painting instance).
 *
 * Every business fact, brand token and service lives here; pages read from this
 * object and never hardcode a phone, address, service or colour.
 *
 * Claims discipline (EKO §6): only what is verifiably true is asserted —
 *   - 9 years is MAX'S personal experience, never "years in business" (Co. is new).
 *   - Only Dulux Accredited + fully insured (NOT Master Painters / Resene / coatings).
 *   - Reviews mirror GBP exactly (5.0 / 36) — single source, injected everywhere.
 *   - Free house wash is delivered via partner So Clean — credited, not implied in-house.
 * Service-area business: address + geo are intentionally omitted from schema;
 *   areaServed carries the location signal instead (per Bok: "area service").
 */

export const BUSINESS = {
  // --- Identity ---
  name: "mh painting",
  legalName: "MH Painting Limited",
  nzbn: "9429048898102",
  owner: "Max Hindley",
  tagline: "New builds, repaints and plastering in north Auckland",
  // Leads with the registered name so the exact brand query ("mh painting limited") matches the home page.
  seoTitle: "MH Painting Limited | Painters & Plasterers, North Auckland", // home <title> (<=65)
  // Every spelling of the business name people search for (schema alternateName).
  alternateNames: ["MH Painting Limited", "MH Painting", "mh painting"],
  url: "https://mhpainting.co",
  logo: "/logo.png",

  // --- Contact / NAP (mobile only; address hidden — service-area business) ---
  phone: "020 4076 7979",
  email: "max@mhpainting.co",
  // address + geo intentionally omitted: areaServed-only (Bok decision).
  // Corrected coverage block (2026-07-17 geo-signal sweep): mirrors the GBP
  // service area exactly — whole North Shore (harbour bridge up) through to
  // Warkworth, Gulf Harbour to Helensville, plus the Northland/out-of-block
  // towns GBP lists. Confirmed by Freddie 2026-07-17. Nothing narrowed —
  // this is the single source for every areaServed (schema) and every
  // corridor mention (via `coverageSummary` below); never retype a suburb
  // list anywhere else.
  areaServed: [
    "Takapuna", "Long Bay", "Albany", "Browns Bay", "North Shore",
    "Silverdale", "Millwater", "Milldale", "Orewa", "Hatfields Beach", "Waiwera", "Red Beach", "Hibiscus Coast",
    "Whangaparāoa", "Gulf Harbour", "Stanmore Bay", "Manly",
    "Warkworth", "Rodney",
    "Riverhead", "Kumeu", "Huapai", "Waimauku", "Coatesville", "Helensville",
    "Waipu", "Mangawhai", "Te Arai", "Muriwai", "Matakana", "Snells Beach",
    "Westgate", "Hobsonville",
    "Auckland",
  ],

  // Service-area tiles for the trust block (2026-12-18, Freddie: Takapuna to
  // Warkworth/Mangawhai, Hibiscus Coast across to West Auckland, a circle
  // round Kumeu, Westgate and Hobsonville, back to the North Shore).
  serviceAreaGroups: [
    { name: "Rodney", places: "Mangawhai · Matakana · Warkworth · Snells Beach · Te Arai" },
    { name: "Hibiscus Coast", places: "Orewa · Silverdale · Whangaparāoa · Millwater" },
    { name: "North Shore", places: "Albany · Long Bay · Browns Bay · Takapuna" },
    { name: "North West", places: "Kumeu · Westgate · Hobsonville · Riverhead" },
  ],

  // Hand-written prose corridor summary — the single source for every
  // sentence-form mention of coverage (footer, home, contact, FAQ, roof
  // page). Never .join() `areaServed` into copy: the array drives machine
  // surfaces (schema, suburb chips), this drives human-readable prose, so
  // adding a new suburb to the array doesn't silently mangle a sentence.
  // 2026-12-18 (Freddie): Takapuna to Mangawhai, west to Kumeu, Westgate and Hobsonville.
  coverageSummary: "Takapuna to Mangawhai: the North Shore, Hibiscus Coast and Rodney, and out west to Kumeu, Westgate and Hobsonville",
  coverageSummaryShort: "North Auckland, Takapuna to Mangawhai",

  // Suburbs that have earned a dedicated page (proof-gated: a real local job
  // + photos). Home-page suburb chips link here; everything else stays a
  // plain chip. Add a suburb only when its page exists.
  areaPages: {
    "Millwater": "/house-painters-millwater/",
    "Rodney": "/house-painting-rodney/",
    "Whangaparāoa": "/villa-painting-whangaparaoa/",
  } as Record<string, string>,

  // Max's typical exterior repaint price (relayed by Freddie, 2026-11-08:
  // "average is around 15k but depends so much on size and prep"). Always
  // shown with that caveat; never as a quote or a per-m2 rate. Used only on
  // the Rodney page so far.
  // 2026-12-18 (Freddie): the figure is EXCLUDING GST, so it is always stated with "plus GST".
  typicalExteriorRepaint: "around $15,000 plus GST",

  // How Max checks for hidden moisture before painting (Freddie, 2026-11-08:
  // "he uses moisture meters and infrared"). Don't upgrade this to a named
  // device or to a building-inspection service.
  moistureChecks: "moisture meters and infrared",

  // Facts confirmed by Freddie 2026-12-18 (relayed from Max). Single source for
  // the FAQs and the villa page. Nothing here is a price or a guarantee.
  scaffolding: "Scaffolding is not included in our quote. Max has a trade agreement with a scaffolding company, so it can be arranged for you and priced separately.",
  testing: "Max can test for lead and asbestos when either is suspected.",
  moistureResponse: "Readings are taken with a moisture meter. If an inside wall reads high, it is dried with dehumidifiers. If an outside wall reads high, we open it up or wait for sunshine before painting.",
  // Tindalls Beach villa (Freddie 2026-12-18): scope facts only, no products or dates.
  tindalls: {
    weeks: 4,
    condition: "The western side, which gets the early sun, was in very bad condition. There was a lot of timber repair and some timber replaced, some epoxy repairs, and a lot of sanding, especially on the window and door frames.",
    summary: "It was a four-week job. The western side, which gets the early sun, was in very bad condition. There was a lot of timber repair and some timber replaced, some epoxy repairs, and a lot of sanding, especially on the window and door frames.",
  },

  // Dulux accreditation hub page — every Dulux badge links here.
  // Renewed (Freddie, 2026-12-18); no renewal date or number on record, so none is stated.
  // If it lapses, pull the badge, this page AND hasCredential in Schema.astro.
  duluxPage: "/dulux-accredited-painter-auckland/",

  // --- Google Ads conversion tracking (2026-11-02) ---
  // Fill these from Max's Google Ads account: Goals > Conversions > New >
  // Website > "Add a conversion action manually". `id` is the account's tag
  // ID ("AW-123456789"); each label is the part after the slash in that
  // action's send_to ("AW-123456789/AbC-dEfGhIj" -> "AbC-dEfGhIj").
  // While `id` is empty, NO Google script is loaded anywhere on the site.
  googleAds: {
    id: "AW-17889602231", // mh painting limited (117-035-6970)
    // "Submit lead form" manual-event action (ctId 7470454290). Fired on
    // /thank-you/ by Base.astro. The old URL-rule action ("Submit lead form
    // (https://www.mhpainting.co/)") watches www.mhpainting.co/thank-you,
    // which the apex-domain site never serves, so it has recorded nothing.
    // Set that one to Secondary in Google Ads so leads aren't double-counted.
    leadLabel: "ppesCJKsmOobELfVttJC",
    callLabel: "ZrR5CNufzrQdELfVttJC", // "Phone call click (website)" — any tel: link tap
  },

  // --- Schema type ---
  schemaType: "HousePainter",
  priceRange: "$$",

  // --- Services (drive the services grid + Service schema). No steel coatings (Bok). ---
  // Six cards: new build + repaint (interiors/exteriors), plastering, roof. Commercial
  // painting is asserted in schema only (schemaServices) — no card per Max.
  // Each `icon` names a file in public/icons/ (real commissioned clay-render
  // icons — see docs brief "Fresh Coat" v1 §1). One per service, kept here so
  // the icon a service shows is a single-sourced fact like the copy.
  services: [
    { title: "New build interiors",  icon: "icon-house.png",    blurb: "New build interiors require speed and flexibility without sacrificing quality. We prep thoroughly, then spray-finish everything except the final coat on the walls, which we cut and roll to perfection." },
    { title: "New build exteriors",  icon: "icon-roller.png",   blurb: "With ever-changing manufacturer specs, it's important to stay up to date so you never run the risk of voiding the cladding warranty. We carry out the tailored process from prep to final coat with speed and precision." },
    { title: "Repaint interiors",    icon: "icon-interior.png", blurb: "When repainting the interior of a home, we assess the condition and select the correct preparation and system for excellent adhesion and finish. Once we start, we treat your home like it's our own, tidy and respectful, every step of the way." },
    { title: "Repaint exteriors",    icon: "icon-brush.png",    blurb: "Repainting exteriors starts with proper prep: washed, scraped, sanded, filled and primed, depending on what the surface needs. The right system is then applied for excellent adhesion and a finish that stands up to New Zealand's harsh weather." },
    { title: "Plastering",           icon: "icon-trowel.png",   blurb: "A quality paint job starts with quality plastering. New builds get three coats to all joins and screws, sanded back and light-checked. Older homes get cracks dug out, re-taped and plastered properly so they stay gone, and the site is kept tidy every step of the way." },
    { title: "Roof painting",        icon: "icon-roof.png",     href: "/roof-painting-auckland", id: "roof-painting", blurb: "The right paint for your roof type makes all the difference. Properly treated, properly coated and built to handle New Zealand's harsh weather: a premium finish that adds years back onto your roof." },
  ],

  // Services asserted in schema only — real & offered, but no service card (Max's call).
  schemaServices: [
    { title: "Commercial painting", blurb: "Commercial painting for builders and businesses across Auckland and Northland. Interiors and exteriors are prepped and finished to the same standard as our residential work." },
  ],

  // Roof substrates Max paints — confirmed by Freddie 2026-07-16, feeds the
  // /roof-painting-auckland page. Free house wash (So Clean) does NOT apply
  // to roof jobs — full exterior repaints only; never state it on that page.
  roofSubstrates: ["long-run steel", "corrugated iron", "concrete tile", "Decramastic"],
  roofVideo: {
    youtubeId: "BiZbhbclbTM",
    title: "Paint or Replace Your Roof? North Auckland Villa Repaint | mh painting", // real YouTube title, verified (API, 2026-11-28)
    description: "Is your roof worth painting, or is it time for a new one? A hillside villa in north Auckland repainted from faded green to dark charcoal, with the solar panels covered and edge protection all the way round, plus what drives the price and what to check in a roof quote.",
    uploadDate: "2026-11-28T06:26:57Z", // YouTube API publishedAt (when it went public), verified — never guess this
  },

  // --- Trust signals (read by pages; deliberately NOT in schema to avoid self-serving review markup) ---
  experienceYears: 9,                    // MAX's hands-on experience ("9 years on the tools"). NEVER render as business age. Confirmed accurate by Max at go-live (2026-07-16).
  yearsInBusiness: null,                 // Company newly registered — no business-age claim (EKO §6). Keep null.
  accreditations: ["Dulux Accredited Painter"],
  insured: true,
  reviews: {
    rating: 5.0, count: 36, url: "https://g.page/r/CcHmBz0_i51sEBM/review",
    // From the MH Painting Limited Google Business Profile (5.0 / 36, read via the GBP API 2026-12-18).
    // Single source — feeds the footer line and the contact-page carousel heading.
    // Display-only (no review schema). Update rating + count from GBP only.
    // Shown big on the home page (ReviewBand). Verbatim from a public Google review, interior repaint, 14 Dec 2026; reviewer not named.
    spotlight: {
      text: "He was affordable, professional and really easy to deal with. We couldn't be happier with the finished result and would happily recommend Max to anyone looking for a great painter.",
      label: "Google review, interior repaint, December 2026",
    },
    featured: [
      { name: "Susan Bradburn", stars: 5,
        text: "We couldn't be happier with the exterior painting of our house recently. From start to finish they were professional…" },
      { name: "Danielle Bedford", stars: 5,
        text: "Max and his team are very reliable and have great attention to detail. Highly recommend." },
      { name: "Shyeanne Wynhard", stars: 5,
        text: "Max and his team were great to work with, super easy to communicate with, they worked fast and all at a reasonable price!" },
      { name: "Nick Watson", stars: 5,
        text: "I am a repeat customer, and value Max's professionalism, trustworthiness, and for consistently doing a great job at a good price." },
    ],
  },
  offer: "Free house wash with every full exterior repaint, through our partner So Clean.",

  // --- Entity graph (sameAs) — review write-link is a CTA, not a profile.
  // Instagram intentionally absent until the account exists (no placeholder links).
  // Facebook: Max's Page "MH painting limited" (ID 890262937512763), connected 2026-11-09. ---
  sameAs: [
    "https://www.facebook.com/profile.php?id=890262937512763",
    "https://www.linkedin.com/in/max-hindley-982b633a8/",
    "https://www.youtube.com/channel/UCMg_AeF09TxhXhpOokr91bA",
    // Companies Register entry (company no. 9354055, Kaukapakapa) — ties the site to the registered entity.
    "https://app.companiesoffice.govt.nz/co/9354055",
  ],

  // --- Footer social icons (2026-12-18). url: null = not live yet, so the
  // icon is not rendered. Set the URL when the profile exists. Never a placeholder link. ---
  socials: [
    { key: "facebook", label: "Facebook", url: "https://www.facebook.com/profile.php?id=890262937512763" },
    { key: "youtube", label: "YouTube", url: "https://www.youtube.com/channel/UCMg_AeF09TxhXhpOokr91bA" },
    { key: "google", label: "Google reviews", url: "https://g.page/r/CcHmBz0_i51sEBM/review" },
    { key: "instagram", label: "Instagram", url: null as string | null },
    { key: "linkedin", label: "LinkedIn", url: null as string | null },
  ],

  // --- Brand tokens (MH palette: charcoal / terracotta / cream) ---
  // "Fresh Coat" adds the tonal range (soft/deep variants) the redesign's
  // depth (nav blur, marquee, scoper panel, final CTA scrim) needs — same
  // three-colour family as the original Wet Edge tokens above, just more of it.
  brand: {
    bg: "#F4EFE6",          // warm cream
    bgDeep: "#EAE3D5",      // cream, one shade down (area band, cards-on-cream)
    ink: "#221F1C",         // charcoal
    inkSoft: "#6b6053",     // muted warm grey — secondary body text on cream (unchanged, sitewide)
    charcoalSoft: "#33302C",  // charcoal, one shade up — dark PANEL fills (scoper, marquee-adjacent)
    inkDeep: "#191714",     // charcoal, darkest (final CTA backdrop)
    accent: "#BD6A4A",      // terracotta
    accentDeep: "#9E5237",  // terracotta, darkest (hovers/solid-btn depth)
    accentSoft: "#D08A6E",  // terracotta, lightest (on-dark accents/labels)
    line: "#e2d9c9",        // soft warm divider
    fontDisplay: "'Fraunces', Georgia, serif",
    fontBody: "'Inter', -apple-system, sans-serif",
  },
} as const;

/**
 * Indexing switch. The redesigned site is built but must NOT be indexed until
 * Freddie says every GEO ring (videos, GBP, LinkedIn, Instagram, Facebook) is
 * complete. While `open` is false: every page gets <meta name="robots"
 * content="noindex, nofollow">, the Worker adds an X-Robots-Tag header,
 * robots.txt disallows everything, and no sitemap is generated or advertised.
 * To go live in search: set `open` to true, then submit the sitemap.
 */
export const INDEXING = { open: false } as const;
