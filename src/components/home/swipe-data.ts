import { GOOGLE_RATING } from "@/data/reviews";
import { SITE } from "@/data/site";

export type SwipeIcon = "shield" | "pin" | "star" | "laptop" | "clock" | "quote" | "post";

export interface SwipeCard {
  text: string;
  x: number;
  y: number;
  mx: number;
  my: number;
  /** How far the card drifts against the product tilt. */
  depth: number;
  /** Idle float period, in seconds. Each card is different. */
  bob: number;
  phase: number;
  /** Hidden on small screens. The first card of a slide stays. */
  desktop?: boolean;
  icon: SwipeIcon;
}

export interface SwipeSlide {
  id: string;
  nav: string;
  href: string;
  /** Slide ground, matched to the photograph so the square has no edge. */
  bg: string;
  ink: string;
  btxt: string;
  soft: string;
  kicker: string;
  title: [string, string];
  lede: string;
  primary: { href: string; label: string };
  chip?: string;
  /** Faint word behind the photograph. */
  word: string;
  cards: SwipeCard[];
  hero: {
    src: string;
    w: number;
    h: number;
    /** Desktop / mobile box height, as a percentage of the hero. */
    dh: number;
    mh: number;
    /** Anchor point, as a fraction of the hero. */
    x: number;
    y: number;
    mx: number;
    my: number;
  };
}

const photo = (src: string, dh: number, mh: number, y = 0.45, my = 0.27) => ({
  src,
  w: 1254,
  h: 1254,
  dh,
  mh,
  x: 0.7,
  y,
  mx: 0.5,
  my,
});

const ink = "#242421";
const btxt = "#f6f1e7";
const soft = "#3e3c36";

const googleLine = `${GOOGLE_RATING.average.toFixed(1)} · ${GOOGLE_RATING.count} Google reviews`;

/**
 * Card copy is taken from claims the site already makes.
 * Warranty: SITE.repairsWarranty / SITE.refurbWarranty ("3 months"), Home and Warranty pages.
 * Free diagnosis and the written quote: Home.tsx assurances and the visit steps.
 * Walk-in address: SITE.street / SITE.locality, and the Whitton area page.
 * MacBooks for sale: this hero's MacBook lede, and the shop.
 * While you wait: this hero's iPhone lede, and Warranty.tsx ("Bench test while you wait").
 * PS5 by post: Home.tsx FAQ, and this hero's console lede.
 * Google rating: GOOGLE_RATING in src/data/reviews.ts, shown on Home and Reviews.
 */
const card = (
  text: string,
  x: number,
  y: number,
  mx: number,
  my: number,
  depth: number,
  bob: number,
  phase: number,
  icon: SwipeIcon,
  desktop?: boolean,
): SwipeCard => ({ text, x, y, mx, my, depth, bob, phase, icon, desktop });

export const SLIDES: SwipeSlide[] = [
  {
    id: "macbook",
    nav: "MacBooks",
    href: "/repairs/macbook/",
    bg: "#E2ECDE",
    ink,
    btxt,
    soft,
    kicker: "MacBook repair & sales",
    title: ["MacBooks,", "back to brilliant."],
    lede: "Screens, batteries, keyboards, liquid damage and logic-board repairs, plus MacBooks for sale. Bring it to the shop in Whitton.",
    primary: { href: "/book/?device=macbook", label: "Book a repair" },
    hero: photo("hero-macbook", 82, 42, 0.44, 0.26),
    word: "MacBook",
    cards: [
      card("3-month warranty", 0.16, 0.2, 0.3, 0.09, 1.15, 7.4, 0.4, "shield"),
      card("MacBooks for sale", 0.34, 0.34, 0.72, 0.16, 0.7, 9.2, 2.1, "laptop", true),
    ],
  },
  {
    id: "iphone",
    nav: "iPhone",
    href: "/repairs/iphone/",
    bg: "#F4E8DA",
    ink,
    btxt,
    soft,
    kicker: "iPhone repair",
    title: ["Cracked screen?", "Sorted."],
    lede: "Screens, batteries, charging ports and cameras for iPhones. Most are done while you wait.",
    primary: { href: "/book/?device=iphone", label: "Book a repair" },
    hero: photo("hero-iphone", 78, 44),
    word: "iPhone",
    cards: [
      card("Free diagnosis", 0.15, 0.22, 0.28, 0.088, 1.2, 8.1, 1.1, "quote"),
      card("While you wait", 0.33, 0.36, 0.74, 0.16, 0.68, 6.6, 3.2, "clock", true),
    ],
  },
  {
    id: "samsung",
    nav: "Samsung",
    href: "/repairs/samsung/",
    bg: "#E8E6EE",
    ink,
    btxt,
    soft,
    kicker: "Samsung Galaxy repair",
    title: ["Samsung Galaxy,", "fixed properly."],
    lede: "Screens, batteries, charging ports and cameras for Samsung Galaxy phones.",
    primary: { href: "/book/?device=samsung", label: "Book a repair" },
    hero: photo("hero-samsung", 78, 44),
    word: "Galaxy",
    cards: [
      card("Written quote first", 0.16, 0.22, 0.32, 0.088, 1.1, 7.8, 0.7, "quote"),
      card("Walk in at 23 High Street, Whitton", 0.36, 0.35, 0.7, 0.16, 0.72, 10.4, 2.6, "pin", true),
    ],
  },
  {
    id: "consoles",
    nav: "Consoles",
    href: "/repairs/console/",
    bg: "#ECE4DA",
    ink,
    btxt,
    soft,
    kicker: "PlayStation & Xbox repair",
    title: ["Console not", "playing ball?"],
    lede: "HDMI ports, overheating and no-power faults on PlayStation and Xbox. PS5 HDMI repairs can be posted to the shop.",
    primary: { href: "/repairs/console/", label: "See console repairs" },
    hero: photo("hero-consoles", 80, 42, 0.46, 0.27),
    word: "Console",
    cards: [
      card("Free diagnosis", 0.15, 0.21, 0.28, 0.09, 1.25, 6.9, 1.8, "quote"),
      card("PS5 HDMI by post", 0.33, 0.35, 0.74, 0.16, 0.66, 9.6, 4.1, "post", true),
    ],
  },
  {
    id: "upgrades",
    nav: "Upgrades",
    href: "/repairs/laptop/ssd-upgrade/",
    bg: "#EAE8DC",
    ink,
    btxt,
    soft,
    kicker: "Laptop & PC upgrades",
    title: ["Upgrade,", "don’t replace."],
    lede: "SSD and RAM upgrades for Windows laptops, and SSD upgrades on serviceable Intel MacBooks. We check the machine, then quote.",
    primary: { href: "/book/?device=laptop", label: "Ask about an upgrade" },
    hero: photo("hero-upgrades", 76, 42),
    word: "Upgrade",
    cards: [
      card("We check, then quote", 0.17, 0.22, 0.34, 0.09, 1.05, 8.6, 0.5, "quote"),
      card("3-month warranty", 0.34, 0.35, 0.72, 0.16, 0.74, 7.2, 2.9, "shield", true),
    ],
  },
  {
    id: "refurbished",
    nav: "Refurbished",
    href: "/shop/",
    bg: "#D6E6DC",
    ink,
    btxt,
    soft,
    kicker: "Refurbished devices",
    title: ["Like new,", "without the price."],
    lede: `Tested and ready to view at 23 High Street, Whitton, with a written ${SITE.refurbWarranty} warranty. Prices are provided in store.`,
    chip: `${SITE.refurbWarranty} warranty`,
    primary: { href: "/shop/", label: "Browse the shop" },
    hero: photo("hero-refurbished", 80, 42, 0.46, 0.27),
    word: "Refurb",
    cards: [
      card("3-month warranty", 0.16, 0.2, 0.3, 0.088, 1.2, 7.6, 2.4, "shield"),
      card(googleLine, 0.35, 0.34, 0.72, 0.16, 0.7, 9.8, 4.8, "star", true),
    ],
  },
];
