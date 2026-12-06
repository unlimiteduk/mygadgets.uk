import { GOOGLE_RATING } from "@/data/reviews";
import { SITE, warrantyHyphen } from "@/data/site";

export type SwipeIcon = "shield" | "note" | "star";

/** A fact already stated elsewhere on the site. Never a repeat of that slide's lede. */
export interface SwipeFact {
  text: string;
  icon: SwipeIcon;
}

export interface SwipeSlide {
  id: string;
  nav: string;
  href: string;
  /** Hero paper. Matched to the turntable background so the clip has no edge. */
  bg: string;
  /** Product bounds inside the square turntable, as fractions of the frame. */
  clip: { x: number; y: number; w: number; h: number };
  kicker: string;
  title: [string, string];
  lede: string;
  primary: { href: string; label: string };
  /** Solid word behind the product. Hidden on small screens. */
  word: string;
  /** [bottom-left, also the only mobile pill], [top-right, desktop only]. */
  facts: [SwipeFact, SwipeFact];
  hero: { src: string; w: number; h: number; sw: number; alt: string };
}

const shot = (src: string, w: number, h: number, sw: number, alt: string) => ({ src, w, h, sw, alt });

/**
 * Facts the site already publishes. Not repeated inside the same slide's lede.
 * Warranty: SITE.repairsWarranty / SITE.refurbWarranty, Home and Warranty.
 * Free diagnosis and the written quote: Home.tsx visit steps.
 * Google rating: the star fact is filled at render from readGoogleRating().
 * The text here is the last-known summary, used only if that render falls back.
 */
const repairWarranty: SwipeFact = { text: `${warrantyHyphen(SITE.repairsWarranty)} warranty`, icon: "shield" };
const refurbWarranty: SwipeFact = { text: `${warrantyHyphen(SITE.refurbWarranty)} warranty`, icon: "shield" };
const diagnosis: SwipeFact = { text: "Free diagnosis", icon: "note" };
const quote: SwipeFact = { text: "Written quote first", icon: "note" };
const reviews: SwipeFact = {
  text: `${GOOGLE_RATING.average.toFixed(1)} · ${GOOGLE_RATING.count} Google reviews`,
  icon: "star",
};

export const SLIDES: SwipeSlide[] = [
  {
    id: "macbook",
    nav: "MacBooks",
    href: "/repairs/macbook/",
    bg: "#F1ECE7",
    clip: { x: 0.082, y: 0.243, w: 0.856, h: 0.567 },
    kicker: "MacBook repair & sales",
    title: ["MacBooks,", "back to brilliant."],
    lede: "Screens, batteries, keyboards, liquid damage and logic-board repairs, plus MacBooks for sale. Bring it to the shop in Whitton.",
    primary: { href: "/book/?device=macbook", label: "Book a repair" },
    hero: shot("hero-macbook", 1095, 719, 720, "Open silver MacBook"),
    word: "MacBook",
    facts: [repairWarranty, diagnosis],
  },
  {
    id: "iphone",
    nav: "iPhone",
    href: "/repairs/iphone/",
    bg: "#F2EBE6",
    clip: { x: 0.21, y: 0.083, w: 0.578, h: 0.831 },
    kicker: "iPhone repair",
    title: ["Cracked screen?", "Sorted."],
    lede: "Screens, batteries, charging ports and cameras for iPhones. Most are done while you wait.",
    primary: { href: "/book/?device=iphone", label: "Book a repair" },
    hero: shot("hero-iphone", 743, 1057, 506, "iPhone"),
    word: "iPhone",
    facts: [repairWarranty, diagnosis],
  },
  {
    id: "samsung",
    nav: "Samsung",
    href: "/repairs/samsung/",
    bg: "#EEE9E6",
    clip: { x: 0.108, y: 0.101, w: 0.776, h: 0.803 },
    kicker: "Samsung Galaxy repair",
    title: ["Samsung Galaxy,", "fixed properly."],
    lede: "Screens, batteries, charging ports and cameras for Samsung Galaxy phones.",
    primary: { href: "/book/?device=samsung", label: "Book a repair" },
    hero: shot("hero-samsung", 924, 1021, 652, "Samsung Galaxy phone"),
    word: "Galaxy",
    facts: [repairWarranty, quote],
  },
  {
    id: "consoles",
    nav: "Consoles",
    href: "/repairs/console/",
    bg: "#E6DCD8",
    clip: { x: 0.065, y: 0.175, w: 0.865, h: 0.743 },
    kicker: "PlayStation & Xbox repair",
    title: ["Console not", "playing ball?"],
    lede: "HDMI ports, overheating and no-power faults on PlayStation and Xbox. PS5 HDMI repairs can be posted to the shop.",
    primary: { href: "/repairs/console/", label: "See console repairs" },
    hero: shot("hero-consoles", 1076, 884, 720, "PlayStation and Xbox consoles"),
    word: "Console",
    facts: [repairWarranty, diagnosis],
  },
  {
    id: "upgrades",
    nav: "Upgrades",
    href: "/repairs/laptop/ssd-upgrade/",
    bg: "#F1EAE7",
    clip: { x: 0.131, y: 0.178, w: 0.722, h: 0.669 },
    kicker: "Laptop & PC upgrades",
    title: ["Upgrade,", "don’t replace."],
    lede: "SSD and RAM upgrades for Windows laptops, and SSD upgrades on serviceable Intel MacBooks. We check the machine, then quote.",
    primary: { href: "/book/?device=laptop", label: "Ask about an upgrade" },
    hero: shot("hero-upgrades", 908, 837, 720, "Laptop opened for an upgrade"),
    word: "Upgrade",
    facts: [repairWarranty, diagnosis],
  },
  {
    id: "refurbished",
    nav: "Refurbished",
    href: "/shop/",
    bg: "#EDE6E3",
    clip: { x: 0.028, y: 0.297, w: 0.946, h: 0.526 },
    kicker: "Refurbished devices",
    title: ["Like new,", "without the price."],
    lede: "Tested and ready to view at 23 High Street, Whitton.",
    primary: { href: "/shop/", label: "Browse the shop" },
    hero: shot("hero-refurbished", 1206, 651, 720, "Refurbished MacBook"),
    word: "Refurb",
    facts: [refurbWarranty, reviews],
  },
];

export const HERO_HOURS = SITE.hours
  .map((slot) => {
    const days =
      slot.days === "Monday – Friday" ? "Mon–Fri" : slot.days === "Saturday" ? "Sat" : "Sun";
    const time = slot.opens === "Closed" ? "Closed" : `${slot.opens}–${slot.closes}`;
    return `${days} ${time}`;
  })
  .join(", ");
