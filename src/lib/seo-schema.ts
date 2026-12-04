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
      "Computer repair shop in Whitton, Twickenham: MacBook repair and Windows laptop repair for HP, Dell, Lenovo, ASUS, Acer and MSI, including screens, batteries, SSD upgrades and data recovery, plus PlayStation and Xbox HDMI port repair, iMac and PC repair, and refurbished MacBooks.",
    knowsAbout: [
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
      "MacBook repair",
      "MacBook screen repair",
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
      "Refurbished MacBooks",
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
