import { SITE } from "@/data/site";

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
  },
];
