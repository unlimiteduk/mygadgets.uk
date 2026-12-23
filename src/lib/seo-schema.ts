import { SITE, canonical, openingHoursSpecification, postalAddress } from "@/data/site";

export function localBusinessSchema() {
  return {
    "@type": ["LocalBusiness", "ComputerStore"],
    "@id": `${SITE.domain}/#business`,
    name: SITE.name,
    legalName: SITE.legalName,
    url: canonical("/"),
    image: `${SITE.domain}${SITE.brandImage}`,
    logo: `${SITE.domain}${SITE.brandLogo}`,
    telephone: SITE.telephone,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: SITE.telephone,
        contactType: "customer service",
        name: "Landline",
        areaServed: "GB",
        availableLanguage: "English",
      },
      {
        "@type": "ContactPoint",
        telephone: SITE.mobileTelephone,
        contactType: "customer service",
        name: "Mobile & WhatsApp",
        areaServed: "GB",
        availableLanguage: "English",
      },
    ],
    email: SITE.email,
    description:
      "Independent repair shop in Whitton, Twickenham, repairing MacBooks for 20 years and specialising in component-level MacBook logic board repair under the microscope: no-power, no-backlight, USB-C and liquid-damage faults, and data recovery from dead MacBooks. MacBook board repair is also accepted by post from anywhere in the UK. Also MacBook screens, batteries and keyboards, Windows laptop repair for HP, Dell, Lenovo, ASUS, Acer and MSI, gaming laptop and gaming desktop repair, PlayStation and Xbox HDMI port repair, and iMac and PC repair.",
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
      "Gaming laptop repair",
      "Gaming PC repair",
      "Laptop battery replacement",
      "Laptop screen replacement",
      "SSD upgrade",
      "Data recovery",
      "PlayStation repair",
      "PS5 DualSense stick drift repair",
      "TMR joystick upgrade",
      "Xbox repair",
      "HDMI port repair",
      "iMac repair",
      "PC repair",
      "iPad repair",
      "iPhone repair",
      "Samsung Galaxy repair",
    ],
    address: postalAddress(),
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.geo.lat,
      longitude: SITE.geo.lng,
    },
    openingHoursSpecification: openingHoursSpecification(),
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

const MACBOOK_COLLECTION = "https://mygadgets.uk/collections/all-macbooks";

/** Catalogue markup for live MacBook stock. Prices stay on the Shopify store. */
export function macStockSchema(path: string, familyLabel?: string) {
  const name = familyLabel
    ? `Refurbished ${familyLabel} from My Gadgets Whitton`
    : "Refurbished MacBooks from My Gadgets Whitton";
  return [
    {
      "@type": "OfferCatalog",
      name,
      url: canonical(path),
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Product",
            name: familyLabel ? `Refurbished ${familyLabel}` : "Refurbished MacBooks",
            url: MACBOOK_COLLECTION,
            brand: { "@type": "Brand", name: "Apple" },
          },
          seller: { "@id": `${SITE.domain}/#business` },
          availability: "https://schema.org/OnlineOnly",
          url: MACBOOK_COLLECTION,
        },
      ],
    },
    {
      "@type": "ItemList",
      name: familyLabel ? `Live ${familyLabel} stock` : "Live refurbished MacBook stock",
      url: MACBOOK_COLLECTION,
      itemListOrder: "https://schema.org/ItemListUnordered",
    },
  ];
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
