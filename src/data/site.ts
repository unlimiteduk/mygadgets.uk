// ------------------------------------------------------------------
// Site-wide business data (NAP). Single source of truth.
// ------------------------------------------------------------------

/** Exact Google listing for My Gadgets Whitton. Directions and JSON-LD use this. */
export const MAPS_PLACE =
  "https://maps.google.com/maps?cid=9460298720925105191";

/**
 * Keyless embed for that same place. The maps?q=&output=embed form 301s with
 * X-Frame-Options: SAMEORIGIN, which leaves a blank frame. This is the URL
 * that redirect lands on, and it can be framed.
 */
export const MAPS_EMBED =
  "https://www.google.com/maps/embed?origin=mfe&pb=!1m2!2m1!1sMy+Gadgets+Whitton,+23+High+Street,+Whitton,+Twickenham+TW2+7LB";

export const SITE = {
  // Trading name as listed on the Google Business Profile.
  name: "My Gadgets Whitton",
  legalName: "MY GADGETS LTD",
  domain: "https://www.mygadgetswhitton.co.uk",
  brandLogo: "/logo.png",
  brandImage: "/og-image.png",
  street: "23 High Street",
  locality: "Whitton",
  region: "Twickenham",
  postcode: "TW2 7LB",
  country: "GB",
  geo: { lat: 51.4523533, lng: -0.3578779 },
  landlineDisplay: "020 8847 4747",
  landlineHref: "tel:+442088474747",
  mobileDisplay: "07918 440326",
  mobileHref: "tel:+447918440326",
  /** Primary published call number: the landline. */
  phoneDisplay: "020 8847 4747",
  phoneHref: "tel:+442088474747",
  /** Schema.org telephone values. Same numbers as the display fields above. */
  telephone: "+44 20 8847 4747",
  mobileTelephone: "+44 7918 440326",
  whatsappDisplay: "07918 440326",
  whatsappHref: "https://wa.me/447918440326",
  directionsHref: MAPS_PLACE,
  reviewHref:
    "https://search.google.com/local/writereview?placeid=ChIJQTLW_utzdkgRJ7zSWZC7SYM",
  email: "contact@mygadgets.uk",
  hours: [
    { days: "Monday – Friday", opens: "09:00", closes: "18:00" },
    { days: "Saturday", opens: "10:30", closes: "17:00" },
    { days: "Sunday", opens: "Closed", closes: "" },
  ],
  hoursNote: "Bank holiday hours posted on the door and on Google.",
  repairsWarranty: "3 months",
  refurbWarranty: "3 months",
  parking: "Free 30-minute bays on the High Street outside the shop.",
  socials: {
    facebook: "https://www.facebook.com/mygadgetsuk",
    instagram: "https://www.instagram.com/mygadgetsuk",
    tiktok: "https://www.tiktok.com/@mygadgetsuk",
    trustpilot: "https://uk.trustpilot.com/review/mygadgetsuk.co.uk",
    gbp: MAPS_PLACE,
  },
} as const;

export const AREAS_COVERED = [
  { slug: "whitton", name: "Whitton", postcode: "TW2" },
  { slug: "twickenham", name: "Twickenham", postcode: "TW1" },
  { slug: "hounslow", name: "Hounslow", postcode: "TW3" },
  { slug: "feltham", name: "Feltham", postcode: "TW13" },
  { slug: "isleworth", name: "Isleworth", postcode: "TW7" },
  { slug: "hanworth", name: "Hanworth", postcode: "TW13" },
  { slug: "teddington", name: "Teddington", postcode: "TW11" },
  { slug: "st-margarets", name: "St Margarets", postcode: "TW1" },
  { slug: "richmond", name: "Richmond", postcode: "TW9" },
  { slug: "bedfont", name: "Bedfont", postcode: "TW14" },
  { slug: "heston", name: "Heston", postcode: "TW5" },
] as const;

export function canonical(path: string): string {
  const p = path.endsWith("/") ? path : path + "/";
  return SITE.domain + p;
}

/** "3 months" → "3-month", for phrases such as "3-month warranty". */
export function warrantyHyphen(period: string): string {
  return period.replace(/\s+months?\b/i, "-month");
}

const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

/** Opening hours for JSON-LD, taken from SITE.hours. Closed days are omitted. */
export function openingHoursSpecification() {
  return SITE.hours.flatMap((slot) => {
    if (slot.opens === "Closed") return [];
    const dayOfWeek = slot.days === "Monday – Friday" ? WEEKDAYS : [slot.days];
    return [
      {
        "@type": "OpeningHoursSpecification" as const,
        dayOfWeek,
        opens: slot.opens,
        closes: slot.closes,
      },
    ];
  });
}

export function postalAddress() {
  return {
    "@type": "PostalAddress" as const,
    streetAddress: SITE.street,
    addressLocality: SITE.locality,
    addressRegion: SITE.region,
    postalCode: SITE.postcode,
    addressCountry: SITE.country,
  };
}

/** Short hours line, matching the footer: "Mon–Fri 09:00–18:00". */
export function shortHours(slot: (typeof SITE.hours)[number]): string {
  const days =
    slot.days === "Monday – Friday" ? "Mon–Fri" : slot.days === "Saturday" ? "Sat" : "Sun";
  const time = slot.opens === "Closed" ? "closed" : `${slot.opens}–${slot.closes}`;
  return `${days} ${time}`;
}
