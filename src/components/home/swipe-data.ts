import { SITE } from "@/data/site";

export interface SwipePart {
  src: string;
  /** Desktop width as a percentage of the hero width. */
  w: number;
  x: number;
  y: number;
  depth: number;
  rot: number;
  cls?: "near" | "far";
  width: number;
  height: number;
}

export interface SwipeSlide {
  id: string;
  nav: string;
  href: string;
  bg: string;
  ink: string;
  btxt: string;
  soft: string;
  word: string;
  kicker: string;
  title: [string, string];
  lede: string;
  primary: { href: string; label: string };
  chip?: string;
  hero: {
    src: string;
    w: number;
    h: number;
    dh: number;
    mh: number;
    x: number;
    y: number;
    mx: number;
    my: number;
  };
  parts: SwipePart[];
}

const part = (
  src: string,
  w: number,
  x: number,
  y: number,
  depth: number,
  rot: number,
  width: number,
  height: number,
  cls?: "near" | "far",
): SwipePart => ({ src, w, x, y, depth, rot, width, height, cls });

export const SLIDES: SwipeSlide[] = [
  {
    id: "macbook",
    nav: "MacBooks",
    href: "/repairs/macbook/",
    bg: "#c3cbff",
    ink: "#1b2057",
    btxt: "#ffffff",
    soft: "rgba(27, 32, 87, 0.72)",
    word: "MACBOOK",
    kicker: "MacBook repair & sales",
    title: ["MacBooks,", "back to brilliant."],
    lede: "Screens, batteries, keyboards, liquid damage and logic-board repairs, plus MacBooks for sale. Bring it to the shop in Whitton.",
    primary: { href: "/book/?device=macbook", label: "Book a repair" },
    hero: { src: "hero-macbook", w: 917, h: 705, dh: 56, mh: 25, x: 0.69, y: 0.5, mx: 0.5, my: 0.31 },
    parts: [
      part("parts-macbook-1", 13, 0.5, 0.2, 1.1, -14, 466, 329, "far"),
      part("parts-screws-1", 6, 0.88, 0.24, 1.6, 24, 329, 344, "near"),
      part("parts-macbook-2", 13, 0.52, 0.8, 1.0, 10, 445, 289),
      part("parts-screws-3", 7, 0.86, 0.74, 1.4, -12, 357, 290),
      part("parts-macbook-3", 10, 0.27, 0.18, 0.8, 18, 354, 159, "far"),
      part("parts-screws-2", 4.5, 0.44, 0.36, 1.7, 40, 220, 369, "near"),
    ],
  },
  {
    id: "iphone",
    nav: "iPhone",
    href: "/repairs/iphone/",
    bg: "#ffb08a",
    ink: "#4a1a12",
    btxt: "#ffffff",
    soft: "rgba(74, 26, 18, 0.72)",
    word: "iPHONE",
    kicker: "iPhone repair",
    title: ["Cracked screen?", "Sorted."],
    lede: "Screens, batteries, charging ports and cameras for iPhones. Most are done while you wait.",
    primary: { href: "/book/?device=iphone", label: "Book a repair" },
    hero: { src: "hero-iphone", w: 385, h: 952, dh: 70, mh: 32, x: 0.69, y: 0.52, mx: 0.5, my: 0.3 },
    parts: [
      part("parts-iphone-1", 9.5, 0.51, 0.22, 1.1, -18, 324, 516),
      part("parts-iphone-2", 11, 0.84, 0.22, 1.2, 14, 379, 264, "far"),
      part("parts-screws-2", 4.5, 0.86, 0.7, 1.7, -26, 220, 369, "near"),
      part("parts-screws-3", 7, 0.5, 0.76, 1.3, 18, 357, 290),
      part("parts-android-1", 11, 0.52, 0.52, 0.8, -12, 344, 110, "far"),
      part("parts-screws-1", 5.5, 0.45, 0.36, 1.6, 30, 329, 344, "near"),
    ],
  },
  {
    id: "samsung",
    nav: "Samsung",
    href: "/repairs/samsung/",
    bg: "#8fe0cc",
    ink: "#0b3a34",
    btxt: "#ffffff",
    soft: "rgba(11, 58, 52, 0.72)",
    word: "GALAXY",
    kicker: "Samsung Galaxy repair",
    title: ["Samsung Galaxy,", "fixed properly."],
    lede: "Screens, batteries, charging ports and cameras for Samsung Galaxy phones.",
    primary: { href: "/book/?device=samsung", label: "Book a repair" },
    hero: { src: "hero-android", w: 372, h: 849, dh: 70, mh: 32, x: 0.69, y: 0.52, mx: 0.5, my: 0.3 },
    parts: [
      part("parts-android-2", 14, 0.5, 0.22, 1.1, -16, 448, 366),
      part("parts-android-1", 11, 0.87, 0.72, 1.2, 14, 344, 110),
      part("parts-android-4", 11, 0.86, 0.22, 1.0, -8, 324, 223, "far"),
      part("parts-screws-1", 5.5, 0.46, 0.76, 1.6, 28, 329, 344, "near"),
      part("parts-screws-3", 7, 0.5, 0.52, 1.3, -20, 357, 290),
    ],
  },
  {
    id: "consoles",
    nav: "Consoles",
    href: "/repairs/console/",
    bg: "#1d2a63",
    ink: "#f6f1e7",
    btxt: "#1d2a63",
    soft: "rgba(246, 241, 231, 0.78)",
    word: "CONSOLE",
    kicker: "PlayStation & Xbox repair",
    title: ["Console not", "playing ball?"],
    lede: "HDMI ports, overheating and no-power faults on PlayStation and Xbox. PS5 HDMI repairs can be posted to the shop.",
    primary: { href: "/book/?device=console", label: "Book a repair" },
    hero: { src: "hero-console", w: 525, h: 783, dh: 64, mh: 32, x: 0.69, y: 0.52, mx: 0.5, my: 0.33 },
    parts: [
      part("parts-console-1", 9, 0.9, 0.17, 1.2, -14, 256, 267),
      part("parts-console-3", 12, 0.48, 0.22, 1.0, 20, 318, 314, "far"),
      part("parts-screws-4", 3.8, 0.9, 0.68, 1.7, -30, 171, 326, "near"),
      part("parts-screws-3", 7.5, 0.47, 0.78, 1.3, 16, 357, 290),
      part("parts-screws-1", 5, 0.45, 0.38, 1.6, 50, 329, 344, "near"),
    ],
  },
  {
    id: "upgrades",
    nav: "Upgrades",
    href: "/repairs/laptop/ssd-upgrade/",
    bg: "#f5d65c",
    ink: "#3a2d00",
    btxt: "#ffffff",
    soft: "rgba(58, 45, 0, 0.72)",
    word: "UPGRADE",
    kicker: "Laptop & PC upgrades",
    title: ["Upgrade,", "don’t replace."],
    lede: "SSD and RAM upgrades for Windows laptops, and SSD upgrades on serviceable Intel MacBooks. We check the machine, then quote.",
    primary: { href: "/book/?device=laptop", label: "Ask about an upgrade" },
    hero: { src: "hero-pc", w: 716, h: 914, dh: 70, mh: 32, x: 0.69, y: 0.52, mx: 0.5, my: 0.3 },
    parts: [
      part("parts-pc-1", 16, 0.46, 0.2, 1.1, -16, 487, 251, "far"),
      part("parts-pc-2", 13, 0.9, 0.28, 1.3, 12, 430, 205),
      part("parts-pc-3", 12, 0.88, 0.76, 1.0, -10, 432, 302),
      part("parts-pc-4", 9, 0.46, 0.76, 1.5, 16, 305, 257, "near"),
      part("parts-screws-2", 4.5, 0.46, 0.46, 1.7, 30, 220, 369, "near"),
    ],
  },
  {
    id: "refurbished",
    nav: "Refurbished",
    href: "/shop/",
    bg: "#376148",
    ink: "#f6f1e7",
    btxt: "#376148",
    soft: "rgba(246, 241, 231, 0.78)",
    word: "REFURB",
    kicker: "Refurbished devices",
    title: ["Like new,", "without the price."],
    lede: `Tested and ready to view at 23 High Street, Whitton, with a written ${SITE.refurbWarranty} warranty. Prices are provided in store.`,
    chip: `${SITE.refurbWarranty} warranty`,
    primary: { href: "/shop/", label: "Browse the shop" },
    hero: { src: "hero-refurb", w: 930, h: 605, dh: 50, mh: 22, x: 0.69, y: 0.5, mx: 0.5, my: 0.3 },
    parts: [
      part("parts-refurb-1", 13, 0.47, 0.2, 1.1, -12, 336, 234, "far"),
      part("parts-refurb-3", 9, 0.9, 0.2, 1.2, 18, 344, 296),
      part("parts-pc-4", 9, 0.88, 0.78, 1.4, -14, 305, 257, "near"),
      part("parts-screws-4", 3.8, 0.47, 0.74, 1.7, 24, 171, 326, "near"),
      part("parts-screws-3", 7, 0.5, 0.48, 1.0, -8, 357, 290),
    ],
  },
];
