import { SITE } from "@/data/site";

/**
 * Refurbished devices for sale.
 *
 * Leave REFURBISHED_PRODUCTS empty until a device is actually in the shop.
 * Do not add a model, price, spec or stock count that has not been confirmed.
 * Set `hidden: true` to keep a draft out of the page and out of Product schema.
 *
 * Prices stay off this file. They are fixed, and the shop confirms them on
 * WhatsApp and in store. This site does not publish monetary amounts.
 */

export type RefurbCategoryId =
  | "macbooks"
  | "windows-laptops"
  | "phones"
  | "consoles";

export interface RefurbishedProduct {
  /** Stable id. Used as the card anchor when the product is shown. */
  slug: string;
  category: RefurbCategoryId;
  name: string;
  /** One or two sentences about this exact device. */
  summary: string;
  /** Site path such as /images/devices/macbook.webp, or an absolute URL. */
  image?: string;
  specs?: { label: string; value: string }[];
  /** Drafts stay in the file and are not rendered. */
  hidden?: boolean;
}

export const REFURBISHED_PRODUCTS: RefurbishedProduct[] = [];

export function visibleRefurbishedProducts(
  category?: RefurbCategoryId,
): RefurbishedProduct[] {
  return REFURBISHED_PRODUCTS.filter(
    (product) =>
      product.hidden !== true &&
      (category === undefined || product.category === category),
  );
}

export interface RefurbCategory {
  id: RefurbCategoryId;
  label: string;
  image: string;
  imageAlt: string;
  detail: string;
}

export const REFURB_CATEGORIES: RefurbCategory[] = [
  {
    id: "macbooks",
    label: "MacBooks",
    image: "macbook",
    imageAlt: "MacBook",
    detail:
      "The main range. MacBooks come with Microsoft Office 2021 pre-installed.",
  },
  {
    id: "windows-laptops",
    label: "Windows laptops",
    image: "laptop",
    imageAlt: "Windows laptop",
    detail: "Used and refurbished Windows laptops, tested in our workshop.",
  },
  {
    id: "phones",
    label: "Phones",
    image: "iphone",
    imageAlt: "Phone",
    detail: "Used and refurbished phones, tested in our workshop.",
  },
  {
    id: "consoles",
    label: "Consoles",
    image: "console",
    imageAlt: "Console",
    detail: "Used and refurbished consoles, tested in our workshop.",
  },
];

export const STOCK_MESSAGE =
  "Hi, what's in stock today at My Gadgets Whitton? I'd like to buy a refurbished device.";

export const WHOLESALE_MESSAGE =
  "Hi, I'm a trade buyer. I'd like to ask about MacBook wholesale from My Gadgets Whitton.";

export function whatsappHref(message: string): string {
  return `${SITE.whatsappHref}?text=${encodeURIComponent(message)}`;
}
