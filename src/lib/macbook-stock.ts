export const MACBOOK_COLLECTION_URL = "https://mygadgets.uk/collections/all-macbooks";
export const MACBOOK_STORE_ORIGIN = "https://mygadgets.uk";

export type MacbookFamily = "macbook-air" | "macbook-pro" | "imac" | "macbook";

export interface MacbookProduct {
  title: string;
  handle: string;
  price: number;
  image: string;
  available: boolean;
  variantId: number;
  productType: string;
  tags: string[];
  family: MacbookFamily;
}

export interface MacbookStock {
  source: "shopify" | "stale" | "fallback";
  fetchedAt: string | null;
  collectionUrl: string;
  products: MacbookProduct[];
}

export function formatGbp(price: number): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
  }).format(price);
}

export function productUrl(handle: string): string {
  return `${MACBOOK_STORE_ORIGIN}/products/${handle}`;
}

export function checkoutUrl(variantId: number): string {
  return `${MACBOOK_STORE_ORIGIN}/cart/${variantId}:1`;
}

export function filterMacbooks(
  products: MacbookProduct[],
  family?: string,
): MacbookProduct[] {
  const scoped =
    family === "macbook-air" || family === "macbook-pro" || family === "imac"
      ? products.filter((product) => product.family === family)
      : products.filter(
          (product) =>
            product.family === "macbook-air" ||
            product.family === "macbook-pro" ||
            product.family === "macbook",
        );
  return [...scoped].sort((a, b) => Number(b.available) - Number(a.available));
}

function isFamily(value: unknown): value is MacbookFamily {
  return value === "macbook-air" || value === "macbook-pro" || value === "imac" || value === "macbook";
}

export function acceptMacbookStock(payload: unknown): MacbookStock | null {
  if (!payload || typeof payload !== "object") return null;
  const row = payload as Record<string, unknown>;
  if (row.source !== "shopify" && row.source !== "stale" && row.source !== "fallback") return null;
  if (typeof row.collectionUrl !== "string") return null;
  if (!Array.isArray(row.products)) return null;
  const products: MacbookProduct[] = [];
  for (const item of row.products) {
    if (!item || typeof item !== "object") return null;
    const product = item as Record<string, unknown>;
    if (typeof product.title !== "string" || typeof product.handle !== "string") return null;
    if (typeof product.price !== "number" || !Number.isFinite(product.price)) return null;
    if (typeof product.image !== "string" || !product.image.startsWith("https://")) return null;
    if (typeof product.available !== "boolean") return null;
    if (typeof product.variantId !== "number" || !Number.isInteger(product.variantId)) return null;
    if (typeof product.productType !== "string") return null;
    if (!Array.isArray(product.tags) || product.tags.some((tag) => typeof tag !== "string")) return null;
    if (!isFamily(product.family)) return null;
    products.push({
      title: product.title,
      handle: product.handle,
      price: product.price,
      image: product.image,
      available: product.available,
      variantId: product.variantId,
      productType: product.productType,
      tags: product.tags as string[],
      family: product.family,
    });
  }
  return {
    source: row.source,
    fetchedAt: typeof row.fetchedAt === "string" ? row.fetchedAt : null,
    collectionUrl: row.collectionUrl,
    products,
  };
}
