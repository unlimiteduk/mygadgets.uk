import { SITE, canonical } from "@/data/site";

export function localBusinessSchema() {
  return {
    "@type": ["LocalBusiness", "ComputerStore"],
    "@id": `${SITE.domain}/#business`,
    name: SITE.name,
    legalName: SITE.legalName,
    url: canonical("/"),
    image: `${SITE.domain}${SITE.brandImage}`,
    logo: `${SITE.domain}${SITE.brandLogo}`,
    telephone: "+44 20 8847 4747",
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+44 20 8847 4747",
        contactType: "customer service",
        name: "Landline",
        areaServed: "GB",
        availableLanguage: "English",
      },
      {
        "@type": "ContactPoint",
        telephone: "+44 7918 440326",
        contactType: "customer service",
        name: "Mobile & WhatsApp",
        areaServed: "GB",
        availableLanguage: "English",
      },
    ],
    email: SITE.email,
    description:
      "Independent repair shop in Whitton, Twickenham, repairing MacBooks for 20 years and specialising in component-level MacBook logic board repair under the microscope: no-power, no-backlight, USB-C and liquid-damage faults, and data recovery from dead MacBooks. MacBook board repair is also accepted by post from anywhere in the UK. Also MacBook screens, batteries and keyboards, Windows laptop repair for HP, Dell, Lenovo, ASUS, Acer and MSI, PlayStation and Xbox HDMI port repair, and iMac and PC repair.",
    knowsAbout: [
      "MacBook logic board repair",
      "Component-level board repair",
      "MacBook no power repair",
      "MacBook backlight repair",
      "MacBook USB-C port repair",
      "MacBook liquid damage repair",
      "MacBook data recovery",
      "Mail-in MacBook repair",
      "Laptop motherboard repair",
      "MacBook repair",
      "MacBook screen repair",
      "MacBook battery replacement",
      "Computer repair",
      "Laptop repair",
      "Windows laptop repair",
      "HP laptop repair",
      "Dell laptop repair",
      "Lenovo laptop repair",
      "ASUS laptop repair",
      "Acer laptop repair",
      "MSI laptop repair",
      "Laptop battery replacement",
      "Laptop screen replacement",
      "SSD upgrade",
      "Data recovery",
      "PlayStation repair",
      "Xbox repair",
      "HDMI port repair",
      "iMac repair",
      "PC repair",
      "iPad repair",
      "iPhone repair",
      "Samsung Galaxy repair",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: `${SITE.street}, ${SITE.locality}`,
      addressLocality: SITE.region,
      postalCode: SITE.postcode,
      addressCountry: SITE.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.geo.lat,
      longitude: SITE.geo.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "10:30",
        closes: "17:00",
      },
    ],
    areaServed: [
      "Whitton",
      "Twickenham",
      "Hounslow",
      "Feltham",
      "Isleworth",
      "Hanworth",
      "Teddington",
      "St Margarets",
      "Richmond",
      "Bedfont",
      "Heston",
      "TW1",
      "TW2",
      "TW3",
      "TW5",
      "TW7",
      "TW9",
      "TW11",
      "TW13",
      "TW14",
    ],
    hasMap: SITE.socials.gbp,
    sameAs: [
      SITE.socials.gbp,
      SITE.socials.facebook,
      SITE.socials.instagram,
      SITE.socials.tiktok,
    ],
  };
}

export function breadcrumbSchema(items: { name: string; path?: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      ...(it.path ? { item: canonical(it.path) } : {}),
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/**
 * Product schema for a device the shop can name. No Offer and no price:
 * amounts are not published, and an empty stock list must not invent one.
 * The ComputerStore node already on every page is the store markup.
 */
export function refurbishedProductSchema(product: {
  slug: string;
  name: string;
  summary: string;
  image?: string;
}) {
  const page = canonical("/buy-refurbished/");
  const image = product.image
    ? product.image.startsWith("http")
      ? product.image
      : `${SITE.domain}${product.image}`
    : undefined;
  return {
    "@type": "Product",
    "@id": `${page}#${product.slug}`,
    name: product.name,
    description: product.summary,
    url: `${page}#${product.slug}`,
    itemCondition: "https://schema.org/RefurbishedCondition",
    ...(image ? { image } : {}),
  };
}
