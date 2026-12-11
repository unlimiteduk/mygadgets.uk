// A-number index for /repairs/macbook/. Every MacBook model page must
// appear here. Models without a page are listed so 2012–2026 is covered
// without a thin extra URL.

import { MODELS } from "./models";

export interface MacBookCoverageRow {
  name: string;
  identifier: string;
  years: string;
  /** Dedicated model page. Omitted when the quote is given from this table. */
  slug?: string;
}

export interface MacBookCoverageGroup {
  id: string;
  heading: string;
  intro: string;
  rows: MacBookCoverageRow[];
}

export interface MacBookCoverage {
  id: string;
  heading: string;
  paragraphs: string[];
  groups: MacBookCoverageGroup[];
}

export const MACBOOK_COVERAGE: MacBookCoverage = {
  id: "a-numbers",
  heading: "A-numbers from 2012 to 2026",
  paragraphs: [
    "The A-number is engraved on the bottom case. Turn the MacBook over under a light and read the small regulatory text along the lower edge, near the hinge. It looks like A2337 or A3112. About This Mac, in the Apple menu, shows the chip. You need that chip when two years share an A-number: the 13-inch MacBook Pro from 2020 and from 2022 are both A2338.",
    "My Gadgets Whitton repairs every MacBook Air, MacBook Pro and 12-inch MacBook from 2012 to the 2026 M5 models. A row with a repairs link has its own page. The 11-inch Air (A1465), the 12-inch MacBook (A1534) and the 2012 unibody Pro (A1278 and A1286) are quoted on the bench from this table.",
  ],
  groups: [
    {
      id: "macbook-air-apple-silicon",
      heading: "MacBook Air, Apple silicon",
      intro: "Fanless Liquid Retina Airs. From the M2 onward they charge on MagSafe 3 as well as USB-C. Storage and memory are soldered on every one of them.",
      rows: [
        { name: 'MacBook Air 13" M1', identifier: "A2337", years: "2020", slug: "macbook-air-m1-a2337" },
        { name: 'MacBook Air 13" M2', identifier: "A2681", years: "2022", slug: "macbook-air-m2-a2681" },
        { name: 'MacBook Air 15" M2', identifier: "A2941", years: "2023", slug: "macbook-air-15-m2-a2941" },
        { name: 'MacBook Air 13" M3', identifier: "A3113", years: "2024", slug: "macbook-air-m3-a3113" },
        { name: 'MacBook Air 15" M3', identifier: "A3114", years: "2024", slug: "macbook-air-15-m3-a3114" },
        { name: 'MacBook Air 13" M4', identifier: "A3240", years: "2025", slug: "macbook-air-13-m4-a3240" },
        { name: 'MacBook Air 15" M4', identifier: "A3241", years: "2025", slug: "macbook-air-15-m4-a3241" },
        { name: 'MacBook Air 13" M5', identifier: "A3449", years: "2026", slug: "macbook-air-13-m5-a3449" },
        { name: 'MacBook Air 15" M5', identifier: "A3448", years: "2026", slug: "macbook-air-15-m5-a3448" },
      ],
    },
    {
      id: "macbook-pro-apple-silicon",
      heading: "MacBook Pro, Apple silicon",
      intro: "The 13-inch M1 and M2 share A2338 and the Touch Bar chassis. From the 14-inch and 16-inch M1 Pro onward the display is Liquid Retina XDR, with MagSafe 3, HDMI and an SD card reader.",
      rows: [
        { name: 'MacBook Pro 13" M1', identifier: "A2338", years: "2020", slug: "macbook-pro-13-m1-a2338" },
        { name: 'MacBook Pro 13" M2', identifier: "A2338", years: "2022", slug: "macbook-pro-13-m2-a2338" },
        { name: 'MacBook Pro 14" M1 Pro / M1 Max', identifier: "A2442", years: "2021", slug: "macbook-pro-14-m1-pro-a2442" },
        { name: 'MacBook Pro 16" M1 Pro / M1 Max', identifier: "A2485", years: "2021", slug: "macbook-pro-16-m1-max-a2485" },
        { name: 'MacBook Pro 14" M2 Pro / M2 Max', identifier: "A2779", years: "2023", slug: "macbook-pro-14-m2-pro-a2779" },
        { name: 'MacBook Pro 16" M2 Pro / M2 Max', identifier: "A2780", years: "2023", slug: "macbook-pro-16-m2-pro-a2780" },
        { name: 'MacBook Pro 14" M3', identifier: "A2918", years: "2023", slug: "macbook-pro-14-m3-a2918" },
        { name: 'MacBook Pro 14" M3 Pro / M3 Max', identifier: "A2992", years: "2023", slug: "macbook-pro-14-m3-pro-a2992" },
        { name: 'MacBook Pro 16" M3 Pro / M3 Max', identifier: "A2991", years: "2023", slug: "macbook-pro-16-m3-pro-a2991" },
        { name: 'MacBook Pro 14" M4 / M4 Pro / M4 Max', identifier: "A3112 / A3401 / A3185", years: "2024", slug: "macbook-pro-14-m4-a3112" },
        { name: 'MacBook Pro 16" M4 Pro / M4 Max', identifier: "A3403 / A3186", years: "2024", slug: "macbook-pro-16-m4-pro-a3403" },
        { name: 'MacBook Pro 14" M5 / M5 Pro / M5 Max', identifier: "A3434 / A3426 / A3427", years: "2025–2026", slug: "macbook-pro-14-m5-a3434" },
        { name: 'MacBook Pro 16" M5 Pro / M5 Max', identifier: "A3428 / A3429", years: "2026", slug: "macbook-pro-16-m5-pro-a3428" },
      ],
    },
    {
      id: "macbook-intel-2012-2020",
      heading: "Intel MacBooks, 2012–2020",
      intro: "The 11-inch Air, the 12-inch MacBook and the 2012 unibody Pro are repaired here and listed without a separate page. Everything else in this group has its own write-up.",
      rows: [
        { name: 'MacBook Air 11"', identifier: "A1465", years: "2012–2015" },
        { name: 'MacBook Air 13" (non-Retina)', identifier: "A1466", years: "2012–2017", slug: "macbook-air-13-a1466" },
        { name: 'MacBook 12"', identifier: "A1534", years: "2015–2017" },
        { name: 'MacBook Air 13" Retina', identifier: "A1932", years: "2018–2019", slug: "macbook-air-13-retina-a1932" },
        { name: 'MacBook Air 13" (Intel)', identifier: "A2179", years: "2020", slug: "macbook-air-2020-intel-a2179" },
        { name: 'MacBook Pro 13" (unibody)', identifier: "A1278", years: "2012" },
        { name: 'MacBook Pro 15" (unibody)', identifier: "A1286", years: "2012" },
        { name: 'MacBook Pro 13" Retina', identifier: "A1502 / A1425", years: "2012–2015", slug: "macbook-pro-13-retina-a1502" },
        { name: 'MacBook Pro 15" Retina', identifier: "A1398", years: "2012–2015", slug: "macbook-pro-15-retina-a1398" },
        { name: 'MacBook Pro 13" (function keys)', identifier: "A1708", years: "2016–2017", slug: "macbook-pro-13-a1708" },
        { name: 'MacBook Pro 13" Touch Bar', identifier: "A1706 / A1989 / A2159", years: "2016–2019", slug: "macbook-pro-13-touch-bar-a1706" },
        { name: 'MacBook Pro 15" Touch Bar', identifier: "A1707", years: "2016–2017", slug: "macbook-pro-15-touch-bar-a1707" },
        { name: 'MacBook Pro 15" Touch Bar', identifier: "A1990", years: "2018–2019", slug: "macbook-pro-15-a1990" },
        { name: 'MacBook Pro 16" (Intel)', identifier: "A2141", years: "2019", slug: "macbook-pro-16-a2141" },
        { name: 'MacBook Pro 13" (Intel)', identifier: "A2289 / A2251", years: "2020", slug: "macbook-pro-13-2020-intel-a2289" },
      ],
    },
  ],
};

const coveredSlugs = MACBOOK_COVERAGE.groups.flatMap((group) =>
  group.rows.flatMap((row) => (row.slug ? [row.slug] : [])),
);
const macbookSlugs = MODELS.filter((model) => model.device === "MacBook").map((model) => model.slug);

for (const slug of macbookSlugs) {
  if (!coveredSlugs.includes(slug)) {
    throw new Error(`MacBook model ${slug} is missing from the A-number table`);
  }
}
for (const slug of coveredSlugs) {
  if (!macbookSlugs.includes(slug)) {
    throw new Error(`A-number table links an unknown model ${slug}`);
  }
}
const unpaged = new Set(
  MACBOOK_COVERAGE.groups.flatMap((group) =>
    group.rows.flatMap((row) => (row.slug ? [] : [row.identifier])),
  ),
);
for (const identifier of ["A1465", "A1534", "A1278", "A1286"]) {
  if (!unpaged.has(identifier)) {
    throw new Error(`${identifier} must stay on the MacBook page without its own thin URL`);
  }
}
