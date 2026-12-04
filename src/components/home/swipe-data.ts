import { SITE } from "@/data/site";

export interface SwipePart {
  src: string;
  /** Desktop width as a percentage of the hero width. */
  w: number;
  x: number;
  y: number;
  mx: number;
  my: number;
  depth: number;
  rot: number;
  /** Idle bob period, in seconds. Each part uses a different one. */
  bob: number;
  phase: number;
  /** Degrees of idle rotation either side of the resting angle. */
  spin: number;
  behind?: boolean;
  /** Hidden on small screens so the text stays clear. */
  desktop?: boolean;
  width: number;
  height: number;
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
  parts: SwipePart[];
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

const part = (
  src: string,
  w: number,
  x: number,
  y: number,
  mx: number,
  my: number,
  depth: number,
  rot: number,
  bob: number,
  phase: number,
  spin: number,
  width: number,
  height: number,
  extra?: Pick<SwipePart, "behind" | "desktop">,
): SwipePart => ({ src, w, x, y, mx, my, depth, rot, bob, phase, spin, width, height, ...extra });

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
    parts: [
      part("part-chip", 8.5, 0.6, 0.155, 0.2, 0.108, 0.7, -11, 9.4, 0.4, 2.2, 480, 429, { behind: true }),
      part("part-keycaps", 9.5, 0.16, 0.32, 0.72, 0.112, 1.25, 14, 7.1, 2.2, 3.2, 480, 443),
      part("part-battery", 13, 0.33, 0.22, 0.5, 0.14, 1.05, -6, 8.6, 4.1, 1.6, 480, 187, { desktop: true }),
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
    parts: [
      part("part-camera", 8, 0.15, 0.3, 0.12, 0.2, 1.2, -16, 7.6, 1.1, 3.4, 480, 321),
      part("part-simtray", 7.2, 0.4, 0.2, 0.86, 0.2, 0.65, 18, 10.2, 3.4, 2.4, 480, 383, { behind: true }),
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
    parts: [
      part("part-screen", 7.6, 0.15, 0.34, 0.86, 0.18, 1.15, 10, 8.2, 0.8, 2.8, 480, 428),
      part("part-flex", 10, 0.36, 0.2, 0.16, 0.15, 0.75, -12, 6.7, 2.8, 3.6, 480, 342, { behind: true, desktop: true }),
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
    parts: [
      part("part-thumbstick", 7.4, 0.16, 0.3, 0.14, 0.13, 1.3, -18, 7.4, 1.7, 4, 480, 484),
      part("part-hdmi", 9.5, 0.34, 0.2, 0.84, 0.16, 0.7, 8, 9.8, 4.6, 2, 480, 358, { behind: true, desktop: true }),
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
    parts: [
      part("part-ram", 12, 0.18, 0.34, 0.24, 0.108, 1.15, 6, 8.8, 0.6, 1.8, 480, 190),
      part("part-ssd", 11, 0.36, 0.2, 0.52, 0.1, 0.7, -4, 6.5, 3.1, 1.4, 480, 212, { behind: true }),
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
    parts: [
      part("part-screws", 8, 0.16, 0.32, 0.78, 0.125, 1.35, 16, 7.8, 2.5, 3.8, 480, 344),
      part("part-keycaps", 8.4, 0.36, 0.2, 0.22, 0.112, 0.68, -10, 10.6, 5.2, 2.6, 480, 443, { behind: true }),
    ],
  },
];
